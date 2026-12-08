// Shared helpers for the Markdown entries in content/projects/ and content/research/.

const STATUS: Record<string, { label: string; icon: string }> = {
  active:     { label: "Active",      icon: "ph:lightning" },
  maintained: { label: "Maintained",  icon: "ph:wrench" },
  finished:   { label: "Finished",    icon: "ph:check-circle" },
  archived:   { label: "Archived",    icon: "ph:archive" },
  wip:        { label: "In progress", icon: "ph:hammer" },
  learning:   { label: "Learning",    icon: "ph:student" },
};

export const useEntryStatus = (status?: string) => (status ? STATUS[status] : undefined);

/** Anchor id of an entry's window: the file name, e.g. content/projects/radiodish.md → "radiodish" */
export const useEntryAnchor = (doc: { _path?: string }) => (doc._path ?? "").split("/").pop() ?? "";

// "category:" in a project's front matter: one key or a list, e.g. `category: [app, coursework]`.
// The order here is the order of the filter buttons on /projects/.
export const ENTRY_CATEGORIES: Record<string, { label: string; icon: string }> = {
  library:    { label: "Libraries",        icon: "ph:package" },
  app:        { label: "Apps & sites",     icon: "ph:app-window" },
  research:   { label: "Research",         icon: "ph:flask" },
  coursework: { label: "School & uni",     icon: "ph:graduation-cap" },
  learning:   { label: "Learning",         icon: "ph:student" },
};

export const useEntryCategories = (doc: { category?: string | string[] }): string[] =>
  ([] as string[]).concat(doc.category ?? []).filter(key => key in ENTRY_CATEGORIES);

/**
 * The years in "year:", as ranges: "2022 – 2024, 2026 – now" → [[2022, 2024], [2026, now]].
 * `now` is passed in so the server and the browser agree on it (see pages/projects.vue).
 */
export const useEntryYears = (year: string | number | undefined, now: number): [number, number][] =>
  String(year ?? "")
    .split(",")
    .map(part => {
      const ends = part.split(/[–—-]/).map(s => s.trim().toLowerCase());
      const toYear = (s: string) => (s === "now" ? now : Number.parseInt(s, 10));
      const start = toYear(ends[0]);
      const end = ends.length > 1 ? toYear(ends[1]) : start;
      return [start, end] as [number, number];
    })
    .filter(([start, end]) => Number.isFinite(start) && Number.isFinite(end));

const DIARY_DATE = /^(\d{4}-\d{2}(?:-\d{2})?)\b/;
const headingText = (node: any): string =>
  node?.type === "text" ? node.value : (node?.children ?? []).map(headingText).join("");

/**
 * When an entry was last worked on, as "YYYY-MM-DD" (or "YYYY-MM" / "YYYY" when that's all
 * there is, which still sorts correctly as text). In order:
 *  1. `updated:` in the front matter
 *  2. the newest dated diary heading in the body ("## 2026-11-28 · …")
 *  3. the last year in `year:` ("now" = the build year)
 * `exact` is true for 1 and 2, i.e. when the date is a real day worth showing.
 */
export const useEntryUpdated = (doc: Record<string, any>, now: number): { date: string; exact: boolean } => {
  if (doc.updated) {
    // YAML turns an unquoted 2026-12-05 into a Date
    const date = doc.updated instanceof Date ? doc.updated.toISOString().slice(0, 10) : String(doc.updated);
    return { date, exact: true };
  }

  const diary = (doc.body?.children ?? [])
    .filter((n: any) => n.tag === "h2" || n.tag === "h3")
    .map((n: any) => headingText(n).trim().match(DIARY_DATE)?.[1])
    .filter(Boolean)
    .sort()
    .pop();
  if (diary) return { date: diary, exact: diary.length === 10 };

  const years = useEntryYears(doc.year, now).flat();
  return { date: years.length ? String(Math.max(...years)) : "", exact: false };
};
