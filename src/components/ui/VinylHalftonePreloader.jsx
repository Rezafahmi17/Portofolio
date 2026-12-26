import * as React from 'react';

// Vinyl Halftone Preloader — Customized for Reza Fahmi Alkhamdani's Backstage Editorial Portfolio.
// Synchronized palette: Stage Pink (#E83677), Stage Ink (#0E0E0E), Cream Glow (#F6F5F0),
// Vermilion Edge (#FF3B00), and Starburst Gold Sparks (#F4BE2A).

const PRESETS = {
  backstage: {
    paper: '#E83677',
    ink: '#0E0E0E',
    glow: '#F6F5F0',
    edge: '#FF3B00',
    spark: '#F4BE2A',
  },
  rhythm: {
    paper: '#f2687c',
    ink: '#1d070b',
    glow: '#fff6c4',
    edge: '#d63250',
    spark: '#ffffff',
  },
  cobalt: {
    paper: '#5370ff',
    ink: '#05081f',
    glow: '#f2f5ff',
    edge: '#1f2fc4',
    spark: '#dfe6ff',
  },
  citrus: {
    paper: '#ffb21a',
    ink: '#1c0e00',
    glow: '#fffbea',
    edge: '#e2531a',
    spark: '#fff8dc',
  },
  newsprint: {
    paper: '#ebe5d8',
    ink: '#151311',
    glow: '#ffffff',
    edge: '#e3402a',
    spark: '#fff7e6',
  },
};

const DISPLAY_STACK =
  'Anton, "Bebas Neue", Oswald, Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif';
const TEXT_STACK =
  '"Plus Jakarta Sans", "Helvetica Neue", Arial, "Segoe UI", sans-serif';

const INTRO_MS = 1050;
const HOLD_MS = 650;
const FLOOD_MS = 680;
const REVEAL_MS = 950;
const LOOP_REST_MS = 2600;

export function vhpClamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

export function vhpSimulated(t) {
  const k = vhpClamp01(t);
  const ease = 1 - Math.pow(1 - k, 2.2);
  const stall = 0.045 * Math.sin(k * Math.PI * 4) * Math.sin(k * Math.PI);
  const v = (ease - stall * (1 - k)) * 100;
  return k >= 1 ? 100 : Math.max(0, Math.min(99.9, v));
}

export function vhpStage(pct, count) {
  const n = Math.max(1, Math.floor(count));
  if (n === 1) return 0;
  if (pct >= 100) return n - 1;
  return Math.max(0, Math.min(n - 2, Math.floor((Math.max(0, pct) / 100) * (n - 1))));
}

export function vhpRpm(pct) {
  const k = vhpClamp01(pct / 40);
  return 33.333 * (1 - Math.pow(1 - k, 3));
}

export function vhpNeedle(pct, rl, rv) {
  const band = rv - rl;
  return rv - band * 0.1 - band * 0.8 * vhpClamp01(pct / 100);
}

export function vhpBeat(ms, bpm) {
  const b = Math.max(30, Math.min(240, bpm || 120));
  const phase = ((ms / 60000) * b) % 1;
  return Math.exp(-phase * 5.5);
}

export function vhpAngleDelta(a, b) {
  let d = a - b;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}

export function vhpPad(pct) {
  const n = Math.max(0, Math.min(100, Math.floor(pct)));
  return (n < 10 ? '00' : n < 100 ? '0' : '') + n;
}

export function vhpRGB(c, fallback) {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((c || '').trim());
  if (!m) return fallback;
  const h = m[1].length === 3 ? m[1].replace(/./g, (x) => x + x) : m[1];
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
}

export function vhpLayout(w, h, count) {
  const W = Math.max(1, w);
  const H = Math.max(1, h);
  const steps = Math.max(1, count - 1);
  const portrait = W < H * 0.9;
  if (!portrait) {
    const u = Math.min(H, W * 0.6);
    const sx = Math.max(W * 0.05, u * 0.07);
    const sy = H * 0.5;
    const rl = u * 0.6;
    const rv = u * 0.8;
    const bx = Math.max(W * 0.66, sx + rv + u * 0.2);
    const by = H * 0.53;
    const fs = u * 0.118;
    const mx = bx - u * 0.27;
    const my = by - u * 0.22;
    const dx = Math.max(u * 0.04, Math.min(u * 0.15, (W - u * 0.05 - fs * 2.3 - mx) / steps));
    const dy = Math.min(u * 0.125, (u * 0.5) / steps);
    return {
      portrait,
      u,
      sx,
      sy,
      rl,
      rv,
      hole: u * 0.036,
      bx,
      by,
      br: u * 0.37,
      fs,
      mx,
      my,
      dx,
      dy,
      tx: sx + u * 0.15,
      ty: sy,
      tw: rl - u * 0.18,
      ts: u * 0.034,
      cell: Math.max(5, Math.min(10, u * 0.0115)),
    };
  }
  const u = Math.min(W, H * 0.6);
  const sx = W * 0.5;
  const sy = H * 0.055;
  const rl = u * 0.78;
  const rv = u * 1.0;
  const by = Math.max(H * 0.69, sy + rv + u * 0.17);
  const fs = u * 0.15;
  const mx = W * 0.07;
  const my = by - u * 0.31;
  const dx = Math.max(u * 0.03, Math.min(u * 0.13, (W - W * 0.04 - fs * 2.3 - mx) / steps));
  const dy = Math.min(u * 0.15, (u * 0.6) / steps);
  return {
    portrait,
    u,
    sx,
    sy,
    rl,
    rv,
    hole: u * 0.045,
    bx: W * 0.5,
    by,
    br: u * 0.42,
    fs,
    mx,
    my,
    dx,
    dy,
    tx: sx,
    ty: sy + rl * 0.56,
    tw: rl * 1.3,
    ts: u * 0.045,
    cell: Math.max(4.5, Math.min(9, u * 0.016)),
  };
}

