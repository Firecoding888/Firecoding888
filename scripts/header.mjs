// The banner: a campfire at dusk, with my name on a pane of liquid glass.
import { rng, doc } from './svg.mjs';
import { W, shape, ink, stem, at, sway, say, grad, star, leaf, GRAIN, SWAY, FONT } from './garden.mjs';
import { GLASS_DEFS } from './glass.mjs';

const INK = '#1b1f4b', NIGHT = '#2b2f66';
const pane = (x, y, w, h, r) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;

const DEV = shape('M-64 2C-70-26-32-42 4-34C42-40 70-22 62 2Z', '#4656b8')
  + shape('M-20-28C-30-70-16-106 10-108C42-106 52-70 44-26Z', '#ff6fa8')
  + shape('M-20-134C-22-112-8-104 8-106C26-108 32-124 28-140C20-156-14-156-20-134Z', '#dd9d76')
  + '<circle cx="-9" cy="-122" r="4.5" fill="#ff7d7d" opacity=".7"/>' + ink('M-14-131V-128', 3)
  + shape('M-22-138C-26-166 8-176 26-162C42-150 40-128 28-120C24-124 20-132 12-140C0-134-12-134-22-138Z', NIGHT)
  + shape('M-88-86L-80-89L-58-42L-66-40Z', '#cfd6f5', 3) + shape('M-66-46L-22-46L-20-38L-64-38Z', '#e9edff', 3)
  + shape('M18-92C-2-86-18-66-44-54L-38-42C-10-50 18-58 32-76Z', '#e4528f');
const CAT = '<g class="tail"><path d="M34-14C92-8 98-62 76-84" fill="none" stroke="' + INK + '" stroke-width="15" stroke-linecap="round"/></g>'
  + shape('M-46 0C-62-66-34-112 0-112C34-112 62-66 46 0Z', NIGHT) + shape('M-32-128L-31-172L-10-154C-4-156 4-156 10-154L31-172L32-128C32-102-32-102-32-128Z', NIGHT);
const FIRE = shape('M-46 4L40-10L44 0L-42 14Z', '#8a4f3d', 3) + shape('M-40-10L46 4L42 14L-44 0Z', '#a5634b', 3)
  + `<g class="fl">${shape('M0 0C-36-4-42-38-20-64C-17-50-9-46-7-54C-12-78 4-96 14-112C15-86 40-68 38-36C38-12 24 0 0 0Z', '#ff8a3c')}</g><g class="fl fl2">${`<path d="M2-2C-18-4-22-24-8-42C-4-34 0-34 2-40C2-54 8-62 12-70C14-52 26-42 24-24C24-10 16-2 2-2Z" fill="#ffd95e"/>`}</g>`;

