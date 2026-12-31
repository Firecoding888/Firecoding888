// Liquid glass: tinted droplets with tool icons inside.
const INK = '#1b1f4b';
const line = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const badge = (c) => `<rect x="-22" y="-22" width="44" height="44" rx="9" fill="${c}"/>`;
const S_CURVE = 'M15 0C13-5 4-5 4 0C4 6 15 4 15 10C15 16 5 16 3 11';
const atom = (c, w) => [0, 60, 120].map((a) => `<ellipse rx="24" ry="9" fill="none" stroke="${c}" stroke-width="${w}" transform="rotate(${a})"/>`).join('') + `<circle r="4.4" fill="${c}"/>`;
const ring = (x, y, c, turn) => `<circle r="8.2" fill="none" stroke="${c}" stroke-width="6.4" stroke-dasharray="39 12.6" transform="translate(${x} ${y}) rotate(${turn})"/>`;
const box24 = (d, c, extra = '') => `<path d="${d}" fill="${c}" transform="${extra}scale(1.95) translate(-12 -12)"/>`;
const PY = 'M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09z';

// name: [tint, icon drawn in a 48px box around 0,0]
const ICONS = {
  TypeScript: ['#3178c6', badge('#3178c6') + line('M-16-4H-1M-8.5-4V15', '#fff', 4.4) + line(S_CURVE, '#fff', 4.2)],
  JavaScript: ['#f7c81e', badge('#f7df1e') + line('M-4-4V9C-4 16-13 16-14 10', INK, 4.4) + line(S_CURVE, INK, 4.2)],
  React: ['#35c5ea', atom('#0a86ad', 3.2)],
  'Next.js': ['#5a5f8f', '<circle r="23" fill="#10122b"/>' + line('M-8 11V-10L11 15M8.5-10V3', '#fff', 3.8)],
  Tailwind: ['#38d0e0', box24('M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zM6.001 12c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z', '#0891b2')],
  'React Native': ['#8f7bf0', `<rect x="-16" y="-25" width="32" height="50" rx="8" fill="#fff" fill-opacity=".55" stroke="${INK}" stroke-width="3.4"/><g transform="scale(.5)">${atom('#5b45d6', 5)}</g>` + line('M-4 19H4', INK, 2.6)],
  Firebase: ['#ff9d2e', '<path fill="#ffa000" d="M-17 14L-9-22C-8-25-5-25-4-22L2-11Z"/><path fill="#ffca28" d="M-17 14L5-18C6-20 8-20 9-18L17 14L2 23C1 24-1 24-2 23Z"/><path fill="#f57c00" d="M-17 14L11-9L17 14L2 23C1 24-1 24-2 23Z"/>'],
  Python: ['#5a9fd8', box24(PY, '#3572a5') + box24(PY, '#f2b91d', 'rotate(180) ')],
  PyTorch: ['#ff6a4a', box24('M12.005 0L4.952 7.053a9.865 9.865 0 000 14.022 9.866 9.866 0 0014.022 0c3.984-3.9 3.986-10.205.085-14.023l-1.744 1.743c2.904 2.905 2.904 7.634 0 10.538s-7.634 2.904-10.538 0-2.904-7.634 0-10.538l4.647-4.646.582-.665zm3.568 3.899a1.327 1.327 0 00-1.327 1.327 1.327 1.327 0 001.327 1.328A1.327 1.327 0 0016.9 5.226 1.327 1.327 0 0015.573 3.9z', '#e0431f')],
  OpenCV: ['#6fd08a', ring(0, -12, '#e8413c', 133) + ring(-13, 11, '#2fa84f', -17) + ring(13, 11, '#2f6fe0', -47)],
  Postgres: ['#5b8fc9', '<path fill="#2f6192" stroke="#fff" stroke-width="2" d="M-20-9C-22-23-8-26-1-21C10-27 24-19 22-4C21 6 16 12 11 11C10 15 10 17 9 20C7 27-3 26-3 18L-3 8C-11 14-19 4-20-9Z"/>' + line('M-1-20C-7-12-8 0-3 8M11 11C8 6 8-2 11-8', '#fff', 2) + '<circle cx="3" cy="-8" r="2.2" fill="#fff"/>'],
  AWS: ['#ffae42', `<text y="5" font-size="27" text-anchor="middle" style="font-family:Arial,Helvetica,sans-serif;font-weight:700">aws</text>` + line('M-20 11C-8 21 9 21 19 13M12 11L20 12L18 19', '#ee8a00', 3.6)],
};

export const GLASS_DEFS = `<radialGradient id="gBody" cx=".5" cy=".42" r=".58"><stop offset="0" stop-color="#fff" stop-opacity=".62"/><stop offset=".68" stop-color="#fff" stop-opacity=".3"/><stop offset=".9" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#fff" stop-opacity=".5"/></radialGradient>
<linearGradient id="gRim" x1=".1" y1="0" x2=".9" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".38" stop-color="#fff" stop-opacity=".25"/><stop offset=".62" stop-color="#fff" stop-opacity=".15"/><stop offset="1" stop-color="#fff" stop-opacity=".95"/></linearGradient>
<linearGradient id="gTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity=".05"/></linearGradient>
<linearGradient id="gSheen"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<radialGradient id="gShade"><stop offset="0" stop-color="${INK}" stop-opacity=".42"/><stop offset="1" stop-color="${INK}" stop-opacity="0"/></radialGradient>
<clipPath id="gDrop"><circle r="50"/></clipPath>`;
export const GLASS_CSS = '.sheen{animation:sheen 8s ease-in-out infinite both}@keyframes sheen{0%,55%{transform:translateX(-130px)}80%,100%{transform:translateX(130px)}}';

export function droplet(name, i) {
  const [tint, icon] = ICONS[name];
  return `<ellipse cy="53" rx="46" ry="11" fill="url(#gShade)"/><ellipse cy="50" rx="26" ry="5" fill="${tint}" opacity=".7"/>`
    + `<circle r="50" fill="${tint}" opacity=".3"/><circle r="50" fill="url(#gBody)"/>`
    // Colour fringes, where thick glass splits the light
    + `<circle r="46" cx="-1.2" fill="none" stroke="#7ef0ff" stroke-width="2" opacity=".55"/><circle r="46" cx="1.2" fill="none" stroke="#ff9ad8" stroke-width="2" opacity=".55"/>`
    + `<g transform="scale(1.2)">${icon}</g>`
    + `<path d="M-37-20C-30-52 30-52 37-20C24-33-24-33-37-20Z" fill="url(#gTop)"/><path d="M-30 32C-16 47 16 47 30 32C15 39-15 39-30 32Z" fill="#fff" opacity=".65"/>`
    + `<g clip-path="url(#gDrop)"><g class="sheen motion" style="animation-delay:${(i * .16).toFixed(2)}s"><rect x="-16" y="-70" width="32" height="140" fill="url(#gSheen)" transform="rotate(22)"/></g></g>`
    + `<circle r="49" fill="none" stroke="url(#gRim)" stroke-width="2.6"/>`;
}
