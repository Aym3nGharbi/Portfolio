# AG — Security Engineering Lab

Aymen Gharbi’s personal cybersecurity engineering portfolio covers security operations, identity and access management, cloud infrastructure, applied research and software engineering. The site uses an original Carbon & Copper identity, with a copper signal-flow circuit built in SVG.

[Live website](https://aym3ngharbi.github.io/Portfolio/)

![Portfolio homepage with Aymen Gharbi’s introduction and the Carbon & Copper circuit](docs/images/portfolio-home.webp)

## Experience and case studies

The experience pages cover identity security at Consultim-IT and full-stack engineering at CASE Tunisia. Ten main case studies document the decisions, results and limitations behind that work and eight selected projects. A supplemental 4G/5G monitoring project rounds out the catalogue.

The [Hadoop & Kerberos Security Lab](https://aym3ngharbi.github.io/Portfolio/projects/hadoop-kerberos-security/) follows an isolated WebHDFS security assessment, Kerberos hardening and a later autonomous Podman deployment. The case study includes original architecture diagrams, two cropped terminal captures and the documented before and after results.

The main interactions include:

- A project catalogue with text, domain and technology filters.
- Nine technical capability domains linked to case studies and credentials.
- An evidence viewer with keyboard controls, source links and clearly labelled illustrations.
- The AlertGraph V1/V2 dashboard, Azure defense layers, Wazuh incident timeline and IDS-AI model comparison.
- Explorers for CAEEA, Parcel Content and AES, plus a pausable signal circuit that respects reduced-motion preferences.
- Four issuer-verified qualifications and an accessible HTML CV with a tagged, downloadable A4 PDF.

## Technical architecture

The site uses Astro and TypeScript, renders to static HTML, and adds browser scripts where interactions need them. It uses CSS and SVG for its visual system and serves Space Grotesk and IBM Plex Mono locally. The project mounts under `/Portfolio/` in development, production and CI.

```text
src/components/     Diagrams, case studies and browser interactions
src/data/           Typed work, profile and evidence data
src/layouts/        Navigation, page shell and metadata
src/pages/          Static routes, CV, robots.txt and 404
src/styles/         Carbon & Copper tokens and responsive styles
public/             Fonts, credential badges, illustrations and the public CV
tests/              Playwright, axe and visual checks
scripts/            CV generation and Lighthouse
.github/workflows/  Pages build, verification and deployment
```

## Local development and testing

Use Node.js 22.23.4 or newer and npm 10 or newer. CI uses Node.js 22.23.5.

```sh
npm ci
npm run dev
```

Open [the local portfolio](http://localhost:4321/Portfolio/).

| Command | Purpose |
| --- | --- |
| `npm run check` | Check Astro and TypeScript |
| `npm run build` | Generate the production site in `dist/` |
| `npm run preview` | Serve the production build |
| `npx playwright install chromium` | Install Chromium for browser tests |
| `npm test` | Test the production build with Playwright and axe |
| `npm run screenshots` | Capture the site at 1440, 1024 and 390 px |
| `npm run audit:site` | Measure the local production preview with Lighthouse |

Build before running Playwright or Lighthouse. Playwright starts the production preview if port 4321 is available. Lighthouse needs an active preview. Test reports go in `playwright-report/`. Screenshots and Lighthouse reports go in `artifacts/`.

A local production run on December 11, 2026 used Lighthouse 13.8.0, Chromium 160 and mobile emulation. Performance scored 98 on Home, 99 on Projects, and 100 on AlertGraph and CAEEA. All four routes scored 100 for accessibility, best practices and SEO.

To update the CV PDF, build and start a preview, run `node scripts/resume-pdf.mjs`, and rebuild. Check reading order, links and page count against the HTML CV at `/Portfolio/about/resume/`.

## Deployment and rollback

[Portfolio Pages](.github/workflows/pages.yml) installs from the npm lockfile, checks types, builds and runs Playwright and axe on pull requests to `main`. A manual run from `main` uploads the verified static artifact and deploys it to the existing Pages address. The build job has read-only repository access, and the deploy job receives Pages and OpenID Connect permissions. [Astro Pages guide](https://docs.astro.build/en/guides/deploy/github/) · [GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

For a release, verify the pull request, select **GitHub Actions** in **Settings → Pages** after merging, then run **Portfolio Pages** manually from `main`. Verify the canonical URL, project base, CV, 404 and browser behavior on the published site.

If the first rollout must be reverted, revert the release commit on `main` and restore the previous branch-based publishing source (`main`, repository root) after confirming it in settings. For a later Actions-based release, revert the faulty commit and rerun the verified workflow from `main`. Check the public URL after either rollback.

## Security, privacy and reuse

The static build serves first-party assets with a meta Content Security Policy. Contact uses a standard email link and public profile links. The build contains the public CV, original technical illustrations and selected evidence excerpts with attribution. Project evidence links point to their source repositories. Private reports and working material stay outside the public repository and build.

Project source, portfolio content and original visuals are provided for viewing. Contact the owner for permission to reuse or redistribute them. Third-party fonts and credential marks are subject to their respective terms.
