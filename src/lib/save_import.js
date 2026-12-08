import {
  export_images_for_markdown,
  import_images_from_map,
} from "./images.js";

export function slugify(s = "") {
  return (
    String(s)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
      .slice(0, 80) || "book"
  );
}

export function download_json(filename, obj) {
  const blob = new Blob([JSON.stringify(obj, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export async function export_book(state) {
  const assets = await export_images_for_markdown(state.markdown);
  download_json(`${slugify(state.title)}.zine.json`, {
    __type: "zine-book",
    __version: 2,
    savedAt: new Date().toISOString(),
    ...state,
    assets,
  });
}

export async function read_book_file(file) {
  try {
    const parsed = JSON.parse(await file.text());
    if (parsed.assets) await import_images_from_map(parsed.assets);
    return parsed;
  } catch (err) {
    console.error(err);
    alert("Import failed: invalid or corrupted file.");
    return null;
  }
}
