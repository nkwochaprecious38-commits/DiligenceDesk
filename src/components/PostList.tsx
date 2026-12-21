'use client';
import Link from 'next/link';
import { useState } from 'react';
import type { Post } from '@/lib/content';
export function PostList({ posts, base, title }: { posts: Post[]; base: string; title: string }) {
  const cats = ['All', ...Array.from(new Set(posts.map((p) => p.cat)))];
  const [c, setC] = useState('All');
  const list = posts.filter((p) => c === 'All' || p.cat === c);
  const [first, ...rest] = list;
  return (
    <div className="theme-light">
      <section className="wrap" style={{ paddingTop: 'clamp(7rem,12vw,10rem)' }}>
        <h1 className="h-xl">{title}</h1>
        {first && (
          <Link href={`${base}/${first.slug}`} className="mt-12 grid gap-6 border-t pt-8 md:grid-cols-[1fr_2fr]" style={{ borderColor: 'var(--bd)' }}>
            <div className="eyebrow">{first.cat} · {first.date}</div>
            <div><h2 className="h-md max-w-2xl">{first.title}</h2><p className="body-s mt-3 max-w-xl" style={{ color: 'var(--soft)' }}>{first.excerpt}</p><span className="link-u mt-5 inline-block text-sm">Read more</span></div>
          </Link>
        )}
        <div className="mt-12 flex flex-wrap gap-2" role="tablist">
          {cats.map((x) => <button key={x} role="tab" aria-selected={c === x} onClick={() => setC(x)} className="rounded-full border px-4 py-1.5 text-sm transition" style={{ borderColor: 'var(--bd)', background: c === x ? '#171717' : 'transparent', color: c === x ? '#fff' : 'inherit' }}>{x} {x === 'All' ? posts.length : posts.filter((p) => p.cat === x).length}</button>)}
        </div>
      </section>
      <section className="wrap pb-24 pt-8">
        <div className="grid border-t md:grid-cols-3" style={{ borderColor: 'var(--bd)' }}>
          {rest.map((p) => (
            <Link key={p.slug} href={`${base}/${p.slug}`} className="group flex min-h-[260px] flex-col justify-between border-b p-6 transition hover:bg-black/[.03] md:border-r" style={{ borderColor: 'var(--bd)' }}>
              <div className="eyebrow">{p.cat} · {p.date}</div>
              <div><h3 className="text-xl font-medium leading-tight">{p.title}</h3><p className="body-s mt-3" style={{ color: 'var(--soft)' }}>{p.excerpt}</p></div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
