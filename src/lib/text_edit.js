export const markers = {
  head: "\n\n[[head: Your Heading]]\n\n",
  foot: "\n\n[[foot: Your Footer]]\n\n",
  col_break: "\n\n[[colbreak]]\n\n",
  row_break: "\n\n[[rowbreak:1]]\n\n",
  page_break: "\n\n[[pagebreak]]\n\n",
};

export const div_block = (attrs) => (inner) =>
  `\n\n<div ${attrs}>\n${inner}\n</div>\n\n`;

export function image_markup(key, name, full) {
  return full
    ? `\n\n[[pagebreak]]\n<img src="appimg://${key}" alt="${name}" class="img-page" />\n[[pagebreak]]\n`
    : `\n\n![${name}](appimg://${key})\n\n`;
}

export function insert_text(text, start, end, snippet) {
  const before = text.slice(0, start) + snippet;
  return { text: before + text.slice(end), cursor: before.length };
}

export function wrap_selection(text, start, end, wrap) {
  return insert_text(text, start, end, wrap(text.slice(start, end)));
}

function paragraph_bounds(text, pos) {
  const prev = text.lastIndexOf("\n\n", Math.max(0, pos - 1));
  const next = text.indexOf("\n\n", pos);
  return [prev >= 0 ? prev + 2 : 0, next >= 0 ? next : text.length];
}

const sized_span = /^<span style="font-size:([\d.]+)em">([\s\S]*)<\/span>$/;

// with no selection, scales the paragraph under the cursor
export function scale_font(text, start, end, delta) {
  if (start === end) [start, end] = paragraph_bounds(text, start);
  return wrap_selection(text, start, end, (sel) => {
    const match = sel.match(sized_span);
    const current = match ? parseFloat(match[1]) : 1;
    const size = Math.round(Math.max(0.5, Math.min(4, current + delta)) * 100) / 100;
    return `<span style="font-size:${size}em">${match ? match[2] : sel}</span>`;
  });
}
