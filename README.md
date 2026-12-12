# PKHosting VPS Hosting Pricing Page

A static, responsive VPS hosting pricing page built for the TechAbout / PKHosting frontend assessment.

The project uses plain HTML5, CSS3, and vanilla JavaScript. It requires no frontend framework, build tools, external libraries, or externally hosted assets.

## Features

- Single-page semantic layout: header, hero, pricing, comparison, FAQ, and footer.
- Four VPS plans: Starter, Growth, Scale, and Dedicated Core.
- Monthly and annual billing options. Annual billing charges for 10 months and provides 12 months of service.
- Currency selector supporting PKR, USD, and GBP using the fixed assessment exchange rates.
- Dynamic annual calculations, including monthly equivalent, annual total, savings, and discount percentage.
- `localStorage` persistence for the selected currency and billing period, with safe fallback behavior when storage is unavailable.
- Native HTML `<details>` and `<summary>` FAQ elements that work without JavaScript.
- Comparison table included directly in the HTML, containing all four plans and ten specification rows.
- Custom keyboard-accessible currency dropdown using a button and ARIA listbox/options.
- Responsive layouts for desktop, tablet, and mobile.
- No page-level horizontal overflow; the comparison table can scroll within its own container on smaller screens.
- Works offline and can be opened directly through `file://`.

## Project Structure

```text
pkhosting-vps-pricing/
├── index.html
├── favicon.svg
├── css/
│   ├── variables.css
│   ├── base.css
│   ├── header.css
│   ├── hero.css
│   ├── pricing.css
│   ├── comparison.css
│   ├── faq.css
│   ├── footer.css
│   └── responsive.css
├── js/
│   ├── storage.js
│   ├── currency.js
│   ├── pricing.js
│   └── app.js
├── screenshots/
│   ├── desktop-1440/
│   ├── tablet-768/
│   └── mobile-360/
├── reports/
│   └── lighthouse-report.html
├── README.md
├── NOTES.md
└── .gitignore
```

## How to Run

1. Download or copy the `pkhosting-vps-pricing` folder.
2. Open `index.html` directly in Chrome or Firefox.
3. No installation, server, build step, or internet connection is required.

The page is designed to work directly from the local filesystem using `file://`.

## Pricing Logic

The original monthly PKR prices are stored in the HTML using `data-monthly-pkr` attributes. These values are the source of truth for all pricing calculations.

### Monthly prices

| Plan | Monthly price |
|---|---:|
| Starter | PKR 2,400 |
| Growth | PKR 4,800 |
| Scale | PKR 9,600 |
| Dedicated Core | PKR 19,500 |

### Annual billing formulas

Annual billing charges for ten months while providing twelve months of service.

- Annual monthly equivalent = `(monthly price × 10) / 12`
- Annual total = `monthly price × 10`
- Annual savings = `monthly price × 2`

### Expected annual values

| Plan | Monthly price (PKR) | Annual monthly equivalent | Annual total | Savings |
|---|---:|---:|---:|---:|
| Starter | 2,400 | 2,000 | 24,000 | 4,800 |
| Growth | 4,800 | 4,000 | 48,000 | 9,600 |
| Scale | 9,600 | 8,000 | 96,000 | 19,200 |
| Dedicated Core | 19,500 | 16,250 | 195,000 | 39,000 |

Savings and discount percentages are calculated dynamically rather than hard-coded.

The annual discount is approximately 16.67%, displayed as **17% OFF**.

## Currency Conversion

The implementation uses the fixed exchange rates specified in the assessment:

- 1 USD = 278.50 PKR
- 1 GBP = 355.00 PKR

### Conversion and formatting rules

- All conversions are calculated from the original PKR base prices.
- Previously converted values are never used as the source for another conversion.
- PKR prices are displayed without decimal places.
- USD and GBP prices are displayed with two decimal places.
- Currency formatting uses `Intl.NumberFormat`, with a fallback implementation.

The selected currency is applied consistently to monthly prices, annual monthly equivalents, annual totals, and savings.

## State Persistence

The selected currency and billing period are stored using `localStorage`.

Storage keys:

- `pkh_currency`
- `pkh_billing`

Behavior:

- User selections are saved when changed.
- Saved selections are restored when the page loads.
- Invalid saved values fall back to PKR and monthly billing.
- Storage operations are wrapped in error handling.
- If browser storage is blocked or unavailable, the page continues to work using default or in-memory state.

## JavaScript-Disabled Behavior

The page follows progressive enhancement principles.

When JavaScript is unavailable:

- The billing toggle and currency dropdown are hidden because they cannot update the displayed prices.
- All four pricing cards remain visible with their default monthly PKR prices.
- The complete comparison table remains available.
- FAQ items remain expandable and usable through native HTML `<details>` elements.

The pricing content is included in the HTML rather than being dependent on JavaScript rendering.

## Accessibility

