'use client';
import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
type S = { name: string; desc: string; status: 'Available' | 'Planned'; cat: string };
export const SOURCES: S[] = [
  { name: 'PDF documents', desc: 'Filings, agreements, CIMs and decks. Text is extracted on upload and indexed for questions.', status: 'Available', cat: 'Files' },
  { name: 'Word (DOCX)', desc: 'Memos, contracts and drafts, parsed to clean text with their structure kept.', status: 'Available', cat: 'Files' },
  { name: 'Plain text & Markdown', desc: 'Call notes, transcripts and research notes exactly as written.', status: 'Available', cat: 'Files' },
  { name: 'CSV data', desc: 'Tabular exports from your own systems, read alongside narrative documents.', status: 'Available', cat: 'Files' },
  { name: 'Excel workbooks', desc: 'Spreadsheet models and schedules, read sheet by sheet.', status: 'Planned', cat: 'Files' },
  { name: 'PowerPoint decks', desc: 'Presentation text and speaker notes, slide by slide.', status: 'Planned', cat: 'Files' },
  { name: 'SEC EDGAR filings', desc: 'Pull 10-K, 10-Q and 8-K filings directly into a project by ticker.', status: 'Planned', cat: 'Public data' },
  { name: 'Earnings transcripts', desc: 'Bring public call transcripts into a project for cross-quarter questions.', status: 'Planned', cat: 'Public data' },
  { name: 'Google Drive', desc: 'Connect a folder and keep a project in step with it.', status: 'Planned', cat: 'Storage' },
  { name: 'SharePoint & OneDrive', desc: 'Index the libraries where your deal teams already keep their work.', status: 'Planned', cat: 'Storage' },
  { name: 'Box & Dropbox', desc: 'Sync deal folders from the storage your firm already uses.', status: 'Planned', cat: 'Storage' },
  { name: 'Virtual data rooms', desc: 'Question the contents of a deal room without downloading it by hand.', status: 'Planned', cat: 'Deal rooms' },
];
export function SourceDirectory() {
  const [q, setQ] = useState(''); const [sort, setSort] = useState<'feat' | 'az' | 'za'>('feat');
  const list = useMemo(() => {
    let l = SOURCES.filter((s) => (s.name + s.desc + s.cat).toLowerCase().includes(q.toLowerCase()));
    if (sort === 'az') l = [...l].sort((a, b) => a.name.localeCompare(b.name)); if (sort === 'za') l = [...l].sort((a, b) => b.name.localeCompare(a.name));
    return l;
  }, [q, sort]);
  return (
    <div>
      <div className="mb-8 flex flex-col gap-3 sm:flex-row">
        <label className="relative flex-1"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-60" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" aria-label="Search sources" className="field" style={{ paddingLeft: '2.2rem' }} /></label>
        <select value={sort} onChange={(e) => setSort(e.target.value as any)} aria-label="Sort" className="field sm:w-48" style={{ colorScheme: 'dark' }}><option value="feat">Featured</option><option value="az">A–Z</option><option value="za">Z–A</option></select>
      </div>
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((s) => (
          <div key={s.name} className="flex min-h-[190px] flex-col justify-between rounded-lg border p-5" style={{ borderColor: '#262220', background: '#131010' }}>
            <div><div className="flex items-center justify-between"><h3 className="text-lg font-medium">{s.name}</h3>
              <span className="rounded-full px-2 py-0.5 text-[.7rem]" style={s.status === 'Available' ? { background: 'rgba(34,197,94,.14)', color: '#86efac' } : { background: '#26303f', color: '#a8c0ff' }}>{s.status}</span></div>
              <p className="body-s mt-2" style={{ color: '#a09b95' }}>{s.desc}</p></div>
            <p className="mt-4 text-xs" style={{ color: '#6f6a65' }}>{s.cat}</p>
          </div>
        ))}
        {!list.length && <p className="body-s">No sources match “{q}”.</p>}
      </div>
    </div>
  );
}