const VERT = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';

const FRAG = [
  'precision highp float;',
  'uniform vec2 uRes;uniform float uTime,uCell,uU,uIntro,uE1,uE2,uBeat,uEnergy,uNeedle,uScratch,uHole,uPx;',
  'uniform vec2 uSpin,uRec;uniform vec3 uBurst,uPaper,uInk,uSpark;',
  'float sat(float x){return clamp(x,0.,1.);}',
  'float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}',
  'float field(vec2 p){',
  ' float u=uU;vec2 d=p-uSpin;float r=length(d);float a=atan(d.y,d.x);float soft=.012*u;',
  ' float disc=smoothstep(uRec.x-soft,uRec.x+soft,r)*(1.-smoothstep(uRec.y-soft*1.6,uRec.y+soft*1.6,r));',
  ' float zone=sat((r-uRec.x)/(uRec.y-uRec.x));',
  ' float groove=.8+.2*sin(r/uCell*1.9)*sin(zone*31.);',
  ' float sheen=pow(abs(cos(a-.8)),12.)*sin(zone*3.14159);',
  ' float vinyl=disc*groove*(1.-.62*sheen);',
  ' float nd=(r-uNeedle)/(.0055*u+uPx);vinyl*=1.-.9*exp(-nd*nd)*disc;',
  ' float hole=0.;',
  ' vec2 q=p-uBurst.xy;float rr=length(q);float th=atan(q.y,q.x);float t=uTime;',
  ' float s1=pow(.5+.5*sin(th*9.+t*.35),3.);float s2=pow(.5+.5*sin(th*14.-t*.55+1.3),6.);float s3=.5+.5*sin(th*37.+t*1.7);',
  ' float R=uBurst.z*(1.+uEnergy*(.2*s1+.24*s2+.04*s3)+.07*uBeat*uEnergy+.1*uScratch*s3);',
  ' float bs=.06*u;float burst=1.-smoothstep(R-bs,R+bs*.8,rr);',
  ' float rays=pow(.5+.5*sin(th*19.+2.*sin(th*3.+t*.2)),30.)*(1.-smoothstep(R,R*1.5,rr))*smoothstep(R*.75,R,rr);',
  ' burst=max(burst,rays*.75*uEnergy);',
  ' burst*=smoothstep(uRec.x-soft,uRec.x+soft*4.,r);',
  ' vec2 nc=p/uRes-.5;nc.x*=uRes.x/uRes.y;',
  ' float tone=.14*smoothstep(.45,1.05,length(nc))*smoothstep(uRec.x,uRec.x+soft*5.,r);',
  ' float f=max(max(vinyl,hole),max(burst,tone));',
  ' float ir=mix(-.3*u,length(uRes)*1.15,uIntro);f*=1.-smoothstep(ir-.35*u,ir,r);',
  ' float fr=mix(-.3*u,length(uRes)*1.25,uE1);f=max(f,1.-smoothstep(fr-.3*u,fr,rr));',
  ' return sat(f);',
  '}',
  'float cover(vec2 p){',
  ' vec2 g=mat2(.70710678,-.70710678,.70710678,.70710678)*p;',
  ' vec2 cc=(floor(g/uCell)+.5)*uCell;',
  ' vec2 c=mat2(.70710678,.70710678,-.70710678,.70710678)*cc;',
  ' float f;',
  ' if(uE2>0.){float rv=mix(-.45*uU,length(uRes)*1.2,uE2);f=smoothstep(rv-.45*uU,rv,length(c-uBurst.xy));}',
  ' else f=field(c);',
  ' float rad=sqrt(f)*uCell*.8;float dist=length(g-cc);',
  ' return max(1.-smoothstep(rad-uPx*.9,rad+uPx*.9,dist),step(.985,f));',
  '}',
  'void main(){',
  ' vec2 p=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y);',
  ' vec2 o=vec2(1.,.6)*uPx*(1.1+5.*uScratch);',
  ' float cr=cover(p+o);float cg=cover(p);float cb=cover(p-o);',
  ' if(uE2>0.){gl_FragColor=vec4(uInk*cg,cg);return;}',
  ' vec3 col=vec3(mix(uPaper.r,uInk.r,cr),mix(uPaper.g,uInk.g,cg),mix(uPaper.b,uInk.b,cb));',
  ' float hr=length(p-uSpin);float hm=1.-smoothstep(uHole-uPx,uHole+uPx,hr);',
  ' hm=max(hm,(1.-smoothstep(uPx*.6,uPx*1.4,abs(hr-uHole*1.9)))*.55);',
  ' col=mix(col,uInk,hm*uIntro);',
  ' float sc=uU*.085;vec2 sp=p/sc;sp.y+=uTime*.12;vec2 id=floor(sp);vec2 fr=fract(sp);',
  ' float h=hash(id);vec2 pos=vec2(hash(id+3.1),hash(id+7.7))*.8+.1;',
  ' float tw=pow(.5+.5*sin(uTime*(1.4+h*3.)+h*40.),6.)*step(.6,h);',
  ' float sz=(.9+1.4*h)*uPx/sc;',
  ' float s=step(abs(fr.x-pos.x),sz)*step(abs(fr.y-pos.y),sz)*tw*cg*(1.-uE1);',
  ' col=mix(col,uSpark,s);',
  ' col+=(hash(p+fract(uTime*7.)*91.)-.5)*.045;',
  ' gl_FragColor=vec4(col,1.);',
  '}',
].join('\n');

