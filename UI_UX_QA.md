# UI and UX verification — 5 November 2026

This report records local QA of the production static export before the release commit. Release and deployment status are tracked separately in GitHub Actions.

## Issues fixed

| Issue | Result |
| --- | --- |
| Footer email clipped at smaller desktop widths | Redistributed columns, reduced grid gaps and allowed the full address to wrap. |
| Mobile menu trapped keyboard focus and could leave scrolling locked after a desktop resize | Used disclosure navigation with normal Tab order, Escape focus restoration, outside-click/focus dismissal and automatic closure at the desktop breakpoint. |
| Short landscape screens could hide menu actions | Menu height follows the measured header and the stable viewport; the panel scrolls independently. |
| Enlarged text forced grids, buttons, prices and navigation beyond the viewport | Enabled grid shrinking and text wrapping, made navigation wrap and adjusted price typography. |
| Section anchors had two competing offsets | Used one offset based on the actual header height, including safe-area padding and enlarged text. |
| Overlarge detail headings and cramped hero lines | Adjusted mobile heading sizes, desktop breakpoints and line heights. |
| Project previews were excessively large on small desktops and cropped away screenshot content | Started the two-column grid at 1024px, matched the desktop screenshot aspect ratio and retained the original project colours. |
| Accessible names did not include visible labels | Corrected project, external, credential and explore links; added consistent keyboard focus outlines. |
| Pricing packages lacked an immediate next step | Added an enquiry link to each package and named disclosures by package for assistive technology. |
| Default missing-page screen offered no studio navigation | Added a branded 404 page with home and service recovery links. |
| SoundsGood imagery and case-study features were outdated | Captured its public landing page in Chrome at 1440×900 and 390×844, compressed the PNGs and updated the description to its current discovery, collections and manual planning features. |
| Windows export emitted nested navigation files instead of the dotted URLs requested by Next.js | Added an automatic post-build compatibility step, two regression tests and a CI check. Confirmed affected requests return HTTP 200 without browser errors. Linux-style exports remain unchanged. |

## Verification

- Production build, TypeScript, ESLint and `git diff --check` passed.
- Release double-check: patched Next.js and its ESLint configuration to 16.4.5, PostCSS to 8.5.32, Sharp to 0.35.5, and affected transitive dependencies. The deployment's production dependency audit reports zero vulnerabilities. Build, lint, TypeScript and both export tests pass with those versions.
- Rechecked all 96 layout cases and 48 enlarged-text cases after the dependency updates; no overflow, broken loaded images or H1 errors. The release recheck forced layout after resizing and bounded font loading; the original full image-decoding checks above remain recorded. The rebuilt homepage also passed mobile Lighthouse at 100 accessibility, best practices and SEO, with no failed audits.
- Two static-export regression tests passed, including repeat execution and Linux-style output.
- All 12 pages (home, service overview, three service details, six case studies and the generated 404) passed eight layout sizes: 320×740, 390×844, 844×390, 768×1024, 1024×768, 1280×800, 1440×900 and 1920×1080. No horizontal overflow, broken images or missing/duplicate H1s: **96 checks**.
- All 12 pages also passed at **200% root text size** at widths 320, 768, 1024 and 1440: **48 checks**.
- Initial phone/touch/tablet/desktop checks used Chrome device emulation. The complete final matrix used rendered same-origin iframe viewports in Chrome, with image decoding and font loading completed before measuring.
- Checked mobile Tab order, Escape restoration, desktop resize while open, landscape panel scrolling, pricing disclosure activation using Enter, visible keyboard focus and skip-link focus transfer to `main`.
- All 11 normal pages returned HTTP 200; all internal links and cross-page hash targets resolved. The generated `404.html` was inspected as a template; the local static server's fallback behavior is not a GitHub Pages deployment test.
- Lighthouse on the production export scored **100 accessibility, 100 best practices and 100 SEO**, with no failed audits, for the homepage on mobile and desktop, the web-app service on mobile and the SoundsGood case study on mobile. The tool excludes performance scoring.
- Visually inspected phone layouts, the 1024px footer, landscape navigation and the new screenshots within the desktop SoundsGood case study. Retained reduced-motion and safe-area support.

Raw layout summary and selected Lighthouse JSON reports are in the ignored `.qa/` directory. Screenshot assets are in `public/projects/soundsgood-desktop.png` and `public/projects/soundsgood-mobile.png`.

These checks provide Chrome-based coverage, not proof of perfection on every physical device. Safari, Firefox and physical iOS/Android devices were not tested. Live hosting was outside this local audit.
