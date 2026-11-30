# PyKids v2.0
Bilingual static web MVP, 50 exercises, browser Python via Pyodide, parent authentication and managed child profiles, cloud progress and admin summary/suspension.

## Local preview
Run `python -m http.server 8000` in this folder and open http://localhost:8000. Internet is required for Python and Supabase. Guest mode works without database configuration. Do not open index.html directly as a file.

## Supabase
1. Create a new project. In SQL Editor run schema.sql once. Do not run it in an existing production database.
2. Copy project URL and public publishable (or legacy anon) key into config.js. Never use service_role or secret keys in browser code.
3. Enable email/password authentication and email confirmation. Set Site URL and allowed redirects to your deployment URL (and localhost for testing). Configure SMTP for real usage.
4. Register your adult account via Parents, confirm email, sign in. In SQL Editor run `insert into public.admins(id) select id from auth.users where email='YOUR_EMAIL';` replacing the address. Admin uses the same login. Do not grant admin through client code.
5. Create a child nickname, select profile, complete lessons. Verify another parent cannot access those records. Admin can view counts and suspend cloud access; suspension does not disable guest mode or revoke authentication tokens.

## GitHub / Vercel
Create a private GitHub repository, upload the contents of this directory (not the enclosing folder), commit. Import repository in Vercel, choose Other framework, no build command, root output directory. Deploy. Set Supabase auth Site URL to the deployment address. Use appropriate commercial hosting plan if monetizing.

## Before public launch
This is a functional-source MVP, not a certified production platform. The worker limits execution time and can be stopped, but is NOT a security sandbox: arbitrary Python can access worker browser APIs and same-origin resources. Isolate the runner on a separate origin with restrictive network policy before exposing it to untrusted users. Do not use real child data until privacy/security review, verifiable parental consent where required, deletion/retention policy and appropriate notices are implemented. The checkbox is not verified parental consent. Child profiles share the parent's session; no separate child login or parent-area lock. Admin suspension blocks database access, not authentication. No payments, classroom management, full game engine, or account deletion UI. Supabase error strings and Python exceptions may be English. Lessons check output, not use of required constructs. Some lessons use English output tokens in both languages. Voice depends on browser. CDN dependencies require internet. Test on desktop/mobile, with two parent accounts and an admin, before release. No live Supabase or browser tests were performed during generation.

## v2.1 mobile installation (PWA)
For an existing deployment, upload only the files in the PWA update ZIP to the existing repository root, preserving your configured config.js, schema and any custom app.js changes. Deploy over HTTPS. On iOS/iPadOS use Safari > Share > Add to Home Screen; on Android use Chrome > Install app / Add to Home screen. The bilingual Install PyKids button offers instructions or the native prompt when supported. Remove and re-add old shortcuts if the icon does not update. The service worker caches public shell files only; authentication, configuration, cloud progress and Python CDN assets require connectivity. Full offline operation is not supported. No database migration is needed. Test on actual devices before release.
