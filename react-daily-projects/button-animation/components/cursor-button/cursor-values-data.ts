export type CursorEntry = {
  value: string;
  category: string;
};

export const cursorValues: CursorEntry[] = [
  // ── General ──────────────────────────────────────────────────────────────
  { value: "auto",           category: "General" },
  { value: "default",        category: "General" },
  { value: "none",           category: "General" },

  // ── Links & Status ────────────────────────────────────────────────────────
  { value: "context-menu",   category: "Links & Status" },
  { value: "help",           category: "Links & Status" },
  { value: "pointer",        category: "Links & Status" },
  { value: "progress",       category: "Links & Status" },
  { value: "wait",           category: "Links & Status" },

  // ── Selection ─────────────────────────────────────────────────────────────
  { value: "cell",           category: "Selection" },
  { value: "crosshair",      category: "Selection" },
  { value: "text",           category: "Selection" },
  { value: "vertical-text",  category: "Selection" },

  // ── Drag & Drop ───────────────────────────────────────────────────────────
  { value: "alias",          category: "Drag & Drop" },
  { value: "copy",           category: "Drag & Drop" },
  { value: "move",           category: "Drag & Drop" },
  { value: "no-drop",        category: "Drag & Drop" },
  { value: "not-allowed",    category: "Drag & Drop" },
  { value: "grab",           category: "Drag & Drop" },
  { value: "grabbing",       category: "Drag & Drop" },

  // ── Scrolling & Panning ───────────────────────────────────────────────────
  { value: "all-scroll",     category: "Scrolling & Panning" },

  // ── Resizing ──────────────────────────────────────────────────────────────
  { value: "col-resize",     category: "Resizing" },
  { value: "row-resize",     category: "Resizing" },
  { value: "n-resize",       category: "Resizing" },
  { value: "e-resize",       category: "Resizing" },
  { value: "s-resize",       category: "Resizing" },
  { value: "w-resize",       category: "Resizing" },
  { value: "ne-resize",      category: "Resizing" },
  { value: "nw-resize",      category: "Resizing" },
  { value: "se-resize",      category: "Resizing" },
  { value: "sw-resize",      category: "Resizing" },
  { value: "ew-resize",      category: "Resizing" },
  { value: "ns-resize",      category: "Resizing" },
  { value: "nesw-resize",    category: "Resizing" },
  { value: "nwse-resize",    category: "Resizing" },

  // ── Zoom ──────────────────────────────────────────────────────────────────
  { value: "zoom-in",        category: "Zoom" },
  { value: "zoom-out",       category: "Zoom" },
];

export const cursorCategories = [
  "General",
  "Links & Status",
  "Selection",
  "Drag & Drop",
  "Scrolling & Panning",
  "Resizing",
  "Zoom",
] as const;

export type CursorCategory = (typeof cursorCategories)[number];
