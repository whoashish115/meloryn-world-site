"use client";

import { useEffect, useMemo, useRef, useState } from "react";

/* ---------- navbar: scroll-spy, reading progress, day/night ---------------------------- */
const SECTIONS = [
  ["abstract", "Abstract"],
  ["environment", "Environment"],
  ["method", "Method"],
  ["training", "Training"],
  ["experiments", "Experiments"],
  ["related", "Related work"],
  ["citation", "Citation"],
] as const;

export function Navbar() {
  const [active, setActive] = useState("");
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      setProgress(h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight));
      let cur = "";
      for (const [id] of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 120) cur = id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a className="brand" href="#top">
          <img className="px" src="/media/icon.png" alt="" />
          <span className="brand-name">Meloryn</span>
        </a>
        <nav className="nav-links" aria-label="Sections">
          {SECTIONS.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={`nav-link${active === id ? " active" : ""}`}>
              {label}
            </a>
          ))}
        </nav>
        <ThemeToggle />
      </div>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />
    </header>
  );
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<"day" | "night">("day");
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "night" ? "night" : "day");
  }, []);
  const flip = () => {
    const next = theme === "day" ? "night" : "day";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("meloryn-theme", next);
    } catch {
      /* storage blocked: the switch still works for this visit */
    }
    setTheme(next);
  };
  return (
    <button className="btn small" onClick={flip} aria-label={`Switch to ${theme === "day" ? "night" : "day"} mode`}>
      {theme === "day" ? <><PixelIcon name="moon" />Night</> : <><PixelIcon name="sun" />Day</>}
    </button>
  );
}

/* ---------- reveal-on-scroll + animated counters --------------------------------------- */
function useInView<T extends Element>(once = true) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once]);
  return [ref, inView] as const;
}

export function Reveal({ children, as = "div", className = "", id }: {
  children: React.ReactNode; as?: "div" | "section" | "figure"; className?: string; id?: string;
}) {
  const [ref, inView] = useInView<HTMLElement>();
  const Tag = as as "div";
  return (
    <Tag ref={ref as React.Ref<HTMLDivElement>} id={id} className={`reveal${inView ? " in" : ""} ${className}`}>
      {children}
    </Tag>
  );
}

