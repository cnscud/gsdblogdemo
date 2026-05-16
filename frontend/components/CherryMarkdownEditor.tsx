"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

type CherryMarkdownEditorProps = {
  value: string;
};

export type CherryMarkdownEditorHandle = {
  getMarkdown: () => string;
};

type CherryCtor = new (options: Record<string, unknown>) => {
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

export const CherryMarkdownEditor = forwardRef<CherryMarkdownEditorHandle, CherryMarkdownEditorProps>(function CherryMarkdownEditor({ value }, ref) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const editorRef = useRef<{
    setValue: (value: string) => void;
    getMarkdown: () => string;
    destroy: () => void;
  } | null>(null);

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
        if (disposed || !root || !window.Cherry) {
          return;
        }

        editorRef.current = new window.Cherry({
          id: root.id,
          value,
          editor: {
            defaultModel: 'edit&preview',
          },
          toolbars: {
            toolbar: ['bold', 'italic', 'strikethrough', '|', 'header', 'list', 'code', 'link'],
          },
        });
      })
      .catch((error) => {
        console.error('Cherry editor mount failed:', error);
      });

    return () => {
      disposed = true;
      editorRef.current?.destroy();
      editorRef.current = null;
    };
  }, [value]);

  return <div id="cherry-editor-runtime" ref={rootRef} className="cherry-shell" />;
});
