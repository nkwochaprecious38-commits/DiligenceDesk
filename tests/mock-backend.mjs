// Test double for Supabase (Auth + PostgREST + Storage) and Gemini. Used ONLY for local end-to-end tests:
//   node tests/mock-backend.mjs   (listens on :54321 for Supabase and :54322 for Gemini)
import http from 'http'; import crypto from 'crypto';
const db = {}; const users = {}; const files = new Set(); const uid = () => crypto.randomUUID();
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
const jwt = (u) => `${b64({ alg: 'HS256', typ: 'JWT' })}.${b64({ sub: u.id, email: u.email, role: 'authenticated', aud: 'authenticated', exp: Math.floor(Date.now() / 1000) + 3600, iat: Math.floor(Date.now() / 1000) })}.sig`;
const sub = (req) => { try { return JSON.parse(Buffer.from((req.headers.authorization || '').split('.')[1], 'base64url')).sub; } catch { return null; } };
const session = (u) => ({ access_token: jwt(u), token_type: 'bearer', expires_in: 3600, expires_at: Math.floor(Date.now() / 1000) + 3600, refresh_token: 'r-' + u.id, user: u });
const body = (req) => new Promise((r) => { const c = []; req.on('data', (d) => c.push(d)); req.on('end', () => r(Buffer.concat(c))); });
const OWNED = ['dd_projects', 'dd_documents', 'dd_messages', 'dd_grid_columns', 'dd_grid_cells', 'dd_reports', 'dd_usage_events', 'dd_notifications'];
const T = (n) => (db[n] ||= []);
function match(row, q) { for (const [k, v] of q) { if (['select', 'order', 'limit', 'on_conflict'].includes(k)) continue; const [op, val] = [v.slice(0, v.indexOf('.')), v.slice(v.indexOf('.') + 1)]; const x = String(row[k]); if (op === 'eq' && x !== val) return false; if (op === 'gte' && !(String(row[k]) >= val)) return false; if (op === 'neq' && x === val) return false; if (op === 'ilike' && x.toLowerCase() !== val.toLowerCase()) return false; if (op === 'is' && val === 'null' && row[k] != null) return false; if (op === 'in') { if (!val.slice(1, -1).split(',').includes(x)) return false; } } return true; }
function embed(table, rows, sel) {
  const m = [...sel.matchAll(/(dd_\w+)\((\w+)\)/g)];
  return rows.map((r) => { const o = { ...r }; for (const [, t, f] of m) { const key = t === 'dd_documents' ? 'project_id' : 'id'; const related = T(t).filter((x) => (t === 'dd_projects' ? x.id === r.project_id : x.project_id === r.id)); o[t] = f === 'count' ? [{ count: related.length }] : related.map((x) => ({ [f]: x[f] })); if (t === 'dd_projects') o[t] = related[0] ? { name: related[0].name } : null; } return o; });
}
const send = (res, code, data, h = {}) => { res.writeHead(code, { 'Content-Type': 'application/json', ...h }); res.end(data === undefined ? '' : JSON.stringify(data)); };

