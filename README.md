# Front Range Lumber Company — Website Redesign Concept

## 1. Project Overview

A responsive, multi-page front-end website concept for Front Range Lumber Company, a family-owned Colorado lumberyard and hardware store established in 1965.

The project brings information about the Lakewood and Fort Lupton yards into one unified website experience for contractors and homeowners.

> Independent website redesign concept. This is not the official Front Range Lumber Company website.

## 2. Website Pages

- `index.html` — Home page
- `products.html` — Product catalogue with live search and category filters
- `deck-estimator.html` — Deck materials estimator
- `delivery.html` — Delivery service area and minimum-order checker
- `locations.html` — Both yards, business information, maps and directions
- `about.html` — Company story and historical information
- `contractors.html` — Contractor services and trade account form
- `careers.html` — Driver and sales staff application form
- `request-a-quote.html` — Multi-step quote request and review form
- `contact.html` — Yard information and browser-side contact form
- `404.html` — Custom not-found page

## 3. Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- Google Fonts
- Google Maps embeds
- Local JavaScript data files
- Git and GitHub
- GitHub Pages

No front-end framework, backend, database, payment system or server-side form processing is used.

## 4. Visual Design and Redesign

The website uses a consistent visual design system with:

- Large condensed display typography
- Carefully structured spacing and layouts
- Sticky navigation
- Distinct page-level hero sections
- Improved image framing
- Interactive card hover effects
- Alternating section backgrounds
- Refined forms and product components
- Responsive layouts and breakpoints
- Reduced-motion-aware scroll animations
- Consistent navigation and footer styling

Each page uses its own `data-page` visual treatment while maintaining the shared website design.

## 5. Project Structure

```text
front-range-lumber/
│
├── index.html
├── products.html
├── deck-estimator.html
├── delivery.html
├── locations.html
├── about.html
├── contractors.html
├── careers.html
├── request-a-quote.html
├── contact.html
├── 404.html
│
├── css/
│   └── style.css
│
├── js/
│   └── main.js
│
├── data/
│   ├── yards.js
│   ├── products.js
│   └── translations.js
│
├── assets/
│   ├── images/
│   └── favicon/
│
├── screenshots/
│   └── desktop/
│
└── README.md
```

This is a simplified overview of the project structure.

## 6. How to Run the Project Locally

The project is a static website and does not require a framework or package installation.

**Option 1:**

Open `index.html` directly in a web browser.

**Option 2:**

Run a local Python server from the project directory:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## 7. Deployment

The website is deployed using GitHub Pages.

**Live Website:**

https://saharrezahi34-lab.github.io/front-range-lumber/

**GitHub Repository:**

https://github.com/saharrezahi34-lab/front-range-lumber

The project is hosted as a static website through GitHub Pages.

## 8. Main Website Features

### Location Switcher

The header location selector stores the selected yard (`lakewood` or `fortlupton`) in localStorage using the `frlc-yard` key.

It updates the selected yard phone number, mobile call destination and default yard selection in forms.

Yard information is centralized in `data/yards.js`.

### Language Switch

The EN / ES language switch stores the selected language using the `frlc-lang` key.

Home, Locations and Contact include Spanish text mappings in `data/translations.js`. Other pages display a Spanish-version-coming-soon message.

Spanish translations require review by a native speaker before public launch.

### Deck Estimator

The estimator validates dimensions and rejects empty, invalid, zero, negative and over-100-foot values.

The `calculateDeck()` function calculates:

- Deck area
- Board rows with 10% waste
- Joist quantities based on selected spacing
- Estimated screw quantities with additional waste

The Send to Quote feature transfers the estimate into the quote materials field through session storage.

The Print feature opens the browser print dialog.

These calculations are planning estimates only and are not construction instructions or official quotations.

### Quote Form

The quote form includes four validated steps and a review step.

It checks:

- Required fields
- 10-digit US phone numbers
- Attachment extensions and file sizes
- A maximum of three quote attachments
- Dates that are not in the past
- Sunday date restrictions

The form displays a browser-side success message. It does not send or store personal information on a backend server.

### Product Search and Filters

Product information is centralized in `data/products.js`.

The catalogue supports:

- Live search
- Category filtering
- Dynamic result counts
- Accessible result announcements using `aria-live`

## 9. Image Assets and Photography

The website uses photographic image references from Pexels and a third-party lumber-delivery image reference.

The project also contains local SVG assets.

Local WebP downloads and image optimization remain incomplete. The image sources and relevant credits are documented in:

`assets/images/PHOTO-CREDITS.md`

Before an official commercial launch, image permissions should be reconfirmed and optimized local image assets should be prepared.

## 10. The 15 Existing Website Problems and Their Solutions

1. **Two separate websites:** The redesign combines the customer journey into one unified multi-page website concept. The old Blogger website should redirect only after the client approves the new domain and redirect plan.

