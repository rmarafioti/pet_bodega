# CLAUDE.md — The Pet Bodega

@docs/cms/client-website.md
@docs/site.md

**Never commit without Rich's approval.** Every `git commit` (and so every push and PR) waits until Rich has reviewed the change and explicitly said to commit. Approving a plan is not approval to commit. Build and verify, then stop and ask.

## Project Overview

The Pet Bodega's website (`https://www.thepetbodegamp.com`): a family-owned pet shop in Mount Prospect, IL. The site is one static home page with a hero carousel, the shop's four services, a dog photo gallery, reviews and a contact form. The shop's owners don't manage any content in the 3D Web Dev Headless CMS yet. Everything on the site (pages, layout, styling, copy and the image list) lives in this repo.

The site is built from `rmarafioti/frontend_scaffold`, the template every 3D Web Dev client website starts from, but it predates the template's current form. It was brought up to the template's standards in the `chore/scaffold-standards` branch. It is onboarded to `rmarafioti/client-kit` (backend `docs/deploy.md` → Onboarding a client website, path B): `docs/cms/` is synced from it and imported above, and CI checks the folder matches client-kit. The site uses no CMS abilities yet; the contact form moves to the CMS in issue #4 (The CMS Integration below).

This site has no login, no database, no user accounts and no stored user data.

Production: Vercel, in 3DWD's Vercel Pro team, at `https://www.thepetbodegamp.com`.

## Site Details

This site's details (URL, Vercel project, image folder, pages, the contact form), the abilities it uses and its quirks are in `docs/site.md`.

## Tech Stack Summary

- Framework: Next.js (current stable, App Router) / JavaScript
- Rendering: static. Server Components by default; small client islands for interaction.
- Contact form: EmailJS, sent from the browser (the standing exception below), until issue #4 moves it to the CMS
- Images: `next/image`, from this site's own `pet_bodega` folder in 3DWD's Cloudinary account
- Fonts: DINosaur Bold and Roc Grotesk (local, `src/app/_fonts/`), Outfit (Google)
- Icons: `react-icons`
- Testing: Vitest
- Hosting: Vercel, in 3DWD's Vercel Pro team
- CMS: none yet; `docs/cms/` is synced from client-kit for when the site uses it

## Project Architecture

