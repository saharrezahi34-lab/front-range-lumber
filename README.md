# Front Range Lumber Company — Website Concept

## Project overview
A responsive, multi-page front-end concept for Front Range Lumber Company, a family-owned Colorado lumberyard and hardware store established in 1965. It brings the Lakewood and Fort Lupton yard information into one navigable experience for contractors and homeowners.

> Concept design prepared by [Our Agency]. Not the official Front Range Lumber Company website.

## Pages
- `index.html` — Home
- `products.html` — Product catalogue, live search and filters
- `deck-estimator.html` — Approximate deck materials estimator
- `delivery.html` — Delivery service area and historical minimum checker
- `locations.html` — Both yards, hours qualification, maps and directions
- `about.html` — Company story and client-confirmation placeholders
- `contractors.html` — Contractor services and trade account form
- `careers.html` — Unified driver and sales staff application form
- `request-a-quote.html` — Four-step quote request and review
- `contact.html` — Both yards and browser-side contact form
- `404.html` — Custom not-found page

## Technologies
HTML5, CSS3, Vanilla JavaScript, centralized JavaScript data files, Google Fonts, Google Maps embeds. No framework, backend, API, payment system or database.

## Visual redesign update
The shared visual system has been substantially reworked: larger condensed display typography, more deliberate spacing, refined sticky navigation, distinct page-level hero color treatments, richer image framing and card hover states, alternating page backgrounds, more polished catalog/form/tool components, refined footer layout, and reduced-motion-aware scroll reveals. Each page receives its own `data-page` visual treatment while retaining the original page content and interactive features.

**Photography note:** image elements and selected page backgrounds now use real stock-photo URLs from Pexels and a third-party lumber-delivery reference. The environment blocked outbound downloads, so optimized local WebP copies could not be packaged. See `assets/images/PHOTO-CREDITS.md` for sources and permissions to reconfirm before launch.

## Project structure
`css/style.css` contains responsive styling; `js/main.js` contains the shared interactions; `data/yards.js`, `data/products.js` and `data/translations.js` hold the central datasets; `assets/images/` and `assets/favicon/` hold local visual assets.

## Run locally
Open `index.html` in a browser. For a local static server, run `python -m http.server 8000` from this directory and visit `http://localhost:8000`.

## Deployment
Deploy this folder as a static site using GitHub Pages, Netlify, Vercel or Cloudflare Pages. Replace `[Live website URL]` canonical placeholders and the sitemap/robots URL placeholder with the real deployed URL after deployment. No live deployment has been performed in this environment.

## Location switcher
The header selector saves `lakewood` or `fortlupton` in `localStorage` under `frlc-yard`. It updates the selected yard phone, mobile call destination and default yard selection in forms. Yard address, phone and hours data are centralized in `data/yards.js`.

## Language switch
The EN / ES switch saves the choice under `frlc-lang` and updates the root document language. Home, Locations and Contact have Spanish text mappings in `data/translations.js`. Other pages show “Spanish version coming soon”. **Needs review by a native speaker before launch.** Some page-level Spanish content is intentionally limited and should be reviewed before public release.

## Deck estimator
The estimator rejects empty, invalid, zero, negative and over-100-foot dimensions. Its single `calculateDeck()` function calculates area, board rows across the deck width with 10% waste, joists along the board-run dimension at the selected spacing, and screws at two per board/joist intersection plus 10% waste. Assumptions and exclusions are documented in the function. These figures are planning estimates only, not construction instructions or a quotation. Send to Quote transfers the estimate into the quote materials field through session storage; Print invokes the browser print dialog.

## Quote form
The quote form has four validated steps plus a review step. It checks required fields, 10-digit US phone numbers, attachment extensions and sizes, maximum three quote files, date not in the past and no Sundays. The form displays a browser-side success state. It does not upload or transmit files or personal data to a server.

## Product search and filters
Product data is centralized in `data/products.js`. Search updates as the user types, category buttons filter the catalogue, and an `aria-live` result count announces the number of matching products.

## Image assets
The HTML image references and selected page backgrounds now point to real photographic stock images. The local SVG files remain in the assets folder but are no longer used by the site pages. Local WebP downloads/optimization remain incomplete because outbound network downloads were blocked. Review `assets/images/PHOTO-CREDITS.md`, obtain any required permissions, and package local optimized copies before launch.

