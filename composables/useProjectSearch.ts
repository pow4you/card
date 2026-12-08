// Search, filters and sorting for the cards on /projects/.
//
// Full-text search runs on MiniSearch: an inverted index over the words of each entry, with
// prefix matching (results while typing), typo tolerance by word length, and per-field
// boosts. The index is built in the browser the first time someone types, from the entries the
// page has already loaded, so it adds nothing to the page's download beyond the library itself.
import MiniSearch from "minisearch";
import type { Ref } from "vue";

type Doc = Record<string, any>;

// "auto": last updated, or best match while there's a search
export type ProjectSort = "auto" | "featured" | "recent" | "oldest" | "name";

export const PROJECT_SORTS: { value: ProjectSort; label: string }[] = [
  { value: "auto", label: "Last updated" },
  { value: "featured", label: "Featured" },
  { value: "recent", label: "Newest" },
  { value: "oldest", label: "Oldest" },
  { value: "name", label: "A – Z" },
];

/** Plain text of a Nuxt Content body (its Markdown, parsed into a tree) */
const bodyText = (node: any): string =>
  node?.type === "text" ? node.value : (node?.children ?? []).map(bodyText).join(" ");

// Keeps "C++" and "C#" whole; splits "Node.js" into "node" and "js"
const tokenize = (text: string) => text.split(/[^\p{L}\p{N}+#]+/u).filter(Boolean);
const processTerm = (term: string) =>
  term.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase() || null;

export function useProjectSearch(projects: Ref<Doc[] | null>, now: number) {
  const query = ref("");
  const category = ref<string | null>(null);
  const tags = ref<string[]>([]);
  const year = ref<number | null>(null);
  const sort = ref<ProjectSort>("auto");

  const entries = computed(() =>
    (projects.value ?? []).map(doc => ({
      doc,
      categories: useEntryCategories(doc),
      years: useEntryYears(doc.year, now),
      ongoing: /now/i.test(String(doc.year ?? "")),
      updated: useEntryUpdated(doc, now).date,
    }))
  );

  let index: MiniSearch<Doc> | null = null;
  let indexed: Doc[] | null = null;
  const search = (text: string) => {
    if (indexed !== projects.value) {
      index = new MiniSearch<Doc>({
        idField: "_path",
        fields: ["title", "tags", "category", "summary", "role", "body"],
        extractField: (doc, field) => {
          if (field === "title") return [doc.title, doc.card_title].filter(Boolean).join(" ");
          if (field === "tags") return (doc.tags ?? []).join(" ");
          if (field === "category") return useEntryCategories(doc).map(c => ENTRY_CATEGORIES[c].label).join(" ");
          if (field === "body") return bodyText(doc.body);
          return doc[field] ?? "";
        },
        tokenize,
        processTerm,
        searchOptions: {
          boost: { title: 4, tags: 3, category: 2, summary: 2, role: 1, body: 0.5 },
          combineWith: "AND",
          prefix: term => term.length > 1,
          // Edits allowed per word: none up to 3 letters, 1 up to 5, 2 from 6 ("pyhton" → "python")
          fuzzy: term => (term.length > 5 ? 2 : term.length > 3 ? 1 : false),
        },
      });
      index.addAll(projects.value ?? []);
      indexed = projects.value;
    }
    return new Map(index!.search(text).map(r => [r.id as string, r.score]));
  };

  const activeYears = computed(() => {
    const all = entries.value.flatMap(e => e.years.flat());
    if (!all.length) return [];
    const years: number[] = [];
    for (let y = Math.max(...all); y >= Math.min(...all); y--) years.push(y);
    return years;
  });

  const isFiltered = computed(
    () => !!query.value.trim() || !!category.value || tags.value.length > 0 || year.value !== null
  );

  // Every filter except the category, so the category buttons can show what each would leave
  const matchesOthers = computed(() => {
    const text = query.value.trim();
    const scores = text ? search(text) : null;
    return entries.value
      .filter(e => !scores || scores.has(e.doc._path))
      .filter(e => tags.value.every(t => e.doc.tags?.includes(t)))
      .filter(e => year.value === null || e.years.some(([a, b]) => a <= year.value! && year.value! <= b))
      .map(e => ({ ...e, score: scores?.get(e.doc._path) ?? 0 }));
  });

  const results = computed(() => {
    const list = matchesOthers.value.filter(e => !category.value || e.categories.includes(category.value));
    const byOrder = (a: (typeof list)[number], b: (typeof list)[number]) =>
      (a.doc.order ?? 999) - (b.doc.order ?? 999);
    const start = (e: (typeof list)[number]) => Math.min(...e.years.map(r => r[0]), Infinity);
    const end = (e: (typeof list)[number]) => Math.max(...e.years.map(r => r[1]), -Infinity) + (e.ongoing ? 0.5 : 0);

    const sorted = [...list];
    const byUpdated = (a: (typeof list)[number], b: (typeof list)[number]) =>
      b.updated.localeCompare(a.updated) || byOrder(a, b);
    if (sort.value === "auto") sorted.sort((a, b) => (query.value.trim() ? b.score - a.score : 0) || byUpdated(a, b));
    if (sort.value === "featured") sorted.sort(byOrder);
    // Newest/oldest go by the year a project started; among those, ongoing ones come first
    if (sort.value === "recent") sorted.sort((a, b) => start(b) - start(a) || end(b) - end(a) || byOrder(a, b));
    if (sort.value === "oldest") sorted.sort((a, b) => start(a) - start(b) || end(a) - end(b) || byOrder(a, b));
    if (sort.value === "name")
      sorted.sort((a, b) => (a.doc.card_title || a.doc.title).localeCompare(b.doc.card_title || b.doc.title, "en"));
    return sorted.map(e => e.doc);
  });

  const categoryCounts = computed(() => {
    const counts: Record<string, number> = {};
    for (const e of matchesOthers.value) for (const c of e.categories) counts[c] = (counts[c] ?? 0) + 1;
    return counts;
  });

  // Tags ordered by how many projects use them (then A–Z); counts are within the current results
  const allTags = computed(() => {
    const totals = new Map<string, number>();
    for (const e of entries.value) for (const t of e.doc.tags ?? []) totals.set(t, (totals.get(t) ?? 0) + 1);
    return [...totals].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "en")).map(([tag, total]) => ({ tag, total }));
  });
  const tagCounts = computed(() => {
    const counts: Record<string, number> = {};
    for (const doc of results.value) for (const t of doc.tags ?? []) counts[t] = (counts[t] ?? 0) + 1;
    return counts;
  });

  const toggleTag = (tag: string) => {
    tags.value = tags.value.includes(tag) ? tags.value.filter(t => t !== tag) : [...tags.value, tag];
  };

  const reset = () => {
    query.value = "";
    category.value = null;
    tags.value = [];
    year.value = null;
  };

  return {
    query, category, tags, year, sort,
    results, isFiltered, activeYears, categoryCounts, allTags, tagCounts,
    toggleTag, reset,
  };
}