const sb = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x'); const p = url.pathname; const raw = await body(req); const me = sub(req);
  res.setHeader('Access-Control-Allow-Origin', '*'); res.setHeader('Access-Control-Allow-Headers', '*'); res.setHeader('Access-Control-Allow-Methods', '*'); res.setHeader('Access-Control-Expose-Headers', '*');
  if (req.method === 'OPTIONS') return send(res, 204);
  if (p === '/auth/v1/settings') return send(res, 200, { mailer_autoconfirm: true });
  if (p === '/auth/v1/signup') { const j = JSON.parse(raw); if (Object.values(users).some((u) => u.email === j.email)) return send(res, 422, { code: 422, msg: 'User already registered' }); const u = { id: uid(), email: j.email, password: j.password, user_metadata: j.data || {}, aud: 'authenticated', role: 'authenticated', app_metadata: {}, created_at: new Date().toISOString() }; users[u.id] = u; T('dd_profiles').push({ id: u.id, email: u.email, full_name: u.user_metadata.full_name || '', company: null, plan: 'free', plan_status: 'active', plan_period_end: null, created_at: new Date().toISOString() }); return send(res, 200, session(u)); }
  if (p === '/auth/v1/token') { const j = JSON.parse(raw); const u = Object.values(users).find((x) => x.email === j.email && x.password === j.password); return u ? send(res, 200, session(u)) : send(res, 400, { code: 400, error_code: 'invalid_credentials', msg: 'Invalid login credentials' }); }
  if (p === '/auth/v1/user') { if (req.method === 'PUT') { const u = users[me]; Object.assign(u, JSON.parse(raw)); return send(res, 200, u); } const u = users[me]; return u ? send(res, 200, u) : send(res, 401, { msg: 'invalid JWT' }); }
  if (p === '/auth/v1/logout') return send(res, 204);
  if (p.startsWith('/storage/v1/object/')) { const path = decodeURIComponent(p.replace('/storage/v1/object/', '')); if (req.method === 'POST') { files.add(path); return send(res, 200, { Key: path, Id: uid() }); } if (req.method === 'DELETE') { const j = raw.length ? JSON.parse(raw) : {}; (j.prefixes || []).forEach((x) => files.delete('dd-documents/' + x)); return send(res, 200, []); } }
  if (p.startsWith('/rest/v1/rpc/dd_charge')) { const j = JSON.parse(raw); if (!me) return send(res, 401, {}); if (j.p_amount < 1) return send(res, 400, { message: 'invalid charge' }); T('dd_usage_events').push({ id: uid(), user_id: me, project_id: j.p_project, kind: j.p_kind, credits: j.p_amount, created_at: new Date().toISOString() }); return send(res, 204); }
  if (p.startsWith('/rest/v1/')) {
    const t = p.replace('/rest/v1/', ''); const known = ['dd_profiles', 'dd_stripe_events', 'dd_contact_messages', ...OWNED];
    if (!known.includes(t)) return send(res, 404, { code: 'PGRST205', message: `Could not find the table 'public.${t}'` });
    const q = [...url.searchParams.entries()]; const prefer = req.headers.prefer || '';
    const admin = (req.headers.authorization || '').includes('SERVICE-ROLE'); const scope = (rows) => admin ? rows : rows.filter((r) => (t === 'dd_profiles' ? r.id === me : OWNED.includes(t) ? r.user_id === me : true));
    if (req.method === 'GET' || req.method === 'HEAD') {
      let rows = scope(T(t)).filter((r) => match(r, q)); const ord = url.searchParams.get('order'); if (ord) for (const o of ord.split(',').reverse()) { const [c, d] = o.split('.'); rows = [...rows].sort((a, b) => (a[c] > b[c] ? 1 : a[c] < b[c] ? -1 : 0) * (d === 'desc' ? -1 : 1)); }
      const lim = url.searchParams.get('limit'); const total = rows.length; if (lim) rows = rows.slice(0, +lim);
      const h = { 'Content-Range': `0-${Math.max(0, rows.length - 1)}/${total}` };
      if (req.method === 'HEAD') return send(res, 200, undefined, h);
      const out = embed(t, rows, url.searchParams.get('select') || '*');
      if ((req.headers.accept || '').includes('vnd.pgrst.object')) return out.length === 1 ? send(res, 200, out[0], h) : send(res, 406, { code: 'PGRST116', message: 'JSON object requested, multiple (or no) rows returned', details: `The result contains ${out.length} rows` });
      return send(res, 200, out, h);
    }
    if (req.method === 'POST') {
      const j = JSON.parse(raw); const arr = Array.isArray(j) ? j : [j]; const out = [];
      if (OWNED.includes(t) && !me && !admin) return send(res, 401, {});
      for (const r0 of arr) { const r = { id: uid(), created_at: new Date().toISOString(), ...r0 }; if (OWNED.includes(t)) { if (!admin && r.user_id && r.user_id !== me) return send(res, 403, { message: 'new row violates row-level security policy' }); if (!admin) r.user_id = me; }
        if (t === 'dd_projects') r.updated_at = r.created_at; if (t === 'dd_documents' || t === 'dd_messages' || t === 'dd_grid_columns' || t === 'dd_grid_cells' || t === 'dd_reports') { if (!admin && !T('dd_projects').some((x) => x.id === r.project_id && x.user_id === me)) return send(res, 400, { message: 'project not found' }); }
        if (t === 'dd_documents') { r.text_content ||= ''; }
        if (t === 'dd_grid_cells' && url.searchParams.get('on_conflict')) { const i = T(t).findIndex((x) => x.column_id === r.column_id && x.document_id === r.document_id); if (i >= 0) { r.id = T(t)[i].id; T(t)[i] = { ...T(t)[i], ...r }; out.push(T(t)[i]); continue; } }
        if (t === 'dd_stripe_events' && T(t).some((x) => x.id === r.id)) return send(res, 409, { code: '23505', message: 'duplicate key' });
        T(t).push(r); out.push(r); }
      const sel = url.searchParams.get('select');
      if (prefer.includes('return=representation')) { const o = embed(t, out, sel || '*'); return (req.headers.accept || '').includes('vnd.pgrst.object') ? send(res, 201, o[0]) : send(res, 201, o); } return send(res, 201);
    }
    if (req.method === 'PATCH') { const j = JSON.parse(raw); const rows = scope(T(t)).filter((r) => match(r, q)); rows.forEach((r) => Object.assign(r, j)); return send(res, 204); }
    if (req.method === 'DELETE') { const keep = []; const rows = T(t); const del = new Set(scope(rows).filter((r) => match(r, q))); db[t] = rows.filter((r) => !del.has(r)); if (t === 'dd_projects' || t === 'dd_documents') for (const c of ['dd_documents', 'dd_messages', 'dd_grid_columns', 'dd_grid_cells', 'dd_reports']) { const gone = new Set([...del].map((r) => r.id)); db[c] = T(c).filter((x) => !(gone.has(x.project_id) || (t === 'dd_documents' && gone.has(x.document_id)))); } return send(res, 204); }
  }
  send(res, 404, { message: 'mock: not found ' + p });
}).listen(54321);

