import { page_sizes, px_per_mm } from "./formats";

const pt_to_px = 96 / 72;
const sides = ["top", "right", "bottom", "left"];
const mm_to_px = (mm) => Math.round(mm * px_per_mm);

export function compute_layout(s) {
  const size = page_sizes[s.page_size] ?? page_sizes.A7;
  const page_px = { w: mm_to_px(size.w), h: mm_to_px(size.h) };
  const pad = Object.fromEntries(sides.map((k) => [k, mm_to_px(s.margins[k])]));
  const font_px = Math.round(s.base_font_pt * pt_to_px * 100) / 100;

  const text_style = `
    font-family:${s.font_family};
    font-size:${font_px}px;
    line-height:${s.line_height};
    text-align:${s.justify === "justify" ? "justify" : "left"};
    hyphens:${s.hyphens};
  `;

  return {
    size,
    page_px,
    pad,
    page_style: `
      width:${page_px.w}px;
      height:${page_px.h}px;
      --margin-bottom:${s.margins.bottom};
      font-family:${s.font_family};
    `,
    inner_style: `
      padding:${pad.top}px ${pad.right}px ${pad.bottom}px ${pad.left}px;
      ${sides.map((k) => `--pad-${k}:${pad[k]}px;`).join(" ")}
      column-count:${s.columns}; column-gap:${s.column_gap}mm;
      ${text_style}
    `,
    measurer_style: `
      position:absolute; left:-99999px; top:0; opacity:0; pointer-events:none;
      width:${page_px.w - (pad.left + pad.right)}px;
      ${text_style}
    `,
  };
}
