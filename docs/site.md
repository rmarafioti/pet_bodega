# The Pet Bodega: this site

Everything particular to this website. Once the repo is onboarded to client-kit, the shared CMS docs arrive in `docs/cms/`, synced unchanged and never edited here. Where they say "recorded in `docs/site.md`", the value is below.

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

None yet.

## Quirks

- **No dark mode,** by the client's choice. The accessibility menu has no Theme setting, and the site always shows its own look.
- **The accessibility menu is commented out** in `AppWrapper.jsx` until Step 1b. That step brings it back in the navbar, where it stays visible when the full navbar collapses on scroll.
- **Two navbars:** the full navbar shows at the top of the page and hides once the visitor scrolls past 15% of the window, when the small navbar shows. A mobile nav and its hamburger menu are commented out in `Navbar.jsx`.
- **Only the full navbar's links scroll smoothly** to the contact form (`handleClick`). The small navbar's link jumps there.
- **The carousel's arrow keys** work while one of its arrow buttons has focus. On phones the buttons are hidden and the carousel is swiped.
- **The page text is 1.25rem at the default font size** (`AppWrapper`: `1 + 0.25 × fontSizeAdjust`), not the template's 1rem.
- **Planned in issue #4 (phase two):**
  - nav links "contact us" (new `/contact-us`), "meet us" (new `/meet-us`), "book grooming" (scrolls to the home page form) and "social"
  - a revised middle review
  - a grooming form on the home page (owner and dog name, phone, breed, age, weight, last groom date, preferred frequency, additional info)
  - the general contact form moved to `/contact-us`, with a map
