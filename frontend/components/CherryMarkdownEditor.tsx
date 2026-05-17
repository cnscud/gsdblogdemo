"use client";

import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { uploadAdminImage } from '../lib/api/adminImages';

type CherryMarkdownEditorProps = {
  value: string;
  onChange?: (value: string) => void;
};

export type CherryMarkdownEditorHandle = {
  getMarkdown: () => string;
};

type CherryCtor = new (options: Record<string, unknown>) => CherryInstance;

type CherryInstance = {
  setValue: (value: string) => void;
  getMarkdown: () => string;
  destroy: () => void;
};

declare global {
  interface Window {
    Cherry?: CherryCtor;
  }
}

let cherryResourcePromise: Promise<void> | null = null;

function normalizeMarkdown(value: string) {
  return value.replace(/\r\n/g, '\n');
}

function imageAlt(file: File) {
  const name = file.name.replace(/\.[^.]+$/, '').trim();
  return name || '图片';
}

async function uploadImageToMarkdown(file: File) {
  const image = await uploadAdminImage(file);
  return {
    url: image.url,
    alt: imageAlt(file),
  };
}

function createFileUploadHandler() {
  return (file: File, callback: (url: string, params?: Record<string, unknown>) => void) => {
    void uploadImageToMarkdown(file)
      .then(({ url, alt }) => {
        callback(url, { name: alt });
      })
      .catch((error) => {
        console.error('Cherry image upload failed:', error);
      });
  };
}

function createFileUploadMultiHandler() {
  return (files: File[], callback: (items: Array<{ url: string; params?: Record<string, unknown> }>) => void) => {
    void Promise.all(files.map((file) => uploadImageToMarkdown(file)))
      .then((items) => {
        callback(items.map(({ url, alt }) => ({ url, params: { name: alt } })));
      })
      .catch((error) => {
        console.error('Cherry image upload failed:', error);
      });
  };
}

const fileUpload = createFileUploadHandler();
const fileUploadMulti = createFileUploadMultiHandler();

function loadStyle() {
  const styleId = 'cherry-editor-style';
  if (document.getElementById(styleId)) {
    return;
  }
  const link = document.createElement('link');
  link.id = styleId;
  link.rel = 'stylesheet';
  link.href = '/editor-lab/cherry-markdown.min.css';
  document.head.appendChild(link);
}

function loadScript() {
  return new Promise<void>((resolve, reject) => {
    if (window.Cherry) {
      resolve();
      return;
    }

    const scriptId = 'cherry-editor-script';
    const existing = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (existing) {
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => reject(new Error('failed to load Cherry script')), { once: true });
      return;
    }

    const script = document.createElement('script');
    script.id = scriptId;
    script.src = '/editor-lab/cherry-markdown.js';
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('failed to load Cherry script'));
    document.body.appendChild(script);
  });
}

function ensureCherryResources() {
  if (!cherryResourcePromise) {
    cherryResourcePromise = Promise.resolve().then(() => {
      loadStyle();
      return loadScript();
    });
  }
  return cherryResourcePromise;
}

function ensureRuntimeId(root: HTMLDivElement) {
  if (!root.id) {
    root.id = 'cherry-editor-runtime';
  }
  return root.id;
}

function createCherryOptions(rootId: string, value: string, onChange?: (value: string) => void) {
  return {
    id: rootId,
    value,
    editor: {
      defaultModel: 'edit&preview',
    },
    toolbars: {
      toolbar: ['bold', 'italic', 'strikethrough', '|', 'header', 'list', 'code', 'link', 'image'],
    },
    fileUpload,
    callback: {
      fileUploadMulti,
      afterChange: (_html: string, markdown: string) => {
        onChange?.(markdown);
      },
    },
  };
}

function shouldSyncEditor(editor: CherryInstance | null, nextValue: string) {
  if (!editor) {
    return false;
  }
  return normalizeMarkdown(editor.getMarkdown()) !== normalizeMarkdown(nextValue);
}

export const CherryMarkdownEditor = forwardRef<CherryMarkdownEditorHandle, CherryMarkdownEditorProps>(function CherryMarkdownEditor({ value, onChange }, ref) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const editorRef = useRef<CherryInstance | null>(null);
  const latestValueRef = useRef(value);
  const latestOnChangeRef = useRef(onChange);

  latestValueRef.current = value;
  latestOnChangeRef.current = onChange;

  useImperativeHandle(ref, () => ({
    getMarkdown: () => editorRef.current?.getMarkdown() ?? '',
  }), []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) {
      return;
    }

    let disposed = false;

    void ensureCherryResources()
      .then(() => {
        if (disposed || !window.Cherry) {
          return;
        }

        if (!editorRef.current) {
          editorRef.current = new window.Cherry(
            createCherryOptions(ensureRuntimeId(root), latestValueRef.current, (markdown) => {
              latestOnChangeRef.current?.(markdown);
            })
          );
          return;
        }

        if (shouldSyncEditor(editorRef.current, latestValueRef.current)) {
          editorRef.current.setValue(latestValueRef.current);
        }
      })
      .catch((error) => {
        console.error('Cherry editor mount failed:', error);
      });

    return () => {
      disposed = true;
      editorRef.current?.destroy();
      editorRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (shouldSyncEditor(editorRef.current, value)) {
      editorRef.current?.setValue(value);
    }
  }, [value]);

  return <div id="cherry-editor-runtime" ref={rootRef} className="cherry-shell" />;
});
