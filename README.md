# The Pet Bodega

The website of The Pet Bodega, a family-owned pet shop in Mount Prospect, IL: https://www.thepetbodegamp.com. A static Next.js site, built by 3D Web Dev from its client website template (`rmarafioti/frontend_scaffold`).

## Local setup

Requires Node 24.

```sh
npm install
cp .env.example .env.local   # then fill in the CMS URL and API key
npm run dev                  # http://localhost:3000
```

The site builds and renders with an empty `.env.local`; only the contact and grooming forms need `HEADLESS_CMS_API_URL` and `HEADLESS_CMS_API_KEY` to send (http://localhost:4000 with the CMS backend running locally).

## Scripts

| Script                            | What it does                      |
| --------------------------------- | --------------------------------- |
| `npm run dev`                     | Development server                |
| `npm run build` / `npm start`     | Production build, and serve it    |
| `npm test` / `npm run test:watch` | Unit tests (Vitest)               |
| `npm run lint`                    | ESLint                            |
| `npm run format`                  | Prettier, run before every commit |

CI (`.github/workflows/ci.yml`) runs lint, the Prettier check, the tests and the build on every pull request and on `main`.

## Docs

- `CLAUDE.md`: architecture, conventions, testing and the review checklist.
- `docs/site.md`: this site's details, its quirks, and what is planned.
