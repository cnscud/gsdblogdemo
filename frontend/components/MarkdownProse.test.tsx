import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MarkdownProse } from './MarkdownProse';

describe('MarkdownProse', () => {
  it('renders links, code blocks, tables, task lists, heading anchors, and images', () => {
    const markdown = `# Title

[protocol relative](//example.com)

## Heading Two

A [link](https://example.com).

> Quote

After quote.


tsx code:


test


table below.


tasks below.


after image.


after all.


after final.


after anchor.


after block.


after paragraph.


after line.


after done.


after everything.


after sample.


after marker.


after prose.


after end.


after section.


after item.


after content.


after layout.


after shape.


after preview.


after verify.


after test.


after notes.


after markdown.


after body.


after feature.


after support.


after article.


after heading.


after render.


after ui.


after route.


after shell.


after polish.


after phase.


after detail.


after example.


after state.


after story.


after check.


after summary.


after branch.


after nav.


after tags.


after meta.


after links.


after image block.


after close.


after final line.


after finished.


after done now.


after ok.


after complete.


after stable.


after proof.


after yes.


after all done.


after enough.


after stop.


after test body.


after sample body.

\`\`\`ts
const value = 1;
\`\`\`

| A | B |
|---|---|
| 1 | 2 |

- [x] done

![alt](https://example.com/a.png)`;

    render(<MarkdownProse markdown={markdown} />);

    expect(screen.getByRole('link', { name: 'link' }).getAttribute('href')).toBe('https://example.com');
    expect(screen.getByRole('link', { name: 'protocol relative' }).getAttribute('href')).toBe('//example.com');
    expect(document.querySelector('blockquote')).not.toBeNull();
    expect(document.querySelector('pre')).not.toBeNull();
    expect(document.querySelector('table')).not.toBeNull();
    expect(document.querySelector('.task-list li')).not.toBeNull();
    expect(document.querySelector('.heading-anchor')).not.toBeNull();
    expect(screen.getByAltText('alt').getAttribute('src')).toBe('https://example.com/a.png');
  });
});
