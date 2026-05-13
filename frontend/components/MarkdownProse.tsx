import React from 'react';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';

type MarkdownProseProps = {
  markdown: string;
};

function safeHref(href?: string | null) {
  if (!href) {
    return '#';
  }
  const value = href.trim();
  if (/^javascript:/i.test(value)) {
    return '#';
  }
  return value;
}

export function MarkdownProse({ markdown }: MarkdownProseProps) {
  return (
    <div className="markdown-prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeSlug]}
        skipHtml
        components={{
          a: ({ href, children }) => {
            const safe = safeHref(href);
            const isExternal = /^(https?:)?\/\//i.test(safe);
            if (safe.startsWith('/') && !safe.startsWith('//')) {
              return <Link href={safe}>{children}</Link>;
            }
            return (
              <a href={safe} target={isExternal ? '_blank' : undefined} rel={isExternal ? 'noopener noreferrer' : undefined}>
                {children}
              </a>
            );
          },
          h2: ({ node: _node, ...props }) => (
            <h2 {...props}>
              <a className="heading-anchor" href={`#${props.id}`}>#</a>
              {props.children}
            </h2>
          ),
          h3: ({ node: _node, ...props }) => (
            <h3 {...props}>
              <a className="heading-anchor" href={`#${props.id}`}>#</a>
              {props.children}
            </h3>
          ),
          img: ({ src, alt }) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={src ?? ''} alt={alt ?? ''} />
          ),
          ul: ({ className, ...props }) => <ul className={className?.includes('contains-task-list') ? 'task-list' : undefined} {...props} />,
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
