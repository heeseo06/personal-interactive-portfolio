import MiniSearch from 'minisearch';
import type { Entry } from '../data/portfolio';

// Keeps "C++", "C#" and "Node.js" as single words.
const tokenize = (text: string) => text.toLowerCase().match(/[\p{L}\p{N}+#]+(\.[\p{L}\p{N}]+)*/gu) ?? [];

export function createSearch(entries: Entry[]) {
  const index = new MiniSearch({ fields: ['title', 'type', 'description', 'details', 'tags', 'aliases', 'caseStudy'], tokenize });
  index.addAll(entries.map(e => ({ ...e, details: e.details?.join(' '), tags: e.tags?.join(' '), aliases: e.aliases?.join(' '), caseStudy: e.caseStudy?.flatMap(s => s.paragraphs).join(' ') })));

  return (query: string): Entry[] => {
    if (!query.trim()) return entries;
    return index
      .search(query, {
        boost: { title: 3, aliases: 3, tags: 2 },
        prefix: term => term.length > 2,
        fuzzy: term => (term.length > 3 ? 0.25 : false),
        combineWith: 'AND',
      })
      .map(r => entries.find(e => e.id === r.id)!);
  };
}
