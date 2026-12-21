// Allowlist HTML sanitizer for CMS rich text (legal pages). Browser-only (DOMParser).
// Anything not on the allowlist is unwrapped (tags) or dropped (scripts, styles, attributes).
const ALLOWED_TAGS = new Set([
  "H2", "H3", "H4", "P", "UL", "OL", "LI", "A", "STRONG", "B", "EM", "I", "U", "BR", "HR",
  "BLOCKQUOTE", "TABLE", "THEAD", "TBODY", "TR", "TH", "TD", "CODE", "SPAN", "DIV",
]);
const DROP_TAGS = new Set(["SCRIPT", "STYLE", "IFRAME", "OBJECT", "EMBED", "NOSCRIPT", "TEMPLATE", "SVG", "MATH", "FORM", "INPUT", "BUTTON", "LINK", "META"]);

function safeHref(href: string) {
  return /^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i.test(href.trim());
}

function clean(node: Element) {
  for (const child of Array.from(node.children)) {
    if (DROP_TAGS.has(child.tagName.toUpperCase())) { child.remove(); continue; }
    clean(child);
    if (!ALLOWED_TAGS.has(child.tagName)) { child.replaceWith(...Array.from(child.childNodes)); continue; }
    const isHeading = /^H[2-4]$/.test(child.tagName);
    for (const attr of Array.from(child.attributes)) {
      const name = attr.name.toLowerCase();
      const keep =
        (child.tagName === "A" && name === "href" && safeHref(attr.value)) ||
        (isHeading && name === "id" && /^[A-Za-z][\w-]*$/.test(attr.value)) ||
        ((child.tagName === "TD" || child.tagName === "TH") && (name === "colspan" || name === "rowspan") && /^\d{1,2}$/.test(attr.value));
      if (!keep) child.removeAttribute(attr.name);
    }
    if (child.tagName === "A" && /^https?:/i.test(child.getAttribute("href") || "")) {
      child.setAttribute("rel", "noopener noreferrer");
      child.setAttribute("target", "_blank");
    }
  }
}

export interface TocItem { id: string; text: string; level: number }

// Returns sanitized HTML (headings get stable ids) and a table of contents built from h2/h3.
export function sanitizeLegalHtml(html: string): { html: string; toc: TocItem[] } {
  const doc = new DOMParser().parseFromString(`<body>${html}</body>`, "text/html");
  clean(doc.body);
  const toc: TocItem[] = [];
  const used = new Set<string>();
  doc.body.querySelectorAll("h2, h3").forEach((h) => {
    const text = (h.textContent || "").trim();
    if (!text) return;
    let id = h.getAttribute("id") || text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "section";
    if (!/^[a-z]/i.test(id)) id = `s-${id}`;
    let unique = id;
    let n = 2;
    while (used.has(unique)) unique = `${id}-${n++}`;
    used.add(unique);
    h.setAttribute("id", unique);
    toc.push({ id: unique, text, level: h.tagName === "H2" ? 2 : 3 });
  });
  return { html: doc.body.innerHTML, toc };
}
