import Link from 'next/link';
import { FOOT } from '@/lib/site';
export function Footer() {
  return (
    <footer className="foot theme-dark">
      <div className="wrap">
        <div className="fcols">
          {FOOT.map((c) => (
            <div key={c.h}><h5>{c.h}</h5>{c.l.map(([t, h]) => <Link key={h} href={h}>{t}</Link>)}</div>
          ))}
        </div>
        <div className="bigmark" aria-hidden="true">DiligenceDesk</div>
        <p className="pb-10 text-center text-[.8rem] uppercase tracking-wide" style={{ fontFamily: 'var(--ff-serif)', color: '#8a8480' }}>Copyright © {new Date().getFullYear()} DiligenceDesk</p>
      </div>
    </footer>
  );
}
