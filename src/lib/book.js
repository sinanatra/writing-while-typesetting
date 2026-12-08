export const empty_book = { pages: [], heads: [], foots: [] };

// covers (first two and last two pages) carry no number
export function page_number(idx, total) {
  if (idx == null || idx < 2 || idx >= total - 2) return null;
  return idx + 1;
}

export const page_side = (idx) => (idx % 2 === 0 ? "rig" : "lef");

export function page_at(book, idx) {
  if (idx == null) return { html: "", head: "", foot: "", number: null };
  return {
    html: book.pages[idx] ?? "",
    head: book.heads[idx] ?? "",
    foot: book.foots[idx] ?? "",
    number: page_number(idx, book.pages.length),
  };
}

function sequential_spreads(n) {
  if (n <= 0) return [];
  const spreads = [[null, 0]];
  for (let i = 1; i < n; i += 2) spreads.push([i, i + 1 < n ? i + 1 : null]);
  return spreads;
}

function booklet_spreads(n) {
  const total = n + ((4 - (n % 4)) % 4);
  const at = (i) => (i < n ? i : null);
  const spreads = [];
  for (let l = 0, r = total - 1; l < r; l += 2, r -= 2) {
    spreads.push([at(r), at(l)]);
    spreads.push([at(l + 1), at(r - 1)]);
  }
  return spreads;
}

export function spread_indices(n, arrangement) {
  return arrangement === "booklet" ? booklet_spreads(n) : sequential_spreads(n);
}
