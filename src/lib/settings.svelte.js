import { page_sizes } from "./formats";

const default_markdown = `## Can we write while we are typesetting a book?
[[pagebreak]]`;

// ui-only fields are persisted locally but not saved into book files
const fields = {
  title: { default: "Untitled Zine" },
  page_size: { default: "A7" },
  margins: { default: page_sizes.A7.margins },
  markdown: { default: default_markdown },
  columns: { default: 1 },
  column_gap: { default: 5 },
  font_family: { default: "Courier, monospace" },
  base_font_pt: { default: 8 },
  line_height: { default: 1 },
  justify: { default: "left" },
  hyphens: { default: "auto" },
  print_mode: { default: "pages" },
  spread_gutter: { default: 6 },
  left_percent: { default: 48 },
  preview_zoom: { default: 100, key: "zoom", ui: true },
  arrangement: { default: "sequential", ui: true },
};

const storage_key = (name) => `zine:${fields[name].key ?? name}`;

function coerce(name, value) {
  const def = fields[name].default;
  if (typeof def === "number") return Number(value);
  if (typeof def === "object") return { ...def, ...value };
  return String(value);
}

function read(name) {
  const def = fields[name].default;
  const raw = localStorage.getItem(storage_key(name));
  if (raw == null) return structuredClone(def);
  return coerce(name, typeof def === "object" ? JSON.parse(raw) : raw);
}

function serialize(value) {
  return typeof value === "object" ? JSON.stringify(value) : String(value);
}

export const settings = $state(
  Object.fromEntries(Object.keys(fields).map((name) => [name, read(name)]))
);

$effect.root(() => {
  for (const name of Object.keys(fields)) {
    $effect(() => {
      localStorage.setItem(storage_key(name), serialize(settings[name]));
    });
  }
});

const book_fields = Object.keys(fields).filter((name) => !fields[name].ui);

export function book_snapshot() {
  const snap = $state.snapshot(settings);
  return Object.fromEntries(book_fields.map((name) => [name, snap[name]]));
}

export function apply_book(data) {
  for (const name of book_fields) {
    if (data[name] != null) settings[name] = coerce(name, data[name]);
  }
  settings.left_percent = Math.max(20, Math.min(80, settings.left_percent));
}
