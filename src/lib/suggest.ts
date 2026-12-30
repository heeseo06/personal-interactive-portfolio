import type { Entry } from '../data/portfolio';

export const defaultKeywords = ['Projects', 'Education', 'Experience', 'Skills', 'Contact'];

// Categories, tags and aliases from the content, without repeats.
export function keywords(entries: Entry[]): string[] {
  const all = [
    ...entries.map(e => (e.type === 'Project' ? 'Projects' : e.type)),
    ...entries.flatMap(e => e.tags ?? []),
    ...entries.flatMap(e => e.aliases ?? []),
  ];
  return [...new Map(all.map(k => [k.toLowerCase(), k])).values()];
}

// Number of single-letter edits needed to turn a into b.
function distance(a: string, b: string): number {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    row = next;
  }
  return row[b.length];
}

export function suggest(entries: Entry[], query: string, limit = 5): string[] {
  const q = query.trim().toLowerCase();
  if (!q) return defaultKeywords;

  const all = keywords(entries);
  const starts = all.filter(k => k.toLowerCase().startsWith(q));
  const wordStarts = all.filter(k => !starts.includes(k) && k.toLowerCase().split(/[\s-]+/).some(w => w.startsWith(q)));
  let found = [...starts, ...wordStarts];
  // Nothing begins this way, so look for close spellings.
  if (!found.length && q.length > 3) found = all.filter(k => distance(q, k.toLowerCase()) <= 2);
  return found.slice(0, limit);
}
