# Responsive implementation and validation report

## Scope

Responsive layout rules were added to the shared stylesheet, so the changes apply consistently to all 11 HTML pages (Home, Products, Deck Estimator, Delivery, Locations, About, Contractors, Careers, Request a Quote, Contact, and 404).

## Viewport targets covered by CSS

| Target | Width | Responsive treatment |
|---|---:|---|
| Small mobile | 320–350px | Compact header controls, one-column forms/cards where needed, narrow-screen spacing and typography |
| Mobile | 351–430px | Collapsed navigation, compact controls, single-column product cards/forms, responsive image cards and footer |
| Large mobile / compact tablet | 431–767px | Collapsed navigation, fluid grids, responsive cards, forms and footer |
| Tablet | 768–1050px | Collapsed accessible navigation, two-column content grids where suitable, stacked estimator/location layouts |
| Desktop | 1051px+ | Existing desktop composition retained; original desktop styles remain in effect |

## Responsive safeguards added

- Prevented page-level horizontal overflow and constrained media, form controls, embedded maps and wide content to their containers.
- Applied `min-width: 0` to grid/flex children to prevent intrinsic content widths from pushing layouts beyond the viewport.
- Enabled word wrapping for long labels, links, addresses and form content.
- Kept form controls at a readable 16px on touch devices to avoid mobile browser zoom behavior.
- Reworked the header at tablet widths to use the existing accessible menu toggle rather than squeezing the full desktop navigation into a second row.
- Preserved the existing navigation JavaScript, including link-close and Escape-key behavior.
- Added smaller breakpoints for 430px and 350px to address common 390px, 375px and 320px device widths.
- Reflowed cards, product results, location details, estimator panels, quote forms, footer columns and mobile action bars at narrow widths.
- Preserved the reduced-motion preference and existing desktop styling above the tablet navigation breakpoint.

## Automated/static checks completed

- All 11 HTML pages contain a viewport meta tag, a main landmark, and the shared mobile navigation toggle.
- The stylesheet contains explicit breakpoints at 1050px, 767px, 430px and 350px, covering the requested viewport range including 320px, 375px, 390px, 768px and 1024px.
- `node --check js/main.js` passes.

## Browser rendering limitation

A headless Chromium capture was attempted against the local site at mobile widths, but the browser process did not complete in this execution environment. Therefore, this report does not claim pixel-by-pixel visual confirmation or a successful live-device test at each requested width. Please perform a final visual pass in Chrome/Edge responsive mode on 320, 375, 390, 430, 768 and 1024px before public deployment.
