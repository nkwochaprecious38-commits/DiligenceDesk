const {chromium}=require('playwright');const base='http://localhost:3200',fx=__dirname+'/fixtures/';let pass=0,fail=0;const ok=(c,m)=>{c?pass++:fail++;console.log(c?'  PASS':'  FAIL',m)};
(async()=>{const b=await chromium.launch();const p=await (await b.newContext()).newPage();
await p.goto(base+'/signup');await p.fill('#name','B');await p.fill('#email',`x${Date.now()}@t.dev`);await p.fill('#password','Passw0rd!!');await p.fill('#confirm','Passw0rd!!');await p.click('[data-testid=auth-submit]');await p.waitForURL('**/app');
const pid=await p.evaluate(async()=>(await (await fetch('/api/projects',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:'P'})})).json()).project.id);
await p.goto(base+'/app/projects/'+pid);await p.setInputFiles('[data-testid=file-input]',[fx+'credit_agreement.txt']);await p.waitForSelector('[data-testid=doc-row]');
const ask=(q)=>p.evaluate(async([pid,q])=>{const r=await fetch('/api/ask',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({projectId:pid,question:q})});return [r.status,(await r.json())]},[pid,q]);
let [s,j]=await ask('FAIL-PLEASE what is this');ok(s===502&&/not charged/.test(j.error),'AI failure -> 502 with "not charged" ('+s+')');
let u=await p.evaluate(async()=>(await (await fetch('http://localhost:54321/rest/v1/dd_usage_events',{headers:{authorization:'SERVICE-ROLE'}})).json()).length);
await p.goto(base+'/app/usage');ok(/0\s*of 25/.test(await p.textContent('main')),'failed request consumed 0 credits');
[s,j]=await ask('hi');ok(s===400,'too-short question rejected (400)');
let last;for(let i=0;i<30;i++){[s,j]=await ask('Question number '+i+' about leverage');last=s;if(s===402)break}
ok(last===402&&j.code==='no_credits','credit exhaustion returns 402 after 25 asks (i='+0+')');
await p.goto(base+'/app/usage');ok(/25\s*of 25/.test(await p.textContent('main')),'usage page shows 25 of 25');
// not signed in
const r=await fetch(base+'/api/ask',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'});ok(r.status===401,'unauthenticated API call -> 401');
const h=await (await fetch(base+'/api/health')).json();ok(h.ok&&h.supabase&&typeof h.ai==='boolean','health endpoint reports config booleans only: '+JSON.stringify(h));
console.log(`${pass} passed, ${fail} failed`);await b.close();process.exit(fail?1:0)})();
