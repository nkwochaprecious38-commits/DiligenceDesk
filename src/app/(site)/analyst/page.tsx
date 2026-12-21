import type { Metadata } from 'next';
import { Cta, CtaBand } from '@/components/sections';
import { HeroArt } from '@/components/art';
import { Reveal } from '@/components/Reveal';
export const metadata: Metadata = { title: 'Analyst', description: 'The DiligenceDesk Analyst answers questions over your deal documents with citations to the exact passage.' };

const PROMPTS: [string, string[]][] = [
  ['Summarize the change-of-control provisions across these credit agreements.', ['Credit agreements']],
  ['Which of these CIMs meet our revenue and margin criteria?', ['CIMs', 'Investment criteria']],
  ['What did management say about guidance on the last two calls?', ['Earnings transcripts']],
  ['List every consent right the buyer needs from counterparties.', ['Contracts', 'Disclosure schedule']],
  ['Draft questions for the upcoming management meeting.', ['Board decks', 'Expert call notes']],
  ['Where do these term sheets differ on liquidation preference?', ['Term sheets']],
  ['Pull every covenant with a leverage test and its threshold.', ['Credit agreements']],
  ['Recap the data room and flag missing documents.', ['Data room index']],
];
const FEATS = [
  ['Ask in plain language', 'No query syntax and no setup. Write the question the way you would ask a colleague, scoped to the files in your project.'],
  ['A source behind every claim', 'Answers come back with the quote and the file it was drawn from, so checking takes seconds instead of an afternoon.'],
  ['Draft the memo', 'Ask for a written report on a project. The draft is built from your documents and keeps its references.'],
  ['Keep the thread', 'Conversations are saved to the project. Come back tomorrow and the history, and the context, are still there.'],
  ['Stay in control', 'Credit usage is visible on every plan. You decide which files are in a project and what the model sees.'],
];
const PRINCIPLES = [
  ['The answer is only as good as the evidence.', 'Design principle'], ['If it cannot be cited, it should say so.', 'Design principle'],
  ['Read everything, then show your work.', 'Design principle'], ['Fast is only useful when it is also right.', 'Design principle'],
  ['Your documents stay yours.', 'Design principle'], ['The reviewer gets the last word.', 'Design principle'],
];
export default function Page() {
  return (
    <>
      <section className="hero theme-dark" style={{ minHeight: 'max(92vh,640px)' }}>
        <div className="hero-art" style={{ opacity: .7 }}><HeroArt /></div>
        <Reveal><h1 className="h-xl max-w-4xl">Staff the Analyst on<br />your next deal</h1><div className="mt-8"><Cta variant="btn-lg">Get started</Cta></div></Reveal>
      </section>
      <section className="theme-dark sec overflow-hidden">
        <div className="wrap">
          <Reveal><h2 className="h-lg mb-14 max-w-2xl">The Analyst knows your way of working</h2></Reveal>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            {PROMPTS.map(([p, tags], i) => (
              <Reveal key={p} delay={(i % 4) * 60}><div className="flex h-full min-h-[190px] flex-col justify-between rounded-lg border p-5" style={{ background: '#151211', borderColor: '#262220' }}>
                <p className="text-[1rem] leading-snug">{p}</p>
                <div className="mt-6 flex flex-wrap gap-1.5">{tags.map((t) => <span key={t} className="rounded-full px-2.5 py-1 text-[.72rem]" style={{ background: '#26303f', color: '#a8c0ff' }}>{t}</span>)}</div>
              </div></Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="theme-dark sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          {FEATS.map(([t, d], i) => (
            <Reveal key={t}><div className="grid gap-4 border-t py-10 md:grid-cols-[6rem_1fr_1fr] md:py-14" style={{ borderColor: '#262220' }}>
              <span className="text-xs" style={{ color: '#828282' }}>(0{i + 1})</span>
              <h3 className="h-md">{t}</h3><p className="lede max-w-md opacity-70">{d}</p>
            </div></Reveal>
          ))}
        </div>
      </section>
      <section className="theme-dark sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal><h2 className="h-lg mb-12">Built for the<br />way diligence works</h2></Reveal>
          <div className="hscroll">{PRINCIPLES.map(([q, a]) => (<div key={q} className="flex min-h-[300px] flex-[0_0_min(380px,82vw)] flex-col justify-between rounded-lg border p-6" style={{ background: '#151211', borderColor: '#262220', scrollSnapAlign: 'start' }}><p className="h-md">“{q}”</p><p className="text-sm" style={{ color: '#9a9a9a' }}>{a}</p></div>))}</div>
        </div>
      </section>
      <section className="theme-dark" style={{ padding: 'clamp(4rem,8vw,7rem) var(--gutter)' }}>
        <div className="wrap flex flex-col items-center text-center"><Reveal><h2 className="h-xl">Add the Analyst<br />to your team</h2><div className="mt-8"><Cta variant="btn-lg">Get started</Cta></div></Reveal></div>
      </section>
      <CtaBand title="Meet the Analyst" sub="Upload a file and ask the first question. It takes a couple of minutes." />
    </>
  );
}
