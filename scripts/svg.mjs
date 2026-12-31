// Shared SVG helpers.
export function rng(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function doc({ w, h, title, css = '', body, top = 0, bottom = 0, bg }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" preserveAspectRatio="none"${bg ? ` style="background:${bg}"` : ''} role="img" aria-labelledby="t"><title id="t">${esc(title)}</title><style>text{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,"Liberation Mono",monospace}${css}@media (prefers-reduced-motion:reduce){*{animation:none!important}.motion{display:none}}</style><clipPath id="r"><path d="M0 ${top}q0-${top} ${top}-${top}H${w - top}q${top} 0 ${top} ${top}V${h - bottom}q0 ${bottom}-${bottom} ${bottom}H${bottom}q-${bottom} 0-${bottom}-${bottom}z"/></clipPath><g${top || bottom ? ' clip-path="url(#r)"' : ''}>${body}</g></svg>\n`;
}