export function Counter({ to, prefix = "", suffix = "", decimals = 0 }: {
  to: number; prefix?: string; suffix?: string; decimals?: number;
}) {
  const [ref, inView] = useInView<HTMLSpanElement>();
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setV(to);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 1100);
      setV(to * (1 - Math.pow(1 - k, 3)));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return (
    <span ref={ref}>
      {prefix}
      {v.toLocaleString("en-US", { maximumFractionDigits: decimals, minimumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

/* ---------- sprite viewer --------------------------------------------------------------- */
type Anim = { label: string; src: string; n: number; w: number; h: number; ms: number };
const LUMI: Anim[] = [
  { label: "Idle", src: "/media/lumi-idle.png", n: 8, w: 28, h: 18, ms: 160 },
  { label: "Run", src: "/media/lumi-run.png", n: 4, w: 28, h: 18, ms: 110 },
  { label: "Jump", src: "/media/lumi-jump.png", n: 6, w: 28, h: 18, ms: 120 },
  { label: "Slash", src: "/media/lumi-attack.png", n: 4, w: 28, h: 18, ms: 110 },
  { label: "Hurt", src: "/media/lumi-hurt.png", n: 4, w: 28, h: 18, ms: 160 },
];

export function Sprite({ a, scale }: { a: Anim; scale: number }) {
  const w = a.w * scale;
  return (
    <div
      className="sprite"
      role="img"
      aria-label={a.label}
      style={{
        width: w,
        height: a.h * scale,
        backgroundImage: `url(${a.src})`,
        backgroundSize: `${w * a.n}px ${a.h * scale}px`,
        ["--w" as string]: `${w}px`,
        ["--n" as string]: a.n,
        ["--dur" as string]: `${a.n * a.ms}ms`,
      }}
    />
  );
}

export function SpriteViewer() {                         // all of Lumi's animations at once
  const scale = 4;
  return (
    <div className="sprite-stage">
      {LUMI.map((a) => (
        <figure key={a.label} className="sprite-cell">
          {/* Lumi stands at x 2-14 of each 28-px cell (the rest is room for the slash): shift her over the label */}
          <div style={{ transform: `translateX(${6 * scale}px)` }}><Sprite a={a} scale={scale} /></div>
          <figcaption>{a.label}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function Monsters() {
  const mons: (Anim & { name: string })[] = [
    { name: "Mochi slime · walks, 2 HP", label: "Mochi slime", src: "/media/mon-mochi.png", n: 2, w: 20, h: 16, ms: 260 },
    { name: "Puff ghost · floats toward you", label: "Puff ghost", src: "/media/mon-ghost.png", n: 2, w: 20, h: 16, ms: 220 },
    { name: "Round bat · swoops", label: "Round bat", src: "/media/mon-bat.png", n: 2, w: 20, h: 16, ms: 150 },
    { name: "Light mote · collectible", label: "Light mote", src: "/media/mote.png", n: 4, w: 12, h: 10, ms: 150 },
  ];
  return (
    <div className="monsters">
      {mons.map((m) => (
        <figure key={m.name}>
          <Sprite a={m} scale={m.w === 12 ? 5 : 4} />
          <figcaption className="caption">{m.name}</figcaption>
        </figure>
      ))}
    </div>
  );
}

/* ---------- diffusion-forcing noise figure ------------------------------------------------ */
function mulberry(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function samplePattern(rand: () => number) {
  const T = 16;
  const gauss = () => Math.sqrt(-2 * Math.log(Math.max(rand(), 1e-9))) * Math.cos(2 * Math.PI * rand());
  const k = rand() < 0.15 ? 0 : 1 + Math.floor(rand() * (T - 1));
  return Array.from({ length: T }, (_, i) =>
    i < k ? { t: rand() * 0.1, ctx: true } : { t: 1 / (1 + Math.exp(-gauss())), ctx: false }
  );
}

export function NoiseFigure() {
  const pattern = useMemo(() => samplePattern(mulberry(7)), []);
  return (
    <div>
      <div className="noise-grid">
        {pattern.map((f, i) => (
          <div
            key={i}
            className={`nf${f.ctx ? " ctx" : ""}`}
            style={{ backgroundImage: "url(/media/clip-strip.png)", backgroundSize: "1600% 100%", backgroundPosition: `${(i / 15) * 100}% 0` }}
            title={`frame ${i + 1}: t = ${f.t.toFixed(2)}`}
          >
            <div className="noise" style={{ opacity: Math.min(0.97, f.t) }} />
            <span className="t">t={f.t.toFixed(2)}</span>
          </div>
        ))}
      </div>
      <div className="legend">
        <span><i className="sw" style={{ background: "var(--accent)" }} />clean context (t &lt; 0.1)</span>
        <span><i className="sw" style={{ background: "var(--rule)" }} />noised frames the loss is computed on</span>
      </div>
    </div>
  );
}

/* Small pixel icons for the buttons, drawn on the same 2-px grid as the rest of the page. */
const ICONS = {
  code: ["......#....", "..#...#.#..", ".#...#...#.", "#....#....#", ".#...#...#.", "..#.#...#..", "....#......"],
  play: ["#......", "###....", "#####..", "#######", "#####..", "###....", "#......"],
  chart: [".....#.", ".....#.", "...#.#.", "...#.#.", ".#.#.#.", ".#.#.#.", "#######"],
  quote: ["##.##", "##.##", ".#..#", "#..#."],
  moon: ["..###..", ".###...", "###....", "###....", "###....", ".###...", "..###.."],
  sun: ["...#...", ".#...#.", "..###..", "#.###.#", "..###..", ".#...#.", "...#..."],
};

export function PixelIcon({ name }: { name: keyof typeof ICONS }) {
  const rows = ICONS[name];
  return (
    <svg width={rows[0].length * 2} height={rows.length * 2} viewBox={`0 0 ${rows[0].length} ${rows.length}`}
      shapeRendering="crispEdges" aria-hidden="true">
      {rows.flatMap((r, y) => [...r].map((c, x) =>
        c === "#" ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill="currentColor" /> : null))}
    </svg>
  );
}

/* ---------- causal temporal attention mask ------------------------------------------------- */
export function AttentionMask() {
  const N = 16;
  const [row, setRow] = useState(11);
  const frames = Array.from({ length: N }, (_, i) => i);
  return (
    <div className="attn">
      <div className="attn-x">frame it attends to &rarr;</div>
      <div className="attn-body">
        <div className="attn-y">frame being drawn &rarr;</div>
        <div className="mask" onMouseLeave={() => setRow(11)} role="img"
          aria-label={`Causal attention: frame ${row + 1} attends to frames 1 to ${row + 1}`}>
          <span />
          {frames.map((j) => (
            <span key={`x${j}`} className={`tick${j <= row ? " in" : ""}`}>{j + 1}</span>
          ))}
          {frames.map((i) => [
            <span key={`y${i}`} className={`tick${i === row ? " hl" : ""}`} onMouseEnter={() => setRow(i)}>{i + 1}</span>,
            ...frames.map((j) => (
              <div key={`${i}-${j}`} className={`${j <= i ? "on" : ""}${i === row && j <= i ? " hl" : ""}`}
                onMouseEnter={() => setRow(i)} />
            )),
          ])}
        </div>
      </div>
      <div className="legend">
        <span><i className="sw" style={{ background: "color-mix(in srgb, var(--accent) 45%, var(--paper))" }} />attends</span>
        <span><i className="sw" style={{ background: "var(--rule)" }} />masked: a future frame</span>
        <span><i className="sw" style={{ background: "var(--accent-2)" }} />row {row + 1}: frames 1&ndash;{row + 1}</span>
      </div>
    </div>
  );
}

/* ---------- training curves: the values that were logged to Weights & Biases ------------------ */
type Seg = readonly (readonly number[])[];
const YT = [0.02, 0.05, 0.1, 0.2, 0.5, 1, 2];
export function TrainingCurve({ title, train, val, maxStep, marks = [] }: {
  title: string; train: readonly Seg[]; val: readonly Seg[]; maxStep: number; marks?: { step: number; label: string }[];
}) {
  const W = 440, H = 250, L = 44, B = 36, T = 30, R = 12;
  const lo = Math.log10(0.02), hi = Math.log10(2.5);
  const sx = (s: number) => L + (s / maxStep) * (W - L - R);
  const sy = (v: number) => T + ((hi - Math.log10(Math.min(Math.max(v, 0.02), 2.5))) / (hi - lo)) * (H - T - B);
  const pts = (g: Seg) => g.map(([s, v]) => `${sx(s).toFixed(1)},${sy(v).toFixed(1)}`).join(" ");
  const xt = [0, 0.25, 0.5, 0.75, 1].map((f) => Math.round((f * maxStep) / 1000) * 1000);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={title} style={{ fontFamily: "var(--font-mono)", fontSize: 11 }}>
      <text x={L} y={18} fill="var(--ink)" style={{ fontFamily: "var(--font-pixel)", fontSize: 17 }}>{title}</text>
      {YT.map((v) => (
        <g key={v}>
          <line x1={L} x2={W - R} y1={+sy(v).toFixed(1)} y2={+sy(v).toFixed(1)} stroke="var(--rule)" />
          <text x={L - 6} y={+(sy(v) + 4).toFixed(1)} textAnchor="end" fill="var(--muted)">{v}</text>
        </g>
      ))}
      {xt.map((s) => (
        <text key={s} x={+sx(s).toFixed(1)} y={H - B + 16} textAnchor="middle" fill="var(--muted)">{s ? `${s / 1000}k` : "0"}</text>
      ))}
      <text x={(L + W - R) / 2} y={H - 4} textAnchor="middle" fill="var(--ink-soft)">training step</text>
      {marks.map((m) => (
        <g key={m.step}>
          <line x1={+sx(m.step).toFixed(1)} x2={+sx(m.step).toFixed(1)} y1={T} y2={H - B} stroke="var(--accent-2)" strokeDasharray="4 4" />
          <text x={+(sx(m.step) + 5).toFixed(1)} y={T + 12} fill="var(--accent-2)">{m.label}</text>
        </g>
      ))}
      {train.map((g, i) => (
        <polyline key={`t${i}`} fill="none" stroke="var(--muted)" strokeWidth={1.3} opacity={0.75} points={pts(g)} />
      ))}
      {val.map((g, i) => {
        const c = i < val.length - 1 ? "var(--accent-2)" : "var(--accent)";
        return (
          <g key={`v${i}`}>
            <polyline fill="none" stroke={c} strokeWidth={2.5} points={pts(g)} />
            {g.map(([s, v], j) => (
              <circle key={j} cx={+sx(s).toFixed(1)} cy={+sy(v).toFixed(1)} r={2.4} fill={c}>
                <title>{`step ${s.toLocaleString("en")}: ${v}`}</title>
              </circle>
            ))}
          </g>
        );
      })}
    </svg>
  );
}

/* ---------- accuracy-vs-horizon chart ------------------------------------------------------ */
export function HorizonChart({ series, yMin = 0 }: {
  series: { name: string; color: string; points: [number, number][] }[] | null; yMin?: number;
}) {
  const W = 560, H = 260, L = 52, B = 36, T = 14, R = 16;
  const xs = [1, 4, 8, 16, 32];
  const sx = (h: number) => L + (Math.log2(h) / 5) * (W - L - R);
  const sy = (a: number) => T + ((1 - a) / (1 - yMin)) * (H - T - B);
  const ticks = Array.from({ length: 5 }, (_, i) => yMin + (i * (1 - yMin)) / 4);
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label="Pixel accuracy versus horizon"
        style={{ fontFamily: "var(--font-mono)", fontSize: 11 }}>
        {ticks.map((a) => (
          <g key={a}>
            <line x1={L} x2={W - R} y1={sy(a)} y2={sy(a)} stroke="var(--rule)" />
            <text x={L - 8} y={sy(a) + 4} textAnchor="end" fill="var(--muted)">{`${Math.round(a * 100)}%`}</text>
          </g>
        ))}
        {xs.map((h) => (
          <text key={h} x={sx(h)} y={H - B + 18} textAnchor="middle" fill="var(--muted)">{h}</text>
        ))}
        <text x={(L + W - R) / 2} y={H - 4} textAnchor="middle" fill="var(--ink-soft)">frames after the context (log scale)</text>
        <text x={14} y={(T + H - B) / 2} textAnchor="middle" fill="var(--ink-soft)" transform={`rotate(-90 14 ${(T + H - B) / 2})`}>pixels right</text>
        <line x1={L} x2={W - R} y1={sy(1)} y2={sy(1)} stroke="var(--accent-2)" strokeDasharray="6 4" />
        {series?.map((s) => (
          <g key={s.name}>
            <polyline fill="none" stroke={s.color} strokeWidth={3}
              points={s.points.map(([h, a]) => `${sx(h)},${sy(a)}`).join(" ")} />
            {s.points.map(([h, a]) => (
              <circle key={h} cx={sx(h)} cy={sy(a)} r={4.5} fill={s.color}>
                <title>{`${s.name}, ${h} frames ahead: ${(a * 100).toFixed(2)}%`}</title>
              </circle>
            ))}
          </g>
        ))}
        {!series && (
          <text x={(L + W - R) / 2} y={(T + H - B) / 2} textAnchor="middle" fill="var(--muted)"
            style={{ fontFamily: "var(--font-pixel)", fontSize: 15 }}>no results yet</text>
        )}
      </svg>
      {series && (
        <div className="legend">
          {series.map((s) => (
            <span key={s.name}><i className="sw" style={{ background: s.color }} />{s.name}</span>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------- BibTeX copy -------------------------------------------------------------------- */
export function CopyButton({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      className="btn small"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          setTimeout(() => setDone(false), 1500);
        } catch {
          setDone(false);
        }
      }}
    >
      {done ? "✓ Copied" : "Copy"}
    </button>
  );
}
