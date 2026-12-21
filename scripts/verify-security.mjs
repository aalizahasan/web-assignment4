const base = process.argv[2];
if (!base || !/^https?:\/\//.test(base)) { console.error('Usage: node scripts/verify-security.mjs https://APP.vercel.app'); process.exit(2); }
let failed = 0;
async function test(label, operation) { try { await operation(); console.log('PASS',label); } catch(e) { failed++; console.error('FAIL',label,e.message); } }
function assert(condition,detail) { if(!condition) throw Error(detail); }
await test('Headers + CSP',async()=>{const r=await fetch(base); for(const h of ['content-security-policy','x-frame-options','x-content-type-options','referrer-policy']) assert(r.headers.has(h),'Missing '+h); assert(r.headers.get('x-frame-options')==='DENY','Framing not denied');});
await test('Route input rejects empty body',async()=>{const r=await fetch(base+'/api/comments',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({body:''})}); assert(r.status===400,'Expected 400 got '+r.status);});
await test('Mass assignment rejected',async()=>{const r=await fetch(base+'/api/comments',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({body:'hello',role:'admin'})}); assert(r.status===400,'Expected 400 got '+r.status);});
await test('Admin route requires credentials',async()=>{const r=await fetch(base+'/api/admin/users'); assert(r.status===401,'Expected 401 got '+r.status);});
await test('XSS payload remains plain text',async()=>{const html=await (await fetch(base)).text(); assert(html.includes('&lt;img src=x onerror='),'Payload not escaped in HTML');});
console.log((5-failed)+'/5 checks passed');if(failed)process.exitCode=1;
