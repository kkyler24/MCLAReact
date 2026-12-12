# MCLA v2.0: Morse Code Learning Academy

MCLA began as a Morse code game Ky Kyler played with her special education students. The idea was to start with dots and dashes, then connect those patterns to letters and sounds alongside regular alphabet instruction. This is an educational concept demo, not a validated reading intervention.

**MCLA v2.0** is the React edition of [MCLA v1.5](https://kkyler24.github.io/mcla-classic/). It restores Home, About Us, and Games without an application server. The playable Morse game links to v1.5. Code Collector and Math Invaders are prototypes and are not presented as playable here.

## Build and preview

Use Node.js 24. Run `npm ci`, `npm run build`, then `npm run preview`. For development, use `npm run dev`.

Vite outputs static files in `dist/`; its relative asset paths work under a repository URL. React Router uses hash routes, which remain reachable when a visitor refreshes a page on GitHub Pages. On the release repository, set **Settings → Pages → Source** to **GitHub Actions**. The supplied workflow builds from `main`, checks the dependency audit, and publishes only `dist/`. The private preview branch does not deploy on push.

The showcase has no login, forms, database, external runtime scripts, or service worker. The built HTML restricts which browser resources can load. The original app and its development history stay in the private repository.

## Original React project credits

Ky Kyler: content, design, and software development. Bea House: back-end engineering and authentication. Shaminder Singh: UX and quality assurance.
