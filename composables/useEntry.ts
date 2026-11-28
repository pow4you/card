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