const VHP_CSS = `
.vhp-overlay {
  position: fixed; inset: 0; z-index: 9990; overflow: hidden; isolation: isolate;
}
.vhp-overlay[data-phase="exit"] { pointer-events: none; }
.vhp-gate {
  position: absolute; inset: 0; z-index: 5; overflow: hidden; background: var(--vhp-paper); color: var(--vhp-ink);
  -webkit-font-smoothing: antialiased; touch-action: none; user-select: none; -webkit-user-select: none;
}
.vhp-gate[data-gl="true"][data-phase="exit"] { background: transparent; }
.vhp-gate[data-fade="true"] { opacity: 0; transition: opacity 450ms ease; }
.vhp-gate[data-scratch="true"] { cursor: grabbing; }
.vhp-canvas { position: absolute; left: 0; top: 0; display: block; max-width: none; pointer-events: none; }
.vhp-dots {
  position: absolute; inset: 0; pointer-events: none;
  background-image: radial-gradient(circle, var(--vhp-ink) 0 46%, transparent 49%);
  background-size: var(--vhp-cell) var(--vhp-cell);
}
.vhp-ring { position: absolute; pointer-events: none; overflow: visible; max-width: none; animation: vhp-fade 900ms 180ms both; }
.vhp-ring text { font-family: var(--vhp-text); font-weight: 800; letter-spacing: .3em; text-transform: uppercase; fill: var(--vhp-ink); }
.vhp-label {
  position: absolute; margin: 0; padding: 0; list-style: none; line-height: 1; color: var(--vhp-ink);
  font-family: var(--vhp-text); transform: translateY(-50%); transition: opacity 480ms ease, transform 680ms cubic-bezier(.7,0,.3,1);
}
.vhp-label[data-align="center"] { transform: translate(-50%, -50%); text-align: center; }
.vhp-label > * { display: block; margin: 0; text-shadow: .05em .05em 0 var(--vhp-shade); animation: vhp-rise 850ms cubic-bezier(.2,.8,.2,1) both; }
.vhp-title { font-weight: 700; font-size: 1em; letter-spacing: -.015em; animation-delay: 260ms !important; }
.vhp-sub { font-weight: 600; font-size: .64em; margin-top: .3em !important; opacity: .9; animation-delay: 340ms !important; }
.vhp-big { position: relative; font-weight: 800; font-size: 2.35em; letter-spacing: -.035em; line-height: .96; margin-top: .08em !important; white-space: nowrap; animation-delay: 420ms !important; }
.vhp-big > b { display: inline-block; font-weight: inherit; }
.vhp-big > b[data-ready="true"] { animation: vhp-pop 600ms cubic-bezier(.2,1.6,.4,1) both; }
.vhp-count {
  display: inline-block; vertical-align: top; margin-left: .3em; font-size: .26em; font-weight: 800; letter-spacing: .06em;
  font-family: var(--font-mono, monospace);
  font-variant-numeric: tabular-nums; line-height: 1; transform: translateY(.42em); text-shadow: none;
}
.vhp-cred { font-weight: 800; font-size: .46em; letter-spacing: .05em; text-transform: uppercase; line-height: 1.38; margin-top: .58em !important; animation-delay: 500ms !important; }
.vhp-label[data-align="center"] .vhp-count { position: absolute; left: 100%; top: 0; }
.vhp-menu { position: absolute; inset: 0; margin: 0; padding: 0; list-style: none; pointer-events: none; }
.vhp-stage { position: absolute; left: 0; top: 0; animation: vhp-slide 850ms cubic-bezier(.16,1,.3,1) both; animation-delay: calc(380ms + var(--i) * 100ms); }
.vhp-item {
  all: unset; box-sizing: border-box; position: relative; display: block; pointer-events: auto; cursor: default;
  font-family: var(--vhp-display); font-weight: 400; line-height: .9; letter-spacing: .015em; text-transform: uppercase; white-space: nowrap;
  color: var(--vhp-ink);
  text-shadow: .018em .018em 0 var(--vhp-paper), .036em .036em 0 var(--vhp-paper), .052em .052em 0 var(--vhp-edge);
  transform: skewX(-7deg) rotate(-3deg) translateX(var(--vhp-nudge, 0px));
  transition: transform 420ms cubic-bezier(.2,.9,.2,1), opacity 400ms ease, color 300ms ease, filter 400ms ease;
}
.vhp-item[data-state="next"] { opacity: .55; filter: saturate(.7); }
.vhp-item[data-state="done"] { opacity: .9; }
.vhp-item:hover { --vhp-nudge: .1em; opacity: 1; }
.vhp-item[data-state="on"] {
  color: var(--vhp-glow); opacity: 1; z-index: 2;
  transform: skewX(-7deg) rotate(-3deg) translateX(var(--vhp-nudge, 0px)) scale(calc(1.04 + var(--vhp-beat, 0) * .035));
  text-shadow:
    -.012em -.012em 0 var(--vhp-ink), .012em -.012em 0 var(--vhp-ink), -.012em .012em 0 var(--vhp-ink),
    .02em .02em 0 var(--vhp-edge), .035em .035em 0 var(--vhp-edge), .05em .05em 0 var(--vhp-edge), .065em .065em 0 var(--vhp-ink),
    0 0 .32em var(--vhp-halo);
}
.vhp-item[data-state="on"]::before, .vhp-item[data-state="on"]::after, .vhp-item:hover::before, .vhp-item:hover::after {
  content: attr(data-text); position: absolute; left: 0; top: 0; pointer-events: none; text-shadow: none; mix-blend-mode: screen;
}
.vhp-item[data-state="on"]::before, .vhp-item:hover::before { color: #ff3b00; opacity: .55; transform: translate(calc(-.02em - var(--vhp-beat, 0) * .03em), .006em); }
.vhp-item[data-state="on"]::after, .vhp-item:hover::after { color: #f4be2a; opacity: .45; transform: translate(calc(.02em + var(--vhp-beat, 0) * .03em), -.006em); }
.vhp-item[data-state="on"]::before, .vhp-item[data-state="on"]::after { clip-path: inset(var(--vhp-slice, 40%) 0 calc(100% - var(--vhp-slice, 40%) - 18%) 0); }
.vhp-item:enabled { cursor: pointer; }
.vhp-item:focus-visible { outline: 2px solid var(--vhp-glow); outline-offset: .12em; }
.vhp-item .vhp-play { display: inline-block; font-size: .5em; margin-left: .3em; vertical-align: .55em; transition: transform 300ms ease; }
.vhp-item:enabled:hover .vhp-play { transform: translateX(.25em); }
.vhp-skip {
  position: absolute; right: clamp(16px, 2.6vmin, 34px); top: clamp(14px, 2.4vmin, 28px); z-index: 12;
  border: 1.5px solid var(--vhp-ink); background: var(--vhp-glow); color: var(--vhp-ink);
  font-family: var(--font-mono, monospace); font-size: 10.5px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase;
  padding: 7px 14px; border-radius: 999px; cursor: pointer;
  transition: transform 220ms ease, background-color 220ms ease, color 220ms ease, opacity 350ms ease;
  animation: vhp-fade 700ms 500ms both;
}
.vhp-skip:hover { background: var(--vhp-ink); color: var(--vhp-glow); transform: translateY(-1px); }
.vhp-hint {
  position: absolute; right: clamp(16px, 2.6vmin, 34px); bottom: clamp(14px, 2.4vmin, 30px); margin: 0;
  font-family: var(--font-mono, monospace); font-size: 10.5px; font-weight: 800; letter-spacing: .16em; text-transform: uppercase;
  color: var(--vhp-glow); background: var(--vhp-ink); padding: .8em 1.25em .76em 1.05em; border-radius: 999px;
  border: 1px solid rgba(246, 245, 240, 0.16);
  animation: vhp-fade 900ms 950ms both; transition: opacity 400ms ease;
}
.vhp-hint > i { display: inline-block; width: .65em; height: .65em; margin-right: .65em; border-radius: 50%; background: var(--vhp-spark); vertical-align: -.02em; animation: vhp-blink 1s steps(2, start) infinite; }
.vhp-gate[data-phase="exit"] .vhp-label { opacity: 0; transform: translate(-6%, -50%) scale(.96); }
.vhp-gate[data-phase="exit"] .vhp-label[data-align="center"] { transform: translate(-50%, -54%) scale(.96); }
.vhp-gate[data-phase="exit"] .vhp-ring,
.vhp-gate[data-phase="exit"] .vhp-hint,
.vhp-gate[data-phase="exit"] .vhp-skip { opacity: 0; transition: opacity 320ms ease; }
.vhp-gate[data-phase="exit"] .vhp-stage { animation: vhp-leave 560ms cubic-bezier(.7,0,.84,0) both; animation-delay: calc(var(--i) * 55ms); }
.vhp-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@keyframes vhp-fade { from { opacity: 0; } }
@keyframes vhp-rise { from { opacity: 0; transform: translateY(.6em); } }
@keyframes vhp-slide { from { opacity: 0; transform: translate(1.4em, -.5em); } }
@keyframes vhp-leave { to { opacity: 0; transform: translate(2.2em, .6em); } }
@keyframes vhp-pop { from { opacity: 0; transform: scale(.7) rotate(-4deg); } }
@keyframes vhp-blink { to { opacity: .18; } }
@media (prefers-reduced-motion: reduce) {
  .vhp-label > *, .vhp-stage, .vhp-ring, .vhp-hint, .vhp-skip, .vhp-big > b[data-ready="true"] { animation: none !important; }
  .vhp-item, .vhp-label { transition: none; }
  .vhp-item[data-state="on"] { transform: skewX(-7deg) rotate(-3deg) scale(1.04); }
  .vhp-item::before, .vhp-item::after { display: none; }
  .vhp-hint > i { animation: none; }
}
`;

