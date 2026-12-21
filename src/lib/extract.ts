import mammoth from 'mammoth';

export const ALLOWED: Record<string, string> = { pdf: 'application/pdf', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', txt: 'text/plain', md: 'text/markdown', csv: 'text/csv' };
export const extOf = (n: string) => n.split('.').pop()?.toLowerCase() ?? '';

export async function extractText(buf: Buffer, name: string): Promise<string> {
  const ext = extOf(name);
  let text = '';
  if (ext === 'pdf') {
    const { PDFParse } = await import('pdf-parse');
    const parser = new PDFParse({ data: new Uint8Array(buf) });
    try { const r = await parser.getText(); text = r.text; } finally { await parser.destroy().catch(() => {}); }
  } else if (ext === 'docx') {
    text = (await mammoth.extractRawText({ buffer: buf })).value;
  } else if (['txt', 'md', 'csv'].includes(ext)) {
    text = buf.toString('utf8');
  } else throw new Error('Unsupported file type. Use PDF, DOCX, TXT, MD or CSV.');
  return text.replace(/\u0000/g, '').replace(/\r\n/g, '\n').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}
