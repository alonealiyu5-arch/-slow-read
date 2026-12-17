import { lex } from './dictionary.js';
import { translations as more } from './lessons.js';

// Text processing, translation lookup, review intervals and PDF layout helpers.
export const norm = t => String(t || '').toLowerCase().trim().replace(/’/g, "'").replace(/\s+/g, ' ');
export const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
export const wordRE = /[A-Za-zÀ-ÖØ-öø-ÿ]+(?:['’\-][A-Za-zÀ-ÖØ-öø-ÿ]+)*/g;

export function sentenceParts(t) {
  let out = [],
    st = 0;
  const re = /[.!?]+[”’"')\]]*(?=\s+|$)/gu;
  for (let m of t.matchAll(re)) {
    let x = m.index + m[0].length,
      head = t.slice(st, x),
      next = t.slice(x).trimStart();
    if (next && (/\b(?:Mr|Mrs|Ms|Dr|Prof|Rev|St|Jr|e\.g|i\.e|etc|vs|No)\.$/i.test(head) || /\b[A-Z]\.$/.test(head) || /^(?:[a-z]|,)/.test(next))) continue;
    if (head.trim()) out.push(head.trim());
    st = x;
  }
  if (t.slice(st).trim()) out.push(t.slice(st).trim());
  return out;
}

export function parts(b, a) {
  if (!b.t) return [];
  let s = a.lesson?.s;
  if (s && b.t.startsWith(s)) return [s, ...sentenceParts(b.t.slice(s.length))];
  return sentenceParts(b.t);
}

export function localMeaning(txt, a, lexCache = {}) {
  const n = norm(txt);
  if (Object.hasOwn(lexCache, n)) return lexCache[n];
  if (a?.lesson) {
    let l = a.lesson;
    if (n === norm(l.s)) return l.z;
    if (n === norm(l.term)) return l.defn;
    if (n === norm(a.title)) return a.zh || l.c;
  }
  if (Object.hasOwn(more, n)) return more[n];
  if (Object.hasOwn(lex, n)) return lex[n];
  if (!n.includes(' ')) {
    let roots = [n.replace(/'s$/, ''), n.replace(/s$/, ''), n.replace(/ies$/, 'y'), n.replace(/es$/, ''), n.replace(/(?:ed|ing)$/, ''), n.replace(/(?:d|ing)$/, 'e'), n.replace(/(.)\1(?:ing|ed)$/, '$1')];
    for (let r of roots) if (Object.hasOwn(lex, r)) return lex[r];
  }
  return '';
}
export const days = [1, 3, 7, 14, 30, 60, 120],
  later = (c, g) => g === 0 ? 600000 : g === 1 ? 21600000 : days[clamp(c.level, 0, 6)] * 86400000;

export async function readOutline(pdf) {
  let arr = [];
  async function walk(nodes) {
    for (let node of nodes || []) {
      if (node.items?.length) await walk(node.items);
      try {
        let dest = typeof node.dest === 'string' ? await pdf.getDestination(node.dest) : node.dest;
        if (!dest) continue;
        let p = (Number.isInteger(dest[0]) ? dest[0] : await pdf.getPageIndex(dest[0])) + 1;
        if (p > 0 && p <= pdf.numPages) arr.push({
          p,
          title: node.title.trim()
        });
      } catch {}
    }
  }
  await walk(await pdf.getOutline());
  return arr.sort((a, b) => a.p - b.p);
}

export function flattenPage(c) {
  let lines = [],
    y,
    lh = 0,
    line = '',
    sizes = [];
  for (let item of c.items) {
    if (typeof item.str !== 'string') continue;
    let ny = item.transform[5],
      h = Math.abs(item.height);
    if (line && Math.abs(ny - y) > Math.max(2, lh * .45)) {
      lines.push({
        t: line.trim(),
        y,
        h: lh
      });
      line = '';
    }
    if (item.str.trim()) sizes.push(h);
    if (item.str && line && !/[-\s]$/.test(line) && !/^\s|^[.,?!):]/.test(item.str)) line += ' ';
    line += item.str;
    y = ny;
    lh = h || lh;
  }
  if (line) lines.push({
    t: line.trim(),
    y,
    h: lh
  });
  let out = '',
    last;
  sizes.sort((a, b) => a - b);
  let med = sizes[Math.floor(sizes.length / 2)] || 12;
  for (let l of lines) {
    if (!l.t) continue;
    out += (last ? last.y - l.y > med * 1.55 || last.y < l.y - 5 || last.h > med * 1.2 ? '\n\n' : /-$/.test(last.t) ? '' : ' ' : '') + l.t;
    last = l;
  }
  return { t: out };
}

// Keep paragraph and page locations inside a single shelf record.
// Bookmarks are navigation targets only, never boundaries for text extraction.
export function readingDocument(pages, options = {}) {
  const { title = '', kind = '粘贴文本', pdf = false, outline = [] } = options;
  const blocks = [];
  let count = 0;
  pages.forEach(({ t }, index) => {
    for (const line of t.split(/[\r\n]+/)) {
      const text = line.trim();
      if (!text) continue;
      blocks.push(pdf ? { t: text, p: index + 1 } : { t: text });
      count += (text.match(wordRE) || []).length;
    }
  });
  if (!blocks.length) return null;
  const first = blocks[0].t;
  const name = title.trim() || (first.length > 64 ? first.slice(0, 64) + '…' : first);
  const doc = { title: name.slice(0, 240), blocks, count, cat: '我的导入', kind };
  if (pdf) {
    doc.wholeDocument = true;
    doc.pageCount = pages.length;
    doc.outline = cleanOutline(outline, doc.pageCount);
  }
  return doc;
}

export function cleanOutline(items, total) {
  if (!Array.isArray(items)) return [];
  return items.filter(b => Number.isSafeInteger(b?.p) && b.p > 0 && b.p <= total &&
    typeof b.title === 'string' && b.title.trim()).map(b => ({ p: b.p, title: b.title.trim().slice(0, 240) }));
}

// A previously split article on page 1 is never a duplicate of the whole PDF.
export function samePDF(a, b) {
  if (a.wholeDocument !== true || b.wholeDocument !== true || a.pageCount !== b.pageCount) return false;
  if (a.fingerprint && b.fingerprint) return a.fingerprint === b.fingerprint;
  return a.count === b.count && a.blocks.length === b.blocks.length &&
    b.blocks.every((block, i) => block.p === a.blocks[i].p && block.t === a.blocks[i].t);
}

export function blockForPage(doc, page) {
  if (!doc?.wholeDocument || !Number.isSafeInteger(page) || page < 1 || page > doc.pageCount) return -1;
  const first = doc.blocks.findIndex(b => b.p >= page);
  // Empty pages and image-only inserts have no text anchor.
  if (first >= 0) return first;
  return doc.blocks.findIndex(b => b.p === doc.blocks.at(-1)?.p);
}
