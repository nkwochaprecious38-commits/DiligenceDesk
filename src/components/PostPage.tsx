import Link from 'next/link';
import { notFound } from 'next/navigation';
import { POSTS } from '@/lib/content';
import { CtaBand } from './sections';
export function PostPage({ slug, kind }: { slug: string; kind: 'blog' | 'resource' }) {
  const p = POSTS.find((x) => x.slug === slug && x.kind === kind); if (!p) notFound();
  const base = kind === 'blog' ? '/blog' : '/resources';
  return (<>
    <article className="theme-light" style={{ paddingTop: 'clamp(7rem,12vw,10rem)', paddingBottom: '6rem' }}>
      <div className="mx-auto max-w-3xl px-5">
        <Link href={base} className="eyebrow">← {kind === 'blog' ? 'Blog' : 'Resources'}</Link>
        <p className="eyebrow mt-8">{p.cat} · {p.date}{p.by ? ` · ${p.by}` : ''}</p>
        <h1 className="h-lg mt-4">{p.title}</h1>
        <p className="lede mt-6" style={{ color: 'var(--soft)' }}>{p.excerpt}</p>
        <div className="mt-10 space-y-5 text-[1.0625rem] leading-relaxed">{p.body.map((b, i) => <p key={i}>{b}</p>)}</div>
      </div>
    </article>
    <CtaBand title="Try it on your own documents" />
  </>);
}
