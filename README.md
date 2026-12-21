# CSC 337 — Assignment 4: Next.js Security Lab

**Student:** Syeda Aliza Hassan Naqvi · **Registration:** FA23-BCS-145

> Evidence disclosure: This repository was initially EMPTY when inspected on December 21, 2026. This project is a newly created Next.js security demonstration. It is NOT asserted to be the app deployed for Assignment 3. Before/after security tests against Assignment 3 must still be obtained from the actual Assignment 3 app.

## Four implemented mitigations
1. Security headers/CSP via `next.config.mjs`. The policy includes `unsafe-inline` to preserve compatibility with the basic application and is **not** a strict CSP; stronger nonce/hash-based script policies are preferable.
2. Route Handler input validation via strict Zod schema at `POST /api/comments`: empty and unexpected fields yield HTTP 400.
3. Authorization inside `GET /api/admin/users`: anonymous requests yield HTTP 401; valid non-admin signed cookies yield HTTP 403. This sample does not issue sessions, and contains no real user data.
4. XSS-resistant rendering via React JSX escaping in `app/page.jsx`, which shows a malicious `<img onerror>` payload as plain text.

## Run
```sh
npm install
npm run dev
node scripts/verify-security.mjs http://localhost:3000
```

## Deployment and evidence
Import this repository into Vercel, deploy it, then run `node scripts/verify-security.mjs https://YOUR-APP.vercel.app`. Capture browser Network response headers, Postman/curl 400 and 401 status, and the escaped payload visible on the live page. These are **after** snapshots for this demonstration, not actual historical before/after evidence from Assignment 3.

## Limitations
- The static CSP uses `unsafe-inline`, so it does not defeat every injected script. Strong nonces/hashes need a framework-compatible production implementation.
- Input validation does not stop application-level misuse or database-layer injection.
- Admin checks do not replace a production identity provider, CSRF controls, or audit logs.
- Plain-text rendering does not sanitize unsafe HTML inserted by separate third-party widgets.
- No npm audit result, Vercel URL, before screenshots, or deployed verification is claimed without running them.

Reference: https://nextjs.org/docs/app/api-reference/config/next-config-js/headers
