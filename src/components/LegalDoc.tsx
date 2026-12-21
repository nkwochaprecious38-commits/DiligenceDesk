export function LegalDoc({ title, updated = 'December 21, 2026', sections }: { title: string; updated?: string; sections: [string, string[]][] }) {
  return (
    <article className="theme-pale" style={{ padding: 'clamp(8rem,12vw,10rem) 0 6rem' }}>
      <div className="mx-auto max-w-3xl px-5">
        <h1 className="h-lg">{title}</h1><p className="eyebrow mt-4">Last updated {updated}</p>
        <p className="body-s mt-6 rounded border p-3" style={{ borderColor: 'var(--bd)' }}>This document is a plain-language template provided with the product. It should be reviewed by your legal counsel before you rely on it.</p>
        {sections.map(([h, ps]) => (<section key={h} className="mt-10"><h2 className="mb-3 text-xl font-medium">{h}</h2>{ps.map((p, i) => <p key={i} className="mb-3 leading-relaxed">{p}</p>)}</section>))}
      </div>
    </article>
  );
}