```
root
├── src/
│   ├── test/
│   │   └── setup.js              *clears the NEXT_PUBLIC_EMAILJS_* vars before each test
│   └── app/
│       ├── _components/          *all one-time and reusable components
│       │   ├── AppWrapper.jsx    *Client Component: the accessibility settings and menu (handed to Navbar), DogIcons, the page content with the settings applied, Footer
│       │   ├── accessibility/    *AccessMenu.jsx and Toggle.jsx (real buttons; Navbar renders the menu inside <nav>)
│       │   ├── forms/            *ContactForm.jsx (EmailJS) and its test
│       │   ├── DogIcons.jsx      *the two decorative dogs at the page edges
│       │   ├── FadeInSection.jsx *a section that fades in when scrolled into view
│       │   ├── GalleryModal.jsx  *the dog gallery's enlarged photo, name and breed, in a <dialog>
│       │   ├── HeroCarousel.jsx  *the home page's hero carousel: buttons, swipe, arrow keys, dots; the photos slide and loop
│       │   ├── PhotoGallery.jsx  *the framed dog thumbnails (buttons) and their modal
│       │   └── ResponsiveImage.jsx *one image, a desktop and a mobile source
│       ├── _data/
│       │   ├── photos.js         *the site's own images and the info cards' copy
│       │   └── site.js           *the site's name, description and production URL (layout metadata)
│       ├── _fonts/               *the local font files
│       ├── _hooks/               *client-only UI hooks: usePhotoGallery, useVisibility, useDismiss (closes a popup on an outside press or Escape)
│       ├── _layout/              *Navbar.jsx (full and small navbars, the accessibility menu, the phone hamburger menu) and Footer.jsx
│       ├── _lib/
│       │   ├── isEmail.js        *the email check
│       │   └── validateContactMessage.js *the contact form's field checks
│       ├── _styling/             *all module.css files (form_modal.module.css is unused, kept for issue #4's success modal)
│       ├── globals.css           *global styling: the reset, colors, the font variables
│       ├── layout.js             *root layout (local fonts, AppWrapper, site-wide metadata)
│       └── page.js               *home page
├── public/                       *the favicon
├── docs/
│   ├── cms/                      *the shared CMS docs, synced unchanged from client-kit, never edited here
│   └── site.md                   *this site's details, the abilities it uses, its quirks
├── .github/
│   └── workflows/
│       └── ci.yml                *copied unchanged from client-kit's templates/ci.yml: the cms drift-check job plus the check job (lint, Prettier check, test, build)
├── .env.example                  *the NEXT_PUBLIC_EMAILJS_* names, empty values
├── .gitignore                    *create-next-app's, plus !.env.example so the example is committed
├── .prettierignore               *docs/cms/, so npm run format never reformats the synced docs
├── .prettierrc
├── eslint.config.mjs             *ESLint (Next.js config), run with npm run lint
├── jsconfig.json                 *the `@/*` → `src/*` import alias
├── next.config.mjs               *images.remotePatterns: only the pet_bodega Cloudinary folder
├── vitest.config.mjs             *node environment, @ → src alias, setup file, mocks and stubs reset per test
├── AGENTS.md                     *Next.js agent notes, written and re-added by `next dev`
├── CLAUDE.md                     *project context, loaded automatically every session
└── README.md                     *human-facing overview and local setup
```

*Folders prefixed with an underscore are excluded from routing. Every tested file has its `*.test.js` next to it.

## The CMS Integration

`docs/cms/` is the source of truth for everything between this site and the CMS. Follow it exactly. `client-website.md` is the base (env vars, the API, `cmsFetch()`, images, the revalidate route, the Next.js version check, testing) and is imported above. Each ability has its own doc beside it (`posts.md`, `galleries.md`, `staff-profiles.md`, `contact.md`), read when the work touches that ability. `docs/site.md` says which abilities this site uses: none yet. So the site has no `cmsFetch()`, no `/api/revalidate` route and no `HEADLESS_CMS_*` vars yet. They are built from `docs/cms/` once the site has a CMS website, starting with the contact form (`contact.md`) in issue #4.

- **`docs/cms/` is synced from the client-kit repo and never edited here, not even a typo.** Every client website gets the same copy. Its facts come from the CMS backend's docs, and the backend's Documentation Sync keeps client-kit in step. If something in it looks wrong or out of date, tell Rich, and the backend session fixes it in client-kit.
- **Sync pull requests:** client-kit's Sync workflow opens a PR from `3dwd-sync[bot]` (branch `3dwd-sync/…`) whenever `docs/cms/` changes. Those PRs auto-merge once CI passes, once Rich turns that on in client-kit. Every other PR waits for Rich.
- **CI** (`.github/workflows/ci.yml`, copied unchanged from client-kit's `templates/ci.yml`; a change to it is made there) fails if `docs/cms/` differs from client-kit's main, or if a sync PR changes anything outside `docs/cms/`. While a sync PR is open, the drift check fails on other PRs until the sync merges.
- **A docs-only merge doesn't redeploy,** once the Vercel project's Ignored Build Step skips the build when only `docs/` changed.
- Before writing or changing any caching code, check the installed Next.js version as `docs/cms/client-website.md` → "Check the installed Next.js version" says. Read `AGENTS.md` (written by `next dev`) and the docs bundled in `node_modules/next/dist/docs/`, not memory.

## Standard on every site

These are part of every 3D Web Dev client website. They are restyled per site but never removed without Rich saying so.

- **The accessibility menu** (`_components/accessibility/`): Remove Font Style (a plain system font) and Font Size (four steps), with Reset. This site has no Theme setting: the client chose no dark mode. `AppWrapper` holds the settings and builds the menu; `Navbar` renders it once inside `<nav>`, outside both navbars: a square button at the right end of the link bar, whose panel opens below the bar, so it stays visible when the full navbar collapses on scroll. The button and panel are styled like the rest of this site: angular, black with a thin white border, the info cards' title font (Roc Grotesk medium), red on hover, and a rounded toggle that turns red when on.
- **The contact form** (`_components/forms/ContactForm.jsx`): full name, email and message, checked in the browser, then a dialog that says the message was sent or failed.
- **The footer credit:** every client footer reads "Site by 3D Web Dev", linking to `https://3dwebdev.com`.

## The EmailJS exception

The template sends the contact form through the CMS from a server action. This site still sends it with EmailJS from the browser, using the public `NEXT_PUBLIC_EMAILJS_*` ids. That is the one standing exception to "never send the contact form from the browser". The form's field names (`full_name`, `email`, `message`) are the EmailJS template's variables, so they don't change while it is on EmailJS.

In issue #4 (phase two), the form moves to the 3DWD CMS, which sends through Resend. The new grooming form is built at the same time. Until then, don't change how the form sends.

## Anti-Patterns to Avoid

**Never expose a secret:**
The EmailJS ids are public by design. Any future secret (`HEADLESS_CMS_API_KEY`, `HEADLESS_CMS_WEBHOOK_SECRET`) is server-only: never `NEXT_PUBLIC_`, never read in a Client Component, never committed or logged.

**A page must never quietly become dynamic:**
Fast static pages and SEO are why this site is static. Don't use `cookies()`, `headers()`, `searchParams`, `cache: "no-store"` or `dynamic = "force-dynamic"` on any page. After any change, confirm in the `next build` output that every page is still ○.

**Never make a page a Client Component:**
Pages and layouts stay Server Components, so they can export `metadata`. `"use client"` goes only on a small interactive island (the carousel, the gallery, the fade-in, the form, the navbar).

**Never make aesthetic styling decisions:**
No CSS frameworks, no component libraries, no color, font or spacing choices. Styling is owned entirely by Rich. The agent's only layout job is basic structural formatting (flexbox only) to keep content readable. When a fix needs a button where there was an image or a div, cancel the global `button` rule so the look doesn't change (as `.thumbnail_button` does in `photo_gallery.module.css`).

**Never delete what is only off for now:**
Code, data entries and styles that are unused for the moment are commented out, not deleted, so they can be restored later. Examples are the extra nav links and their bone separators in `Navbar.jsx`. Delete something only when Rich asks.

## Patterns and Preferences

**Server Components by default:**
Add `"use client"` only to a small interactive island. No Context or state library unless more than one component actually needs the value.

**Every image goes through `next/image`:**
The site's own images live in the `pet_bodega` folder of 3DWD's Cloudinary account and are listed in `_data/photos.js`, with real `width`, `height` and alt. Decorative images (header bars, bones, the dogs at the page edges and in the headline) have `alt=""`.

**The site's own data:**
Data the site uses (its images, the info cards' copy) lives in `_data/`.

**Every page has metadata:**
The root layout sets the site-wide title and description from `_data/site.js`; a new page exports its own title and description.

**`_hooks/` is for client-only UI:**
Hooks there handle browser interaction (a gallery, scroll visibility).

**Saving notes:**
When Rich asks to save or remember something, write it into the most fitting project md file (`CLAUDE.md`, `docs/site.md` or `README.md`), not only into private memory, so it survives a context clear. In plan mode, where only the plan file can be edited, put the doc edit in the plan.

**In-line comments:**
Keep all code readable and explicit. Comments explain the logic in more abstract code, and every comment must be validated and true. Each file has a header comment explaining its purpose.

## Code Style

Formatting is Prettier with default settings (`.prettierrc`), run before every commit (`npm run format`), plus `npm run lint` clean.

- **File naming:** components in PascalCase.jsx (`ContactForm.jsx`), hooks in camelCase.js prefixed with use (`usePhotoGallery.js`), CSS modules in snake_case (`contact_form.module.css`), everything else camelCase.js (`isEmail.js`).
- **File shape, top to bottom:** header comment → `"use client"` if needed → imports (React, then Next, then third-party, then local, then styles) → module constants (`UPPER_SNAKE`) → helpers → the main export. Inside a component: hooks and state → derived values → handlers → JSX.
- **Exports:** components and pages use `export default function Name`. Hooks and lib functions are named exports (`export function usePhotoGallery`).
- **Functions:** function declarations for components, hooks and helpers. Arrows only inline (callbacks, `.map`).
- **Naming:** booleans read as questions (`isOpen`, `isLoading`).
- **Control flow:** early returns over nested if/else. No nested ternaries in JSX.
- **Imports:** the `@/` alias (`@/app/_data/photos`), not long relative paths.

## Code Review

A review is read-only. It produces findings; it never edits code. Fixes are their own task: plan in plan mode, Rich approves, build, verify, PR.

### Checklist

1. **Style is consistent** with Code Style above. If two files do the same thing two ways and neither is documented, raise it as a decision.
2. **No dead code:** unused imports, components, hooks, files or env vars. What is commented out on purpose (Anti-Patterns → Never delete what is only off for now) is not dead code.
3. **Explicit, then DRY:** extract on the third copy, or the second when the copies could drift.
4. **Comments are necessary and true**, and every file keeps an accurate header comment.
5. **Docs match code:** the architecture tree, `docs/site.md`, Progress, `README.md` and `.env.example` describe what is in the repo.
6. **The Anti-Patterns still hold:** no exposed secret, static pages, Server Component pages, no aesthetic styling.
7. **Every state renders:** the carousel (buttons, swipe, keys), the gallery (open and close by mouse and keyboard), the accessibility menu (open, each setting, Reset and close, by mouse and keyboard, at the top and scrolled), and the contact form (a field missing, a bad email, a send failure and a success).
8. **Tooling is clean:** `npm test`, `npm run lint`, `npm run format` (no diff) and `npm run build` pass, with every page static, and the PR's CI is green.

### Output

Findings as a list, most important first. Each has: file and line, checklist item, what's wrong, proposed fix, and type: **bug**, **cleanup** or **doc**. Anything that needs Rich's style or spec call is marked **decision**, with no fix proposed until he decides.

## Unit Tests

Vitest, node environment. `npm test` runs the suite once; `npm run test:watch` while working. A failing test blocks a commit the same as a failing build.

### What is tested

The boundaries, where a mistake breaks the site silently:

- **`isEmail` and `validateContactMessage`:** blank and whitespace-only fields, a bad email, a complete message.
- **The contact form** (jsdom, `@emailjs/browser` mocked): an empty submit shows the field errors and sends nothing; a valid message is sent once with the EmailJS ids and the dialog says it was sent; a failed send shows the error message.
- **A bug that was fixed:** write the failing test first, then fix the code, so it can't come back.

Don't write a test for: static markup, styling, metadata, a constant, or Next.js behaviour itself. Rendering is checked by hand.

### The pattern every test follows

- **Location and naming:** the test sits next to the file it tests. Shared support lives in `src/test/`. One describe per unit; each it reads as a behaviour sentence.
- **Arrange → Act → Assert,** separated by a blank line. One behaviour per test.
- **Test behaviour, not implementation:** assert on what was sent and what the visitor sees, never on internals.
- **Mock only the edges:** EmailJS (`vi.mock("@emailjs/browser")`), env vars with `vi.stubEnv` (never real values), and browser APIs jsdom lacks (`showModal`). Nothing else in our own code is mocked.
- **Independent:** mocks and stubbed env vars reset after each test (`vitest.config.mjs`). Tests pass in any order and alone.
- **No snapshots.**

### Manual testing

Rendering is tested by hand: the site in the browser at desktop and phone widths, under `npm run dev` and `next start` after a build. The contact form is checked with a real message on every change to it.

## Workflow Checklist

- Branch from an up-to-date main
- Check `docs/site.md` and `docs/cms/`
- Create a plan in plan mode (EnterPlanMode / ExitPlanMode), never as a chat message
- On approval, build
- Checks after building:
  - Self-review the diff against Code Review → Checklist
  - `npm test` green; new or changed boundary code has tests
  - `npm run lint`, `npm run format` and `npm run build` are clean, and every page builds as static
  - No secret is `NEXT_PUBLIC_`, committed, logged or read in a Client Component
  - No aesthetic styling added
  - Verified in the browser (`npm run dev`, then `next start` after a build)
- Stop and ask Rich to review. Never commit until he explicitly says to commit: approving the plan is not approval to commit, and neither is a green check
- Once Rich says to commit: commit, push and open a PR; the PR's CI must be green, then Rich merges it on GitHub

When Rich says to commit, first update Progress below to describe the state after the PR merges, on the same branch. After a merge Rich runs `/clear`, so the next task starts from this file and `docs/` alone. Anything worth keeping must be written here first.

## Progress

- **Scaffold standards (`chore/scaffold-standards`):**
  - Tooling: Prettier, ESLint 10, Vitest and CI (the check job). Next 16.4.6, React 19.3.1, `npm audit` clean.
  - The template's structure and names. The home page is a Server Component.
  - Bug fixes: the fonts' `[object Object]` body class, both lint errors, the small navbar's repeated Social link, gallery thumbnails usable by keyboard, real alt text, the "Bodgea" typo, and the dev-mode LCP warning (the full navbar's header bars, the largest paint on wide screens, load eagerly).
  - The placeholder pages `/AboutUs`, `/OurTeam` and `/featureThree` are removed.
  - Pure cleanup: the site looks and behaves as before. This was checked with a pixel diff of every key state at 1440 px and 390 px, and a behavior comparison against `main`.
- **Step 1b (`feat/access-menu-footer-credit`, issue #6):**
  - The accessibility menu is back, in the navbar (`docs/site.md` → Quirks), restyled to the site: angular, black, Roc Grotesk medium, red accents. Remove Font Style works (`.accessible-font` redefines the font variables). The page copy is sized in `em`, so Font Size scales it; headers stay fixed.
  - The footer reads "Site by 3D Web Dev".
  - The hero carousel slides and loops (copies of the first and last photo at the ends).
  - Phones: a one-row navbar (the name, the accessibility button and a hamburger menu; the dogs hidden for now; the right-hand dog in the open menu). Both popups close on an outside press or Escape (`useDismiss`). New hovers apply only with a mouse.
  - "Send us a message" lands with the form's header in full under the navbar (`scroll-margin-top`: 132px desktop, 68px phones). Baby's and Tinkerbelle's gallery sizes in `_data/photos.js` were wrong and shifted the page as they loaded; fixed.
  - The old commented-out mobile nav, `mobile_nav.module.css` and the unused carousel `.track`/`.slide` rules are deleted.
- **Client-kit onboarding (backend `docs/deploy.md` → Onboarding, path B), in progress:**
  - Steps 1 to 3 done: the `3dwd-sync` App is installed, the repo is in client-kit's `clients.json` (`autoMerge: false`), and the sync PR (#8) merged `docs/cms/` into `main`.
  - Step 4 done (`chore/client-kit`): `ci.yml` is client-kit's `templates/ci.yml` (the `cms` and `check` jobs), `CLAUDE.md` imports `@docs/cms/client-website.md` and has The CMS Integration section, and `docs/site.md` says the site uses no abilities yet. `next.config` is unchanged (no `media_folder` yet) and `.prettierignore` already listed `docs/cms/`.
  - Step 5, early part: a `main` ruleset (id 28898373) requires the `check` status check. Now that step 4's PR has run client-kit's CI, Rich edits it to also require `cms`.
  - **Next:** the rest of step 5 and step 6, quoted word for word from `docs/deploy.md` for Rich: tick Allow auto-merge and Automatically delete head branches, add `cms` to the ruleset, set the Vercel Ignored Build Step, then a backend session sets `autoMerge` to `true` in client-kit. Onboarding is done when the next client-kit change to `docs/cms/` opens a sync PR here that merges itself on green CI.
- **Next:**
  - A contact button on the left of the phone navbar (Rich's "north star" contact button).
  - Then issue #4 (phase two): new pages `/contact-us` and `/meet-us`, the grooming form, the revised nav links and review, and the contact form moved to the CMS and Resend.
- **CMS:** Rich creates the website in the CMS (API key, webhook secret, `media_folder`) once the client confirms which email the site owner account uses.

## Plan Authoring

When in plan mode, write the plan to be legible cold, understandable by someone who never saw the conversation that produced it. State what's being built, which files will be touched, and why this approach was chosen. Spell out what "same pattern as before" or "as discussed" means instead of writing it.

## Delegating to Subagents

Use subagents for research, exploration and investigation for a plan, and for completing smaller tasks.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
