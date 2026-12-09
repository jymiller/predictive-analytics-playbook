# Field lab browser checks

These tests serve repository files through an intercepted test URL; they do not publish, call live fleet services or modify the repository. They check ranking at multiple capacities, incomplete follow-up, economics validation, JSON/SVG exports, walkthrough controls, brief visibility, local anchors, mobile page width, ready-made MP4 playback metadata/duration, and a real 36-second WebM export that can be decoded at 1280 × 720.

Use Node.js and an installed Playwright package/browser. For a disposable development checkout:

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node tests/field-lab.cjs
```

If Chromium is already installed elsewhere, set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to its executable path. Screenshots and a sample fictional video go to the system temporary directory; set `OUTPUT_DIR` to an existing directory to keep them elsewhere. The recording check takes 36 seconds and expects Chromium WebM/canvas support.

The test uses mocked HTTPS responses so it validates the actual static files without a local server. After publishing, separately verify that GitHub Pages serves the new files and that the README and homepage link to them. Passing browser checks does not validate a predictive model or establish causal impact.