2. **Missing opening hours:** Both yards have dedicated location information. Unconfirmed opening hours must not be presented as verified business information until confirmed by the client.

3. **Missing maps and directions:** Google Maps embeds and directions links are provided for both yards.

4. **Non-clickable phone numbers:** Published phone numbers use clickable `tel:` links.

5. **Placeholder navigation links:** Internal navigation and calls to action point to website pages or interactive controls instead of intentional empty `href="#"` links.

6. **Raw MP4 address:** The homepage hero does not display a raw video-file address.

7. **“NEW Fort Lupton” wording:** Both yards are presented equally without describing Fort Lupton as new.

8. **Duplicate hiring sections:** Hiring information is consolidated into one Careers page with one browser-side application form.

9. **Inconsistent business name:** Public website copy consistently uses the name Front Range Lumber Company.

10. **Incorrect image alt text and duplicate titles:** Image alt text describes the intended image subject, and duplicate image title attributes have been addressed. Local WebP optimization remains pending.

11. **Duplicate category URLs:** Product categories are handled through one `products.html` catalogue with category anchors and filters.

12. **Small text and content errors:** Menu-label issues and visible code addresses have been addressed. Body text is designed to be at least 16px and small labels at least 12px. W3C validation remains to be completed.

13. **Missing company history:** The year 1965 is included on the Home page, and the About page presents the available company history.

14. **Fixed-width and mobile layout issues:** Responsive styling and breakpoints have been improved to support mobile, tablet and desktop layouts. Final manual viewport testing remains necessary.

15. **Internal metadata exposure:** Internal account names are not intended to appear in public page metadata or website copy.

## 11. Remaining Client Confirmation Items

The following information must be verified with the business before an official launch:

- Lakewood opening hours
- Fort Lupton opening hours and opening year
- Current delivery fees and minimum order
- Delivery timing and service details
- Current business email address (`frlco@msn.com`)
- Family name and historical photographs
- Staff experience wording
- Job descriptions and qualifications
- Compensation and employment conditions
- Other unpublished business information

Unconfirmed business details should not be presented as verified facts.

## 12. Testing Checklist

### Website and Functionality

- [x] Requested website pages created.
- [x] Shared navigation and footer implemented.
- [x] Yard and product data centralized.
- [x] Product live search and category filtering implemented.
- [x] Deck estimator and input validation implemented.
- [x] Quote form validation and review steps implemented.
- [x] Browser-side contact, contractor and careers forms implemented.
- [x] Delivery minimum checker implemented.
- [x] Mobile navigation and Escape key handling implemented.
- [x] Location and language preferences implemented.
- [x] Reduced-motion support included.
- [x] Responsive design improvements implemented.
- [x] Website deployed through GitHub Pages.

### Project Evidence

- [x] Before and after screenshots captured by the project owner.
- [x] Screen recording captured by the project owner.
- [ ] Verify all required screenshot files are included in the GitHub repository.
- [ ] Verify the screen recording file is included or available as a separate submission attachment.
- [ ] Verify the final Desktop Lighthouse report after responsive updates.
- [ ] Verify the final Mobile Lighthouse report after responsive updates.

### Additional Quality Checks

- [ ] W3C HTML validation.
- [ ] Final browser console and broken-link audit.
- [ ] Keyboard navigation and screen-reader audit.
- [ ] Manual responsive testing at 320px, 375px, 390px, 768px and 1024px.
- [ ] Local WebP image optimization and compression.
- [ ] Final image permissions and credits review.

## 13. Deliverables Evidence

The project owner has captured website screenshots and a screen recording during the redesign process.

The project repository includes a `screenshots/desktop/` directory containing desktop screenshot files.

Before final submission, verify that the repository includes all required evidence:

- Original website Before screenshots for desktop and mobile
- Redesigned website After screenshots for desktop and mobile
- Desktop Lighthouse report screenshot
- Mobile Lighthouse report screenshot
- A 2–3 minute screen recording demonstrating the required interactive features

The screen recording may also be submitted separately if the video file is too large for the repository.

Only actual evidence files should be listed as repository contents. No Lighthouse scores or validation results should be claimed unless they have been verified.

## 14. Old Blogger Website Redirect

The previous Blogger website should redirect visitors to the new unified website only after the client approves the new domain and redirect plan.

## 15. Important Project Limitations

This project is a front-end website concept, not a fully connected business management system.

- Forms display browser-side success messages and do not transmit information to the company.
- Quote attachments are validated locally and are not uploaded to a server.
- No backend, database or payment processing system is included.
- Business information that requires client confirmation must be verified before launch.
- Spanish translations require native-speaker review.
- Local WebP image optimization and image permission checks remain outstanding.

The website should be treated as a redesign concept until the company approves the content, images, business information and launch arrangements.