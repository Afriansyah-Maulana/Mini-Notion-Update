// ─── Navigation ────────────────────────────
export const NAV_ITEMS = [
  ["dashboard", "nav.dashboard"],
  ["table", "nav.table"],
  ["kanban", "nav.kanban"],
  ["calendar", "nav.calendar"],
  ["gallery", "nav.gallery"],
];

// ─── Status ──────────────────────────────────
export const STATUS_OPTIONS = ["To Do", "In Progress", "Done"];

export const STATUS_LABEL_KEYS = {
  "To Do": "kanban.todo",
  "In Progress": "kanban.inProgress",
  Done: "kanban.done",
};

export const STATUS_LABELS = {
  "To Do": "status.todo",
  "In Progress": "status.inProgress",
  Done: "status.done",
};

export const STATUS_BADGE_CLASSES = {
  "To Do": "bg-ink-700/60 text-ink-200 ring-1 ring-inset ring-ink-500/40",
  "In Progress": "bg-amber-400/15 text-amber-300 ring-1 ring-inset ring-amber-400/40",
  Done: "bg-emerald-400/15 text-emerald-300 ring-1 ring-inset ring-emerald-400/40",
};

export const STATUS_DOT_CLASSES = {
  "To Do": "bg-ink-400",
  "In Progress": "bg-amber-400",
  Done: "bg-emerald-400",
};

// ─── Tags ────────────────────────────────────
export const TAG_PALETTE = [
  "#3b6dff",
  "#f43f5e",
  "#10b981",
  "#f59e0b",
  "#8b5cf6",
  "#06b6d4",
  "#ec4899",
  "#84cc16",
  "#a855f7",
  "#14b8a6",
];
