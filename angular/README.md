# Komdosh website

Use Node.js 26 and npm from this directory. Install the locked dependencies and the headless Chromium browser once.

```sh
npm ci
npx playwright install chromium --only-shell
```

Run `npm start` for local development at <http://localhost:4200/>. Use `npm run lint` to check the application and test code.

## Test and publish

`npm test` runs the production build and the Playwright tests. The tests load the generated files locally and block third-party requests, including analytics. They cover the GitHub Pages layout, English and Russian content, project links, career highlights, research results and mobile navigation. `npm run e2e` runs the same suite.

GitHub Pages serves the repository root on `master`. Both `npm run build` and `npm test` regenerate `../index.html` and `../dist/`. Commit these outputs together with the source changes. The HTML uses `/dist/` as the base for scripts, styles and assets.

The Angular application builder replaces the legacy webpack toolchain. Keep the Babel override while Angular pins an older release than the one in PR #47.
