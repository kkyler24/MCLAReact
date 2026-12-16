# MCLA v2.0: Morse Code Learning Academy

MCLA began as a Morse code game Ky Kyler played with her special education students. The idea was to start with dots and dashes, then connect those patterns to letters and sounds alongside regular alphabet instruction. This is an educational concept demo, not a validated reading intervention.

**MCLA v2.0** is the React edition of [MCLA v1.5](https://kkyler24.github.io/mcla-classic/). It restores Home, About Us, and Games without an application server. Morse Code Tic Tac Toe runs here with the same rules and scoring as v1.5. Code Collector and Math Invaders are prototypes and are not presented as playable here.

## Morse Code Tic Tac Toe

From **Games**, select **Play Morse Code Tic Tac Toe**. Both players collect their own letters, only one side's marks can score, and the player goes first on a fresh board. The scoring line and crossed-out code stay visible when a letter is earned.

The game logic, word list, and board styles in `public/morse/` were copied unchanged from [MCLA Classic v1.5.4](https://github.com/kkyler24/mcla-classic/tree/dddee939ad8d91954373fb74c211605e8dd34196). Keep those three files in sync if the rules change. The game page uses the same board markup with a local MCLA v2.0 header.

## Build and preview

Use Node.js 24. Run `npm ci`, `npm run build`, then `npm run preview`. For development, use `npm run dev`.

Vite outputs static files in `dist/`; its relative asset paths work under a repository URL. React Router uses hash routes, which remain reachable when a visitor refreshes a page on GitHub Pages. On the release repository, set **Settings → Pages → Source** to **GitHub Actions**. The supplied workflow builds from `main`, checks the dependency audit, and publishes only `dist/`. The private preview branch does not deploy on push.

The showcase has no login, forms, database, external runtime scripts, or service worker. The built HTML restricts which browser resources can load. The original app and its development history stay in the private repository.

## Original React project credits

Ky Kyler: content, design, and software development. Bea House: back-end engineering and authentication. Shaminder Singh: UX and quality assurance.