## Old Blogger redirect
The old Blogger website should redirect visitors to the new unified website once the client approves the new domain and redirect plan.

## The 15 existing website problems and fixes
1. **Two websites:** this project combines the customer journey into one unified multi-page concept. The old Blogger site should redirect after approval.
2. **Missing opening hours:** Lakewood historical hours are shown with `[Confirm with client]`; Fort Lupton hours are marked `[Confirm with client]` in page content and footers.
3. **Missing maps and directions:** Google Maps embeds and directions links are included for both yards.
4. **Non-clickable phone numbers:** published phone numbers use `tel:` links.
5. **Placeholder links:** internal navigation and CTAs point to actual pages or working controls; no intentional `href="#"` placeholders are used.
6. **Raw MP4 address:** no raw video address is displayed in the homepage hero.
7. **“NEW Fort Lupton” wording:** both yards are presented equally; Fort Lupton is not called new.
8. **Duplicate hiring sections:** one Careers page and one browser-side application form are provided.
9. **Inconsistent business name:** public page copy consistently uses “Front Range Lumber Company”.
10. **Incorrect image alt text and duplicate titles:** image alt text is descriptive for the intended image subject; image title attributes are not duplicated. Stock-photo references are used; local WebP optimization remains pending.
11. **Duplicate category URLs:** one `products.html` catalogue uses clean category anchors and filters.
12. **Small text errors:** stray menu labels and visible code addresses are absent; body text is at least 16px and small labels are at least 12px. W3C validation has not been run.
13. **Missing company history:** Since 1965 is stated on Home and a full About page explains the supported history.
14. **Fixed-width/mobile issues:** responsive layouts and breakpoints are included; viewport testing remains to be completed.
15. **Internal metadata exposure:** no internal account name is included in page metadata or public copy.

## Remaining [Confirm with client] information
- Lakewood opening hours (historical hours require confirmation).
- Fort Lupton opening hours and opening year.
- Current delivery fee, minimum order and delivery timing.
- Current email address `frlco@msn.com`.
- Family name and historic photographs.
- Staff experience wording.
- Job descriptions, qualifications, compensation and employment conditions.
- Any other unpublished client details.

## Testing checklist
- [x] All 10 requested page files plus custom 404 created.
- [x] Shared header and footer markup included in each page.
- [x] Yard and product data centralized.
- [x] Product live search, category filtering and live result count implemented.
- [x] Deck estimator, validation, send-to-quote transfer and print action implemented.
- [x] Quote steps, attachment checks, date rules and phone check implemented.
- [x] Browser-side trade, careers and contact forms implemented.
- [x] Delivery minimum checker implemented with confirmation warning.
- [x] Mobile menu and Escape key handling implemented.
- [x] Location and language preferences use localStorage.
- [x] Reduced-motion preference included.
- [ ] Real stock photography downloaded, converted to WebP and optimized under 200 KB. (Not completed: outbound downloads were blocked.)
- [ ] W3C validation with zero errors.
- [ ] Browser console and broken-link audit.
- [ ] Manual keyboard and screen-reader audit.
- [ ] Responsive tests at 375px, 768px, 1280px and wider. (Not completed: browser automation was blocked.)
- [ ] Lighthouse Desktop and Mobile runs (no scores claimed).
- [ ] Live deployment and real canonical URLs.
- [ ] Before/after screenshots, Lighthouse screenshots and screen recording. (Missing; exact list and reason in `deliverables/README.md`.)

## URLs
- Live website: `[Live website URL — pending deployment]`
- GitHub repository: `[GitHub repository URL — pending creation]`

## Deliverables evidence
The `deliverables/` directory contains an evidence checklist. The `screenshots/` directory includes the user-provided pre-correction reference; no after-browser screenshot, Lighthouse score, W3C result screenshot or screen recording has been fabricated. The original-site before captures are missing because the source websites could not be opened from this environment; local after-capture attempts were blocked by the browser execution policy.

## Important concept limitations
This is a front-end concept. Forms only show browser-side success messages; they do not send information to Front Range Lumber Company. File uploads are validated locally but are not transmitted. The site now references real stock photographs from public image CDNs. Local WebP downloads/optimization remain pending because outbound downloads were blocked in this environment; review `assets/images/PHOTO-CREDITS.md` before launch. Confirm all client-specific details before launch.
# front-range-lumber
