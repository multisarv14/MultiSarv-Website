import React from "react";

// Minimal markdown support for blog posts: #/##/### headings, "-"/"*" and "1." lists,
// paragraphs, **bold**, *italic* and `code`. Output is plain React elements (no raw HTML).

function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g).filter(Boolean);
  return parts.map((part, i) => {
    const key = `${keyPrefix}-${i}`;
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) return <strong key={key}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) return <code key={key} className="bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-[0.9em] font-mono">{part.slice(1, -1)}</code>;
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) return <em key={key}>{part.slice(1, -1)}</em>;
    return <React.Fragment key={key}>{part}</React.Fragment>;
  });
}

export function renderMarkdown(source: string): React.ReactNode[] {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const out: React.ReactNode[] = [];
  let paragraph: string[] = [];
  let list: { ordered: boolean; items: string[] } | null = null;

  const flushParagraph = () => {
    if (paragraph.length) {
      out.push(<p key={`p-${out.length}`}>{renderInline(paragraph.join(" "), `p${out.length}`)}</p>);
      paragraph = [];
    }
  };
  const flushList = () => {
    if (list) {
      const Tag = list.ordered ? "ol" : "ul";
      const idx = out.length;
      out.push(
        <Tag key={`l-${idx}`} className={list.ordered ? "list-decimal ps-6 space-y-1" : "list-disc ps-6 space-y-1"}>
          {list.items.map((item, i) => <li key={i}>{renderInline(item, `l${idx}-${i}`)}</li>)}
        </Tag>
      );
      list = null;
    }
  };

  for (const raw of lines) {
    const line = raw.trim();
    const heading = /^(#{1,3})\s+(.*)$/.exec(line);
    const bullet = /^[-*]\s+(.*)$/.exec(line);
    const numbered = /^\d+[.)]\s+(.*)$/.exec(line);

    if (!line) {
      flushParagraph();
      flushList();
    } else if (heading) {
      flushParagraph();
      flushList();
      const level = heading[1].length;
      const idx = out.length;
      const content = renderInline(heading[2], `h${idx}`);
      out.push(
        level === 1
          ? <h2 key={`h-${idx}`} className="text-2xl font-display font-bold text-slate-950 dark:text-white pt-2">{content}</h2>
          : level === 2
            ? <h2 key={`h-${idx}`} className="text-xl font-display font-bold text-slate-950 dark:text-white pt-2">{content}</h2>
            : <h3 key={`h-${idx}`} className="text-lg font-display font-semibold text-slate-900 dark:text-slate-100 pt-1">{content}</h3>
      );
    } else if (bullet || numbered) {
      flushParagraph();
      const ordered = Boolean(numbered);
      if (list && list.ordered !== ordered) flushList();
      if (!list) list = { ordered, items: [] };
      list.items.push((bullet ?? numbered)![1]);
    } else {
      flushList();
      paragraph.push(line);
    }
  }
  flushParagraph();
  flushList();
  return out;
}

// Plain-text version of markdown content, used for card excerpts.
export function stripMarkdown(source: string): string {
  return source
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^[-*]\s+/gm, "")
    .replace(/^\d+[.)]\s+/gm, "")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

export function makeExcerpt(snippet: string | undefined, content: string, max = 160): string {
  const text = stripMarkdown(snippet?.trim() ? snippet : content);
  return text.length > max ? `${text.slice(0, max).replace(/\s+\S*$/, "")}…` : text;
}