// ---- Mock Gemini: answers from the first sentence of the first <document>, so quotes are real (and verifiable).
http.createServer(async (req, res) => {
  const raw = JSON.parse((await body(req)).toString()); const prompt = raw.contents[0].parts[0].text; const schema = raw.generationConfig.responseSchema;
  const m = prompt.match(/<document id="([^"]+)" name="([^"]*)">\n([^]*?)<\/document>/) || prompt.match(/Document "([^"]*)":\n([^]*)\n\nQuestion/);
  const sentence = (txt) => (txt.match(/[^.\n]{20,200}\./) || [txt.slice(0, 80)])[0].trim();
  let out;
  if (/FAIL-PLEASE/.test(prompt)) { res.writeHead(500); return res.end('boom'); }
  if (schema.properties.found) { const txt = m ? m[2] || '' : ''; const doc = prompt.split('\n\nQuestion:')[0]; const q = prompt.split('Question: ')[1] || ''; out = /missing-fact/.test(q) ? { found: false, answer: 'Not stated', quote: null } : { found: true, answer: 'Answer: ' + sentence(doc.replace(/^Document "[^"]*":\n/, '')), quote: sentence(doc.replace(/^Document "[^"]*":\n/, '')) }; }
  else if (schema.properties.sections) out = { title: 'Diligence memo', sections: [{ heading: 'Summary', body: 'The documents describe the deal.', citations: [{ document_id: m[1], quote: sentence(m[3]) }] }, { heading: 'Risks', body: '- None found beyond the cited text.', citations: [{ document_id: m[1], quote: 'THIS QUOTE IS FABRICATED AND NOT IN DOC' }] }] };
  else out = { answer: '**Summary:** ' + sentence(m[3]), citations: [{ document_id: m[1], quote: sentence(m[3]) }, { document_id: m[1], quote: 'An invented sentence that is not present anywhere.' }] };
  res.writeHead(200, { 'Content-Type': 'application/json' }); res.end(JSON.stringify({ candidates: [{ content: { parts: [{ text: JSON.stringify(out) }] } }] }));
}).listen(54322);
console.log('mock supabase :54321, mock gemini :54322');
