// Original generative artwork (SVG) — recreates the visual character of the reference's
// dark hero blades, slatted ribbon and bar-field panels without using any proprietary assets.
const rnd = (seed: number) => () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };

export function HeroArt() {
  const r = rnd(7);
  const blades: { d: string; o: number; g: number }[] = [];
  // left cluster: long diagonal slivers
  for (let i = 0; i < 9; i++) {
    const x0 = 120 + i * 62 + r() * 30, len = 700 + r() * 500, w = 6 + r() * 22;
    const x1 = x0 - len * (0.16 + r() * 0.06);
    blades.push({ d: `M${x0},0 L${x0 + w},0 L${x1 + w * 0.2},${len} L${x1},${len} Z`, o: 0.12 + r() * 0.25, g: Math.floor(r() * 3) });
  }
  // right cluster: fan from the upper right corner
  for (let i = 0; i < 26; i++) {
    const a = (200 + i * 2.4 + r()) * (Math.PI / 180), len = 420 + r() * 520, w = 4 + r() * 16;
    const cx = 1440 + 40, cy = -60;
    const x = cx + Math.cos(a) * len, y = cy - Math.sin(a) * len * -1;
    blades.push({ d: `M${cx},${cy} L${cx + w * 2},${cy + w} L${x},${y} Z`, o: 0.18 + r() * 0.35, g: Math.floor(r() * 3) });
  }
  return (
    <svg className="hero-art" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <defs>
        {[0, 1, 2].map((i) => (
          <linearGradient key={i} id={`bl${i}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={['#6d6d72', '#4a4a50', '#8b8b92'][i]} stopOpacity=".95" />
            <stop offset=".6" stopColor="#17171a" stopOpacity=".7" />
            <stop offset="1" stopColor="#000" stopOpacity="0" />
          </linearGradient>
        ))}
        <radialGradient id="vig" cx="50%" cy="38%" r="60%"><stop offset="0" stopColor="#000" stopOpacity=".85" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
        <filter id="soft"><feGaussianBlur stdDeviation="1.1" /></filter>
      </defs>
      <g filter="url(#soft)" style={{ animation: 'sway 14s ease-in-out infinite alternate', transformOrigin: '50% 0' }}>
        {blades.map((b, i) => <path key={i} d={b.d} fill={`url(#bl${b.g})`} opacity={b.o} />)}
      </g>
      <rect width="1440" height="900" fill="url(#vig)" />
      <style>{`@keyframes sway{from{transform:rotate(-.4deg) scale(1)}to{transform:rotate(.5deg) scale(1.015)}}`}</style>
    </svg>
  );
}

export function SlatRing({ className = '' }: { className?: string }) {
  const N = 76, cx = 450, cy = 470, R = 310;
  const slats = Array.from({ length: N }, (_, i) => {
    const t = i / (N - 1), ang = Math.PI * (1.04 - t * 1.08); // from lower-left, over the top, to lower-right
    const len = 60 + 120 * Math.sin(Math.PI * Math.min(1, Math.max(0, t))) * 0.55 + (t < 0.1 || t > 0.9 ? 40 : 0);
    const x = cx + Math.cos(ang) * R, y = cy - Math.sin(ang) * R * 1.02;
    const deg = (-ang * 180) / Math.PI + 90;
    const shade = Math.round(40 + 190 * Math.abs(Math.sin(i * 0.37 + 1.2)) ** 1.5);
    return { x, y, deg, len, shade, w: 13 + 3 * Math.sin(i) };
  });
  return (
    <svg className={className} viewBox="0 0 900 560" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      {slats.map((s, i) => (
        <g key={i} transform={`translate(${s.x} ${s.y}) rotate(${s.deg})`}>
          <rect x={-s.w / 2} y={-s.len / 2} width={s.w} height={s.len} rx="1" fill={`rgb(${s.shade},${s.shade},${s.shade + 6})`} />
          <rect x={-s.w / 2} y={-s.len / 2} width={s.w * 0.28} height={s.len} fill="#fff" opacity=".18" />
          <rect x={s.w * 0.2} y={-s.len / 2} width={s.w * 0.3} height={s.len} fill="#000" opacity=".28" />
        </g>
      ))}
    </svg>
  );
}

export function BarField({ variant = 0, className = '' }: { variant?: number; className?: string }) {
  const r = rnd(11 + variant * 5), N = 64;
  const col = variant === 0 ? ['#465BFF', '#8F97B3'] : variant === 1 ? ['#E5E5E5', '#6a6a70'] : ['#C1D0FF', '#4a4f66'];
  const bars = Array.from({ length: N }, (_, i) => {
    const t = i / (N - 1);
    const blob = Math.abs(Math.sin(t * 5.2 + variant) * 0.5 + Math.sin(t * 2.1 + variant * 2) * 0.5);
    return { x: 6 + i * 6.1, h: 40 + 150 * Math.abs(Math.sin(t * 3 + variant)) + r() * 30, on: blob > 0.45 };
  });
  return (
    <svg className={className} viewBox="0 0 400 240" preserveAspectRatio="none" style={{ width: '100%', height: '100%' }} aria-hidden="true">
      <rect width="400" height="240" fill="#8E93AE" opacity={variant === 0 ? 1 : 0} />
      {bars.map((b, i) => <rect key={i} x={b.x} y={120 - b.h / 2} width="2.6" height={b.h} rx="1.3" fill={b.on ? col[0] : col[1]} opacity={b.on ? 1 : 0.55} />)}
    </svg>
  );
}

// Stacked translucent cards (right bento tile)
export function StackCards({ labels }: { labels: string[] }) {
  return (
    <div className="absolute inset-x-5 bottom-5 flex flex-col items-center gap-2">
      {labels.map((l, i) => (
        <div key={l} className="w-full rounded-lg px-4 py-3 text-[.9rem] shadow-sm" style={{
          background: `rgba(255,255,255,${0.18 + i * 0.1})`, width: `${82 + i * 6}%`, opacity: 0.45 + i * 0.18, color: '#0d1220',
          transform: `translateY(${(labels.length - i) * 0}px)`,
        }}>{l}</div>
      ))}
    </div>
  );
}

// Abstract "grid" skeleton (decorative, no fabricated data)
export function GridSkeleton({ cols = 4, rows = 6 }: { cols?: number; rows?: number }) {
  return (
    <div className="absolute inset-x-6 top-24 bottom-0 overflow-hidden rounded-t-lg bg-white/95 shadow-xl">
      <div className="grid border-b border-neutral-200 bg-neutral-50" style={{ gridTemplateColumns: `repeat(${cols},1fr)` }}>
        {['Document', 'Question one', 'Question two', 'Question three'].slice(0, cols).map((h) => <div key={h} className="px-4 py-2.5 text-[.75rem] font-medium text-neutral-500">{h}</div>)}
      </div>
      {Array.from({ length: rows }).map((_, r) => (
        <div key={r} className="grid border-b border-neutral-100" style={{ gridTemplateColumns: `repeat(${cols},1fr)` }}>
          {Array.from({ length: cols }).map((_, c) => (
            <div key={c} className="px-4 py-4">
              <div className="h-2 rounded bg-neutral-200" style={{ width: `${55 + ((r * 7 + c * 13) % 40)}%` }} />
              {c > 0 && <div className="mt-2 h-2 rounded bg-neutral-100" style={{ width: `${30 + ((r * 11 + c * 5) % 40)}%` }} />}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