export function header() {
  const H = 440, r = rng(12), P = { x: 60, y: 92, w: 730, h: 232, r: 84 };
  const cx = P.x + P.w / 2, cy = P.y + P.h / 2, zoom = (sx, sy) => `translate(${cx} ${cy}) scale(${sx} ${sy}) translate(${-cx} ${-cy})`;
  let stars = '', grass = '';
  for (let i = 0; i < 26; i++) stars += `<circle class="tw" style="animation-delay:-${(r() * 4).toFixed(1)}s" cx="${(r() * W).toFixed(0)}" cy="${(r() * 170).toFixed(0)}" r="${(1.6 + r() * 1.8).toFixed(1)}" fill="#fff3bd"/>`;
  const blade = (x, h, lean, c) => shape(`M${x - 13} ${H + 6}C${x - 9} ${H - h * .5} ${x + lean * .4} ${H - h * .8} ${x + lean} ${H - h}C${x + lean * .6 + 9} ${H - h * .6} ${x + 15} ${H - h * .4} ${x + 15} ${H + 6}Z`, c, 2.5);
  for (let x = -6; x < 700; x += 40) grass += blade(x + r() * 14, 44 + r() * 46, (r() - .35) * 50, ['#1f7a5c', '#2a8f6a', '#1b6658'][Math.floor(r() * 3)]);
  const cloud = (x, y, s, i) => `<path class="cloud" style="animation-delay:-${i * 9}s" transform="translate(${x} ${y}) scale(${s})" d="M0 0C6-26 44-30 58-14C74-44 128-40 136-10C160-22 190-12 192 0Z" fill="#fff" opacity=".5"/>`;

  const scene = `<rect width="${W}" height="${H}" fill="url(#dusk)"/>${stars}`
    + `<path d="M1010 60A46 46 0 1 0 1062 118A38 38 0 1 1 1010 60Z" fill="#fff0b8"/>`
    + `<g><g transform="translate(0 0)">${cloud(420, 118, 1.3, 0)}</g>${cloud(860, 232, .9, 1)}</g>`
    + `<rect y="352" width="${W}" height="${H - 352}" fill="url(#water)"/><path d="M0 352H${W}" stroke="#fff" stroke-width="2" opacity=".6"/>`
    + stem('M700 450C710 350 826 300 814 140', 11) + at(752, 334, leaf(), -20, .5)
    + at(814, 112, sway(star(5, '#ffedb0', '#ffc970', 104)), 6)
    + stem('M176 450C176 410 96 400 84 340', 10) + at(82, 338, sway(star(5, '#ffb3dc', '#ff7fc0', 98), 2), 14)
    + grass;

  const box = pane(P.x, P.y, P.w, P.h, P.r), inset = 15;
  const glass = `<ellipse cx="${cx}" cy="${P.y + P.h + 6}" rx="${P.w * .47}" ry="20" fill="url(#gShade)"/>`
    // The thick edge bends light hard, the middle only a little
    + `<g clip-path="url(#pOut)"><g transform="${zoom(.86, .68)}"><use href="#scene"/></g></g>`
    + `<g clip-path="url(#pIn)"><g transform="${zoom(1.1, 1.1)}"><use href="#scene"/></g></g>`
    + `<g fill="url(#tint)">${box}</g>`
    + `<g fill="none">${`<g stroke="#7ef0ff" stroke-width="2.5" opacity=".6" transform="translate(-1.5 -1)">${pane(P.x + inset, P.y + inset, P.w - inset * 2, P.h - inset * 2, P.r - inset)}</g><g stroke="#ff9ad8" stroke-width="2.5" opacity=".6" transform="translate(1.5 1)">${pane(P.x + inset, P.y + inset, P.w - inset * 2, P.h - inset * 2, P.r - inset)}</g>`}<g stroke="url(#gRim)" stroke-width="4">${pane(P.x + 1, P.y + 1, P.w - 2, P.h - 2, P.r - 1)}</g></g>`
    + `<path d="M${P.x + 74} ${P.y + 9}H${P.x + P.w - 74}C${P.x + P.w - 48} ${P.y + 10} ${P.x + P.w - 30} ${P.y + 26} ${P.x + P.w - 20} ${P.y + 44}C${P.x + P.w - 46} ${P.y + 25} ${P.x + P.w - 70} ${P.y + 24} ${P.x + P.w - 96} ${P.y + 24}H${P.x + 96}C${P.x + 66} ${P.y + 24} ${P.x + 42} ${P.y + 28} ${P.x + 20} ${P.y + 46}C${P.x + 30} ${P.y + 24} ${P.x + 48} ${P.y + 10} ${P.x + 74} ${P.y + 9}Z" fill="url(#gTop)" opacity=".85"/>`
    + `<g clip-path="url(#pOut)"><g class="gleam motion"><rect x="${P.x - 140}" y="${P.y - 60}" width="110" height="${P.h + 120}" fill="url(#gSheen)" transform="rotate(16 ${P.x - 85} ${cy})"/></g></g>`;

  const sparks = Array.from({ length: 7 }, (_, i) => `<circle class="spark motion" cx="${(944 + r() * 26).toFixed(0)}" cy="262" r="${(2 + r() * 1.6).toFixed(1)}" fill="#ffd95e" style="--x:${((r() - .6) * 80).toFixed(0)}px;animation-duration:${(2.6 + r() * 2).toFixed(1)}s;animation-delay:-${(r() * 4).toFixed(1)}s"/>`).join('');
  return doc({
    w: W, h: H, top: 14, bottom: 14,
    title: "Hi, I'm Akarsh. I write code. Sometimes it catches fire. The words sit on a pane of glass among flowers at dusk, beside a developer and a cat at a campfire.",
    css: FONT + SWAY + `.tw{animation:tw 4s ease-in-out infinite}@keyframes tw{50%{opacity:.25}}.cloud{animation:none}.cl{animation:cl 26s ease-in-out infinite alternate}@keyframes cl{from{transform:translateX(-90px)}to{transform:translateX(150px)}}
.tail{animation:tail 2.6s ease-in-out infinite alternate}@keyframes tail{from{transform:rotate(-7deg)}to{transform:rotate(9deg)}}
.fl{animation:fl .7s ease-in-out infinite alternate}.fl2{animation-duration:.45s}@keyframes fl{from{transform:scale(1.04,.92) skewX(2deg)}to{transform:scale(.96,1.08) skewX(-3deg)}}
.spark{animation:spark 3s linear infinite}@keyframes spark{from{transform:none;opacity:1}to{transform:translate(var(--x),-130px);opacity:0}}
.glow{animation:tw2 1.3s ease-in-out infinite alternate}@keyframes tw2{from{opacity:.65}to{opacity:1}}
.gleam{animation:gleam 9s ease-in-out infinite both}@keyframes gleam{0%,45%{transform:none}75%,100%{transform:translateX(${P.w + 260}px)}}`,
    body: `<defs>${GRAIN}${GLASS_DEFS}${grad('dusk', [[0, '#4468dc'], [.35, '#7f8bf0'], [.62, '#d3a5e4'], [.8, '#ffc3c8'], [1, '#ffd6b6']])}${grad('water', [[0, '#f3b6d6'], [1, '#a9a3f0']])}`
      + `<linearGradient id="tint" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".56"/><stop offset=".5" stop-color="#fff" stop-opacity=".4"/><stop offset="1" stop-color="#fff" stop-opacity=".5"/></linearGradient>`
      + `<radialGradient id="warm"><stop offset="0" stop-color="#ffb347" stop-opacity=".75"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>`
      + `<clipPath id="pOut">${box}</clipPath><clipPath id="pIn">${pane(P.x + inset, P.y + inset, P.w - inset * 2, P.h - inset * 2, P.r - inset)}</clipPath></defs>`
      + `<g id="scene">${scene.replace('<g transform="translate(0 0)">', '<g class="cl">')}</g>`
      + shape(`M640 ${H + 10}C680 400 760 366 860 362C980 352 1090 352 ${W + 20} 372V${H + 10}Z`, '#2a2f5e') + `<path d="M760 392C830 376 890 374 940 378M1040 384C1090 380 1130 384 1170 392" fill="none" stroke="#6a74b8" stroke-width="2.5" stroke-linecap="round"/>`
      + `<circle class="glow" cx="956" cy="320" r="150" fill="url(#warm)"/>` + at(858, 366, CAT, 0, .62) + at(956, 356, FIRE, 0, .9) + sparks + at(1086, 364, DEV, 0, 1.02)
      + `<rect width="${W}" height="${H}" fill="url(#gr)"/>` + glass
      + say(118, 208, 96, 'Hi, I’m Akarsh', 'letter-spacing="-1"') + say(122, 268, 33, 'I write code. Sometimes it catches fire.', 'font-style="italic"'),
  });
}