Accessibility considerations implemented in the page include:

- Semantic HTML landmarks and heading structure.
- Skip navigation link.
- Visible keyboard focus indicators using `:focus-visible`.
- Keyboard navigation using Tab, Shift+Tab, Enter, Space, and arrow keys where applicable.
- Escape key support for closing the mobile navigation and currency dropdown.
- Billing controls implemented using native radio inputs with radiogroup semantics.
- Custom currency dropdown implemented with button and ARIA listbox/option semantics.
- `aria-live="polite"` region for announcing pricing updates.
- Accessible comparison table with caption and appropriately scoped row and column headers.
- Native FAQ elements that work without JavaScript.
- Responsive layouts designed to avoid page-level horizontal scrolling on small screens.

## Tests and Verification

The following checks were performed during development.

### Automated and local checks

- [x] **Local file loading:** Opened the page directly using `file://`.
- [x] **Pricing content:** Verified four pricing cards and ten comparison rows.
- [x] **Monthly PKR defaults:** Verified prices of 2,400, 4,800, 9,600, and 19,500.
- [x] **Annual billing:** Verified monthly-equivalent prices of 2,000, 4,000, 8,000, and 16,250.
- [x] **Annual calculations:** Verified annual totals and savings for all four plans.
- [x] **Currency conversion:** Checked USD and GBP conversions using the original PKR prices.
- [x] **Persistence:** Tested restoration of currency and billing selections after reloading the page.
- [x] **JavaScript-disabled behavior:** Automated Chromium check confirmed that pricing controls are hidden while pricing cards, default prices, comparison table, and FAQ remain available.
- [x] **Responsive overflow:** Automated check confirmed no page-level horizontal overflow at 360px; the comparison table scrolls within its container.
- [x] **Keyboard and mobile navigation:** Automated checks covered navigation opening, closing, and Escape key behavior.
- [x] **FAQ:** Verified native FAQ expand/collapse behavior.
- [x] **Lighthouse:** Latest Lighthouse run (Lighthouse 13.8.0, headless Chromium 158, emulated Moto G Power, Slow 4G throttling; report saved to `reports/lighthouse-report.html`):
  - Performance: 100
  - Accessibility: 100
  - Best Practices: 100
  - SEO: 100
  - FCP: 1.7 s
  - LCP: 1.7 s
  - TBT: 110 ms
  - CLS: 0
  - Speed Index: 1.7 s
  - Agentic Browsing: 2/2 (separate experimental category, not one of the four standard Lighthouse categories)
  - Note: Lighthouse reported CPU calibration limitations during this run. Results reflect this local audit environment and are not a guarantee of real-world performance.

### Manual browser checks

The following manual checks were performed by the user in Chrome and Firefox:

- [x] Opened `index.html` directly.
- [x] Tested layouts at 360px, 768px, and 1440px.
- [x] Tested 200% browser zoom.
- [x] Tested monthly/annual billing and currency selection.
- [x] Checked persistence after reloading.
- [x] Tested FAQ interaction and keyboard navigation.
- [x] Checked the browser console for errors.
- [x] Disabled JavaScript and confirmed that pricing controls were hidden while the pricing content remained available.
- [x] Tested offline behavior and confirmed that the local page does not depend on external assets or network requests.

### Screenshots

Screenshots were captured for the following viewport sizes:

- Desktop: 1440px
- Tablet: 768px
- Mobile: 360px

Additional screenshots cover annual billing, the open currency dropdown, and USD/GBP annual pricing states.

The screenshots are included in the `screenshots/` directory.

## Known Limitations and Decisions

- The live PKHosting website uses JavaScript-rendered content. Some elements could only be partially verified through source inspection. The observations and limitations are documented in `NOTES.md`.
- Plan specifications and prices are sample assessment data, not verified current PKHosting offerings.
- PKHosting's current checkout/payment methods could not be verified from accessible fetched pages in this environment; footer payment methods are proposed Pakistan-friendly options and are not claimed as verified PKHosting integrations.
- Lighthouse scores may vary depending on the browser, machine, and testing environment. The recorded run used Lighthouse 13.8.0 (headless Chromium 158) on a local static server with emulated Moto G Power and Slow 4G throttling, and Lighthouse reported CPU calibration limitations. Results should be treated as local audit evidence rather than a real-world performance guarantee.
- The page uses a static implementation to meet the assessment's offline and direct `file://` requirements.
- Source/runtime page assets (`index.html`, `css/`, `js/`, `favicon.svg`) are about 132 KB. The full project is larger because it also includes documentation, Lighthouse report, and screenshots.

## Unfinished Work

No known unfinished implementation items remain within the assessment scope.
The page is a static assessment implementation and does not include a
functional checkout or backend integration.

## AI Assistance

AI assistance through OpenCode was used to help scaffold, implement, debug, and test the project. The implementation and generated content were reviewed as part of the development process.
