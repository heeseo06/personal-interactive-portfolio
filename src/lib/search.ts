import MiniSearch from 'minisearch';
import type { Entry } from '../data/portfolio';

// Keeps "C++", "C#" and "Node.js" as single words.
const tokenize = (text: string) => text.toLowerCase().match(/[\p{L}\p{N}+#]+(\.[\p{L}\p{N}]+)*/gu) ?? [];

export function createSearch(entries: Entry[]) {
  const index = new MiniSearch({ fields: ['title', 'type', 'description', 'details', 'tags', 'aliases', 'caseStudy'], tokenize });
  index.addAll(entries.map(e => ({ ...e, details: e.details?.join(' '), tags: e.tags?.join(' '), aliases: e.aliases?.join(' '), caseStudy: e.caseStudy?.flatMap(s => s.paragraphs).join(' ') })));

  return (query: string): Entry[] => {
    const q = query.trim().toLowerCase();
    if (!q) return entries;

    const options = {
      boost: { title: 3, aliases: 3, tags: 2 },
      prefix: (term: string) => term.length > 1,
      combineWith: 'AND' as const,
    };
    let results = index.search(q, options);
    // Only guess at typos when nothing matches as typed.
    if (!results.length) {
      results = index.search(q, { ...options, fuzzy: term => (term.length > 3 ? 0.25 : false) });
    }
    const matches = results.map(r => entries.find(e => e.id === r.id)!);

    // A category name such as "project" or "projects" lists that category first.
    const inCategory = (e: Entry) => q === e.type.toLowerCase() || q === `${e.type.toLowerCase()}s`;
    return [...entries.filter(inCategory), ...matches.filter(e => !inCategory(e))];
  };
}