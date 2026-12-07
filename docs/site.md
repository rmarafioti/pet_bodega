# The Pet Bodega: this site

Everything particular to this website. The shared CMS docs are in `docs/cms/`, synced unchanged from client-kit and never edited here. Where they say "recorded in `docs/site.md`", the value is below.

## Site Details

| Detail              | Value                                                                                                                                                        |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Website name        | The Pet Bodega                                                                                                                                               |
| Production URL      | `https://www.thepetbodegamp.com`: the exact URL to store in the CMS, no redirect                                                                             |
| Vercel project      | `pet-bodega` (`pet-bodega.vercel.app`), in 3DWD's Vercel Pro team                                                                                            |
| CMS media folder    | None yet: the site has no CMS website. Rich creates it once the client confirms the site owner's email.                                                      |
| Static image folder | `pet_bodega`, in 3DWD's Cloudinary account (`_data/photos.js`)                                                                                               |
| Pages               | `/`: home page (hero carousel, the "best sh\*t" headline and four info cards, dog photo gallery, reviews, contact form)                                      |
| Newsletter          | None                                                                                                                                                         |
| Contact form        | Full name, email and message, no photos. Sent with EmailJS from the browser (CLAUDE.md → The EmailJS exception) until issue #4 moves it to the CMS (Resend). |

`next/image` loads only from the `pet_bodega` folder, set in `next.config.mjs`. The CMS folders (`3dwd/<media_folder>/` and `3dwd-dev/<media_folder>/`) are added once the site has a CMS website.

## Abilities this site uses

None yet. The contact form moves to `docs/cms/contact.md` in issue #4.

## Quirks

- **No dark mode,** by the client's choice. The accessibility menu has no Theme setting, and the site always shows its own look.
- **The accessibility menu sits in `<nav>`, outside both navbars.** `AppWrapper` holds the settings and passes the menu to `Navbar`, which renders it once inside `<nav>`, so the scroll classes never hide it and it stays open when the full navbar collapses. Its slot (`.controls_slot` in `navbar.module.css`) is pinned to the nav's bottom-right, which puts the button at the right end of the link bar (the bottom row of either navbar); the panel opens below the bar, full width on phones. The button and panel are styled like the rest of this site: angular, black with a thin white border, the info cards' title font (Roc Grotesk medium), red on hover, and a rounded toggle that turns red when on. It closes on Close, a press outside it or Escape.
- **Remove Font Style changes the page content only.** `.accessible-font` (in `globals.css`) goes on the page's `<article>`; the navbar and footer sit outside it and keep the brand fonts, as in the scaffold. The rule redefines `--main-font`, `--copy-light` and `--copy-bold`, since the CSS modules set their fonts through them.
- **Two navbars:** the full navbar shows at the top of the page and hides once the visitor scrolls past 15% of the window, when the small navbar shows.
- **Phones (≤667px) get a one-row navbar and a hamburger menu.** The bar is a single 68px row: the name on the left (sized `min(28px, 6.5vw)` so it fits down to 320px), the accessibility button and the hamburger on the right, and the red rule below. The two dogs are hidden on phones for now, and the link bar is hidden. Call us, Send us a message and Social are in the menu, with the right-hand dog spanning its height on the right. While it's open, the bar's red rule moves to the bottom of the menu. It opens below the bar and closes on a link, a press outside it or Escape (`useDismiss`). The page's top padding on phones is the bar's height. A contact button is planned for the bar in the next PR. Opening either popup closes the other, so only one is ever open.
- **Only the full navbar's links scroll smoothly** to the contact form (`handleClick`). The small navbar's link jumps there.
- **The carousel slides and loops.** Its photos sit in one strip, with a copy of the last photo before the first and a copy of the first after the last. Past either end, the strip slides onto the copy, then jumps to the real photo with the slide turned off. Only the first photo is preloaded; the rest load eagerly, so each is ready before it slides in.
- **The carousel's arrow keys** work while one of its arrow buttons has focus. On phones the buttons are hidden and the carousel is swiped.
- **The page text is 1.25rem at the default font size** (`AppWrapper`: `1 + 0.25 × fontSizeAdjust`), not the template's 1rem. The four steps are 1.25, 1.375, 1.5 and 1.625rem. The page copy (the info cards' text, the reviews, the gallery's name and breed, and the contact form's labels, fields and Send) is sized in `em` so it scales with the setting, equal to its old pixel size at the default; the headers and the info cards' titles keep fixed sizes.
- **Planned in issue #4 (phase two):**
  - nav links "contact us" (new `/contact-us`), "meet us" (new `/meet-us`), "book grooming" (scrolls to the home page form) and "social"
  - a revised middle review
  - a grooming form on the home page (owner and dog name, phone, breed, age, weight, last groom date, preferred frequency, additional info)
  - the general contact form moved to `/contact-us`, with a map
