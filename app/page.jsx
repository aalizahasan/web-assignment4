const payload = '<img src=x onerror=alert("XSS")>';
const concerns = [
  ['01', 'Cross-site scripting', 'Untrusted text is escaped by React instead of inserted as HTML.'],
  ['02', 'Security headers and CSP', 'HTTP response headers reduce framing and resource-loading attack surface.'],
  ['03', 'Input validation', 'Zod validates JSON payloads before accepting them into a Route Handler.'],
  ['04', 'Server-side authorization', 'Admin routes verify signed, expiring cookies inside the handler.'],
];
export default function Home() {
  return <main className="page"><header className="top"><span>CSC 337 • ASSIGNMENT 4</span><span>SECURITY LAB / 2026</span></header>
  <section className="hero"><p className="eyebrow">NEXT.JS FRONTEND SECURITY</p><h1>Secure by<br/><em>design.</em></h1><p className="lead">Four practical mitigations demonstrated through a real Next.js application and inspectable API endpoints.</p></section>
  <section className="grid">{concerns.map(([n,title,desc])=><article className="card" key={n}><span className="num">{n}</span><h2>{title}</h2><p>{desc}</p></article>)}</section>
  <section className="proof"><div><p className="eyebrow">XSS / SAFE RENDERING</p><h2>Payload displayed, never executed.</h2><p>React renders this deliberately hostile input as ordinary text, rather than raw HTML.</p></div><pre data-testid="xss-safe">{payload}</pre></section>
  <section className="end"><h2>Live verification endpoints</h2><p><code>POST /api/comments</code> — schema validation (400 for bad input)</p><p><code>GET /api/admin/users</code> — requires signed admin session (401 when anonymous)</p><p>Use <code>node scripts/verify-security.mjs YOUR_URL</code> for reproducible checks.</p></section>
  <footer>Syeda Aliza Hassan Naqvi • FA23-BCS-145 • CSC 337</footer></main>;
}