function makeShader(gl, type, src) {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s);
    return null;
  }
  return s;
}

export default function VinylHalftonePreloader({
  loop = false,
  progress,
  durationMs = 2800,
  enter = 'auto',
  preset = 'backstage',
  palette,
  title = 'Reza Fahmi',
  subtitle = 'full-stack & mobile',
  loadingWord = 'Loading',
  readyWord = 'Backstage',
  credits = ['D3 Manajemen Informatika', "Polinela · Portfolio '26"],
  ringText = 'SIDE A  ·  REZA FAHMI ALKHAMDANI  ·  BACKSTAGE PASS  ·  31+ WORKS & 3 HKI  ·  2026  ·  ',
  stages = ['Tuning', 'Building', 'Pressing', 'Enter'],
  bpm = 122,
  hint = 'Drag the vinyl to scratch',
  displayFamily = DISPLAY_STACK,
  textFamily = TEXT_STACK,
  fontHref = null,
  onExitStart,
  onComplete,
  className = '',
}) {
  const colors = { ...(PRESETS[preset] || PRESETS.backstage), ...(palette || {}) };
  const list = stages.length ? stages : ['Enter'];
  const [run, setRun] = React.useState(0);
  const [phase, setPhase] = React.useState('load');
  const [count, setCount] = React.useState(0);
  const [size, setSize] = React.useState({ w: 0, h: 0 });
  const [gl, setGl] = React.useState(true);
  const [reduced, setReduced] = React.useState(false);

  const gateRef = React.useRef(null);
  const canvasRef = React.useRef(null);
  const ringRef = React.useRef(null);
  const labelRef = React.useRef(null);
  const menuRef = React.useRef(null);
  const playRef = React.useRef(null);
  const onExitStartRef = React.useRef(onExitStart);
  onExitStartRef.current = onExitStart;
  const onCompleteRef = React.useRef(onComplete);
  onCompleteRef.current = onComplete;

  const opts = React.useRef({ progress, durationMs, enter, loop, bpm, colors, n: list.length, reduced });
  opts.current = { progress, durationMs, enter, loop, bpm, colors, n: list.length, reduced };
  const live = React.useRef({});

  React.useEffect(() => {
    if (!fontHref || typeof document === 'undefined') return;
    const has = Array.from(document.querySelectorAll('link[rel="stylesheet"]')).some(
      (l) => l.href === fontHref,
    );
    if (has) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = fontHref;
    document.head.appendChild(link);
  }, [fontHref]);

  React.useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  React.useEffect(() => {
    if (phase === 'done') return;
    const gate = gateRef.current;
    if (!gate) return;
    const L = {
      w: gate.clientWidth,
      h: gate.clientHeight,
      pct: 0,
      shown: 0,
      phase: 'load',
      readyAt: 0,
      exitAt: 0,
      rot: 0,
      vel: 0,
      scratching: false,
      lastA: 0,
      lastT: 0,
      scratch: 0,
      mx: 0,
      my: 0,
      sx: 0,
      sy: 0,
      wantExit: false,
      skipNow: false,
    };
    live.current = L;
    setSize({ w: L.w, h: L.h });

    const canvas = canvasRef.current;
    let ctx = null;
    let prog = null;
    const U = {};
    let soft = false;
    if (canvas) {
      try {
        ctx =
          canvas.getContext('webgl', { premultipliedAlpha: true, antialias: false, alpha: true }) ||
          canvas.getContext('experimental-webgl');
      } catch {
        ctx = null;
      }
    }
    if (ctx) {
      const vs = makeShader(ctx, ctx.VERTEX_SHADER, VERT);
      const fs = makeShader(ctx, ctx.FRAGMENT_SHADER, FRAG);
      const p = vs && fs ? ctx.createProgram() : null;
      if (p && vs && fs) {
        ctx.attachShader(p, vs);
        ctx.attachShader(p, fs);
        ctx.linkProgram(p);
        if (ctx.getProgramParameter(p, ctx.LINK_STATUS)) prog = p;
      }
      if (prog) {
        ctx.useProgram(prog);
        const buf = ctx.createBuffer();
        ctx.bindBuffer(ctx.ARRAY_BUFFER, buf);
        ctx.bufferData(ctx.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), ctx.STATIC_DRAW);
        const loc = ctx.getAttribLocation(prog, 'a');
        ctx.enableVertexAttribArray(loc);
        ctx.vertexAttribPointer(loc, 2, ctx.FLOAT, false, 0, 0);
        for (const k of [
          'uRes',
          'uTime',
          'uCell',
          'uU',
          'uIntro',
          'uE1',
          'uE2',
          'uBeat',
          'uEnergy',
          'uNeedle',
          'uScratch',
          'uHole',
          'uPx',
          'uSpin',
          'uRec',
          'uBurst',
          'uPaper',
          'uInk',
          'uSpark',
        ]) {
          U[k] = ctx.getUniformLocation(prog, k);
        }
        const dbg = ctx.getExtension('WEBGL_debug_renderer_info');
        const name = dbg ? String(ctx.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : '';
        soft = /swiftshader|llvmpipe|software/i.test(name);
      } else {
        ctx = null;
      }
    }
    setGl(!!ctx);

    let scale = 1;
    const resize = () => {
      L.w = Math.max(1, gate.clientWidth);
      L.h = Math.max(1, gate.clientHeight);
      setSize({ w: L.w, h: L.h });
      if (!canvas || !ctx) return;
      const budget = soft ? 1.1e6 : 2.4e6;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      scale = Math.min(dpr, Math.sqrt(budget / (L.w * L.h)));
      canvas.width = Math.max(1, Math.round(L.w * scale));
      canvas.height = Math.max(1, Math.round(L.h * scale));
      canvas.style.width = `${L.w}px`;
      canvas.style.height = `${L.h}px`;
      ctx.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(gate);

    const t0 = performance.now();
    let last = t0;
    const loadFrom = t0 + 180;
    let raf = 0;
    let shownInt = -1;
    let exitNotified = false;

    const triggerExit = (now) => {
      L.phase = 'exit';
      L.exitAt = now;
      setPhase('exit');
      if (!exitNotified) {
        exitNotified = true;
        onExitStartRef.current?.();
      }
    };

    const frame = (now) => {
      const o = opts.current;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const ms = now - t0;
      const still = o.reduced;

      if (L.skipNow && L.phase !== 'exit' && L.phase !== 'done') {
        L.shown = 100;
        L.pct = 100;
        setCount(100);
        triggerExit(now);
      }

      if (L.phase === 'load') {
        const real = o.progress;
        const target =
          real === undefined
            ? vhpSimulated((now - loadFrom) / Math.max(600, o.durationMs))
            : Math.max(0, Math.min(100, Number(real) || 0));
        L.shown = still
          ? Math.max(L.shown, target)
          : Math.max(L.shown, L.shown + (target - L.shown) * Math.min(1, dt * 9));
        if (target >= 100 && L.shown > 99.5) L.shown = 100;
        if (L.shown >= 100 && ms > INTRO_MS * 0.75) {
          L.phase = 'ready';
          L.readyAt = now;
          setPhase('ready');
        }
      }
      L.pct = L.shown;
      const ci = Math.floor(L.shown);
      if (ci !== shownInt) {
        shownInt = ci;
        setCount(ci);
      }
      if (L.phase === 'ready' && (L.wantExit || (o.enter === 'auto' && now - L.readyAt > HOLD_MS))) {
        triggerExit(now);
      }
      const exitLen = still || !ctx ? 450 : FLOOD_MS + REVEAL_MS;
      if (L.phase === 'exit' && now - L.exitAt > exitLen) {
        L.phase = 'done';
        setPhase('done');
        return;
      }

      const motor = still ? 0 : vhpRpm(L.pct) * 6 * (L.phase === 'exit' ? 1.6 : 1);
      if (!L.scratching) {
        L.vel += (motor - L.vel) * Math.min(1, dt * 2.2);
        L.rot += L.vel * dt;
      }
      const off = L.scratching ? 1 : Math.min(1, Math.abs(L.vel - motor) / 500);
      L.scratch += (off - L.scratch) * Math.min(1, dt * 8);
      if (ringRef.current) {
        ringRef.current.setAttribute('transform', `rotate(${(L.rot % 360).toFixed(2)})`);
      }

      L.sx += (L.mx - L.sx) * Math.min(1, dt * 3);
      L.sy += (L.my - L.sy) * Math.min(1, dt * 3);
      const lay = vhpLayout(L.w, L.h, o.n);
      const px = still ? 0 : L.sx * lay.u * 0.012;
      const py = still ? 0 : L.sy * lay.u * 0.012;
      if (labelRef.current) {
        labelRef.current.style.translate = `${(-px * 0.6).toFixed(1)}px ${(-py * 0.6).toFixed(1)}px`;
      }
      if (menuRef.current) {
        menuRef.current.style.translate = `${(px * 1.2).toFixed(1)}px ${(py * 1.2).toFixed(1)}px`;
      }
      const beat = still ? 0 : vhpBeat(ms, o.bpm);
      gate.style.setProperty('--vhp-beat', beat.toFixed(3));
      if (!still) {
        gate.style.setProperty('--vhp-slice', `${Math.round(((ms * 0.37) % 70) + 5)}%`);
      }

      if (ctx && prog && canvas) {
        const c = o.colors;
        const s = scale;
        const intro = still ? 1 : vhpClamp01(ms / INTRO_MS);
        const ie = 1 - Math.pow(1 - intro, 3);
        const et = L.phase === 'exit' ? now - L.exitAt : 0;
        const e1 = L.phase === 'exit' && !still ? vhpClamp01(et / FLOOD_MS) : 0;
        const e2 = L.phase === 'exit' && !still ? vhpClamp01((et - FLOOD_MS) / REVEAL_MS) : 0;
        const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
        const energy = 0.45 + 0.55 * vhpClamp01(L.pct / 100) + (L.phase === 'ready' ? 0.15 : 0);
        ctx.uniform2f(U.uRes, canvas.width, canvas.height);
        ctx.uniform1f(U.uTime, still ? 0 : ms / 1000);
        ctx.uniform1f(U.uCell, lay.cell * s);
        ctx.uniform1f(U.uU, lay.u * s);
        ctx.uniform1f(U.uPx, s);
        ctx.uniform1f(U.uIntro, ie);
        ctx.uniform1f(U.uE1, ease(e1));
        ctx.uniform1f(U.uE2, e2 > 0 ? Math.max(0.0001, ease(e2)) : 0);
        ctx.uniform1f(U.uBeat, beat);
        ctx.uniform1f(U.uEnergy, energy);
        ctx.uniform1f(U.uScratch, still ? 0 : L.scratch);
        ctx.uniform1f(U.uHole, lay.hole * s);
        ctx.uniform1f(U.uNeedle, vhpNeedle(L.pct, lay.rl, lay.rv) * s);
        ctx.uniform2f(U.uSpin, (lay.sx - px * 0.6) * s, (lay.sy - py * 0.6) * s);
        ctx.uniform2f(U.uRec, lay.rl * s, lay.rv * s);
        ctx.uniform3f(U.uBurst, (lay.bx + px) * s, (lay.by + py) * s, lay.br * s);
        const P = vhpRGB(c.paper, [0.91, 0.21, 0.47]);
        const I = vhpRGB(c.ink, [0.05, 0.05, 0.05]);
        const K = vhpRGB(c.spark, [0.96, 0.75, 0.16]);
        ctx.uniform3f(U.uPaper, P[0], P[1], P[2]);
        ctx.uniform3f(U.uInk, I[0], I[1], I[2]);
        ctx.uniform3f(U.uSpark, K[0], K[1], K[2]);
        ctx.clearColor(0, 0, 0, 0);
        ctx.clear(ctx.COLOR_BUFFER_BIT);
        ctx.drawArrays(ctx.TRIANGLES, 0, 3);
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    const local = (e) => {
      const r = gate.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onDown = (e) => {
      if (e.target.closest && e.target.closest('button')) return;
      const p = local(e);
      const lay = vhpLayout(L.w, L.h, opts.current.n);
      const d = Math.hypot(p.x - lay.sx, p.y - lay.sy);
      if (d > lay.rv || d < lay.hole) return;
      L.scratching = true;
      L.lastA = Math.atan2(p.y - lay.sy, p.x - lay.sx);
      L.lastT = performance.now();
      gate.dataset.scratch = 'true';
      try {
        gate.setPointerCapture(e.pointerId);
      } catch {
        // ignore pointer capture error
      }
    };
    const onMove = (e) => {
      const p = local(e);
      L.mx = (p.x / L.w) * 2 - 1;
      L.my = (p.y / L.h) * 2 - 1;
      if (!L.scratching) return;
      const lay = vhpLayout(L.w, L.h, opts.current.n);
      const a = Math.atan2(p.y - lay.sy, p.x - lay.sx);
      const now = performance.now();
      const da = (vhpAngleDelta(a, L.lastA) * 180) / Math.PI;
      const dts = Math.max(0.008, (now - L.lastT) / 1000);
      L.rot += da;
      L.vel = L.vel * 0.5 + (da / dts) * 0.5;
      L.lastA = a;
      L.lastT = now;
    };
    const onUp = () => {
      L.scratching = false;
      delete gate.dataset.scratch;
    };
    const onLeave = () => {
      L.mx = 0;
      L.my = 0;
    };
    gate.addEventListener('pointerdown', onDown);
    gate.addEventListener('pointermove', onMove);
    gate.addEventListener('pointerup', onUp);
    gate.addEventListener('pointercancel', onUp);
    gate.addEventListener('pointerleave', onLeave);
    const onLost = (e) => {
      e.preventDefault();
      setGl(false);
    };
    canvas?.addEventListener('webglcontextlost', onLost);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      gate.removeEventListener('pointerdown', onDown);
      gate.removeEventListener('pointermove', onMove);
      gate.removeEventListener('pointerup', onUp);
      gate.removeEventListener('pointercancel', onUp);
      gate.removeEventListener('pointerleave', onLeave);
      canvas?.removeEventListener('webglcontextlost', onLost);
    };
  }, [run, phase === 'done']);

  React.useEffect(() => {
    if (phase !== 'done') return undefined;
    if (!loop) {
      onCompleteRef.current?.();
      return undefined;
    }
    const t = setTimeout(() => {
      setCount(0);
      setPhase('load');
      setRun((r) => r + 1);
    }, LOOP_REST_MS);
    return () => clearTimeout(t);
  }, [phase, loop]);

  React.useEffect(() => {
    if (phase === 'ready' && enter === 'click') {
      playRef.current?.focus({ preventScroll: true });
    }
  }, [phase, enter]);

  const goIn = () => {
    if (live.current.phase === 'ready') live.current.wantExit = true;
  };

  const skipIntro = () => {
    live.current.skipNow = true;
  };

  if (phase === 'done' && !loop) return null;

  const lay = vhpLayout(size.w || 1280, size.h || 720, list.length);
  const ready = phase === 'ready' || phase === 'exit';
  const lit = ready ? list.length - 1 : vhpStage(count, list.length);
  const ringR = lay.rl * 0.925;
  const ringFont = Math.max(9, lay.u * 0.022);
  const ringId = `vhp-ring-${run}`;
  const fade = phase === 'exit' && (reduced || !gl);

  return (
    <div
      className={`vhp-overlay ${className}`}
      data-phase={phase}
      style={{
        '--vhp-paper': colors.paper,
        '--vhp-ink': colors.ink,
        '--vhp-glow': colors.glow,
        '--vhp-edge': colors.edge,
        '--vhp-spark': colors.spark,
        '--vhp-halo': `color-mix(in srgb, ${colors.glow} 55%, transparent)`,
        '--vhp-shade': `color-mix(in srgb, ${colors.ink} 22%, transparent)`,
        '--vhp-display': displayFamily,
        '--vhp-text': textFamily,
        '--vhp-cell': `${lay.cell * 1.15}px`,
      }}
    >
      <style>{VHP_CSS}</style>
      {phase === 'done' ? null : (
        <div
          key={run}
          ref={gateRef}
          className="vhp-gate"
          data-phase={phase}
          data-gl={gl}
          data-fade={fade}
          role="progressbar"
          aria-label={`${title}: ${loadingWord}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={count}
        >
          {gl ? (
            <canvas ref={canvasRef} className="vhp-canvas" aria-hidden="true" />
          ) : (
            <div
              className="vhp-dots"
              aria-hidden="true"
              style={{
                WebkitMaskImage: `radial-gradient(circle at ${lay.sx}px ${lay.sy}px, transparent ${lay.hole}px, #000 ${
                  lay.hole + 1
                }px, #000 ${lay.hole * 1.6}px, transparent ${lay.hole * 1.7}px, transparent ${
                  lay.rl
                }px, #000 ${lay.rl + lay.u * 0.03}px, #000 ${lay.rv}px, transparent ${
                  lay.rv + lay.u * 0.03
                }px), radial-gradient(circle at ${lay.bx}px ${lay.by}px, #000 ${
                  lay.br * 0.9
                }px, transparent ${lay.br * 1.5}px)`,
                maskImage: `radial-gradient(circle at ${lay.sx}px ${lay.sy}px, transparent ${lay.rl}px, #000 ${
                  lay.rl + lay.u * 0.03
                }px, #000 ${lay.rv}px, transparent ${lay.rv + lay.u * 0.03}px), radial-gradient(circle at ${
                  lay.bx
                }px ${lay.by}px, #000 ${lay.br * 0.9}px, transparent ${
                  lay.br * 1.5
                }px), radial-gradient(circle at ${lay.sx}px ${lay.sy}px, #000 ${
                  lay.hole
                }px, transparent ${lay.hole + 1}px)`,
              }}
            />
          )}

          {!loop && (
            <button
              type="button"
              onClick={skipIntro}
              className="vhp-skip"
              aria-label="Skip intro preloader"
            >
              SKIP INTRO ↗
            </button>
          )}

          <svg
            className="vhp-ring"
            aria-hidden="true"
            width={ringR * 2 + 40}
            height={ringR * 2 + 40}
            viewBox={`${-ringR - 20} ${-ringR - 20} ${ringR * 2 + 40} ${ringR * 2 + 40}`}
            style={{ left: lay.sx - ringR - 20, top: lay.sy - ringR - 20 }}
          >
            <g ref={ringRef}>
              <defs>
                <path
                  id={ringId}
                  d={`M ${-ringR} 0 A ${ringR} ${ringR} 0 1 1 ${ringR} 0 A ${ringR} ${ringR} 0 1 1 ${-ringR} 0`}
                />
              </defs>
              <circle
                r={lay.rl * 0.985}
                fill="none"
                stroke={colors.ink}
                strokeWidth={lay.u * 0.012}
                strokeDasharray={`${lay.u * 0.006} ${lay.u * 0.0135}`}
                opacity={0.55}
              />
              <circle
                r={ringR - ringFont * 0.95}
                fill="none"
                stroke={colors.ink}
                strokeWidth={0.75}
                opacity={0.35}
              />
              <text fontSize={ringFont} opacity={0.68}>
                <textPath href={`#${ringId}`}>{ringText + ringText + ringText}</textPath>
              </text>
            </g>
          </svg>

          <div
            ref={labelRef}
            className="vhp-label"
            data-align={lay.portrait ? 'center' : 'start'}
            style={{ left: lay.tx, top: lay.ty, fontSize: lay.ts, maxWidth: lay.tw }}
            aria-hidden="true"
          >
            <span className="vhp-title">{title}</span>
            <span className="vhp-sub">{subtitle}</span>
            <span className="vhp-big">
              <b key={ready ? 'r' : 'l'} data-ready={ready}>
                {ready ? readyWord : loadingWord}
              </b>
              <span className="vhp-count">{vhpPad(count)}</span>
            </span>
            <span className="vhp-cred">
              {credits.map((c, i) => (
                <React.Fragment key={i}>
                  {i ? <br /> : null}
                  {c}
                </React.Fragment>
              ))}
            </span>
          </div>

          <ol ref={menuRef} className="vhp-menu" style={{ fontSize: lay.fs }}>
            {list.map((s, i) => {
              const last = i === list.length - 1;
              const state = i === lit ? 'on' : i < lit ? 'done' : 'next';
              return (
                <li
                  key={i}
                  className="vhp-stage"
                  style={{
                    left: lay.mx + i * lay.dx,
                    top: lay.my + i * lay.dy,
                    '--i': i,
                  }}
                >
                  {last ? (
                    <button
                      ref={playRef}
                      type="button"
                      className="vhp-item"
                      data-state={state}
                      data-text={s}
                      disabled={phase !== 'ready'}
                      onClick={goIn}
                    >
                      {s}
                      {ready ? (
                        <span className="vhp-play" aria-hidden="true">
                          ▶
                        </span>
                      ) : null}
                    </button>
                  ) : (
                    <span
                      className="vhp-item"
                      data-state={state}
                      data-text={s}
                      aria-current={state === 'on' ? 'step' : undefined}
                    >
                      {s}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>

          {hint ? (
            <p className="vhp-hint" aria-hidden="true">
              <i />
              {ready && enter === 'click' ? `Press ${list[list.length - 1]}` : hint}
            </p>
          ) : null}
          <span className="vhp-sr" aria-live="polite">
            {ready ? readyWord : ''}
          </span>
        </div>
      )}
    </div>
  );
}
