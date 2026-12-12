# NOTES

## Research and Inspection – PKHosting

**Sources inspected (2026-12-11):**
- https://www.pkhosting.com/
- https://www.pkhosting.com/vps-hosting/

Both pages were inspected using `curl` (raw HTML/text extraction).

**Inspection limitation:** The live PKHosting website is a JavaScript-rendered Next.js application. The fetched HTML exposed the document shell, navigation labels, and some rendered text fragments, but many UI details (complete pricing card DOM, interactive control behavior, and lower-page modules) could not be fully verified from source alone. A headless browser attempt to inspect the live VPS page was also blocked by anti-bot/connection issues in this environment.

The observations below focus on pricing-section elements and distinguish directly verified information from partially verified information. No unverifiable details are presented as facts.

## Six Pricing-Section Observations

### 1. Billing Period Controls and Term-Savings Messaging

**Verification:** Verified from fetched VPS pricing-page text.

- **Observed:** The VPS pricing section text includes billing-period controls/labels `Monthly` and `Annually`, plus term-related savings messaging such as `SAVE UP TO 8%`, `2 years Save up to 16%`, and `3 years Save up to 19%`.
- **User consequence:** Users can compare billing periods and are prompted to consider longer-term pricing, but they need clear information about what the discount actually means.
- **Implementation decision – Preserved and simplified:** The new pricing section keeps a monthly/annual billing toggle. To match the assessment and keep pricing transparent, annual billing uses the required rule (“Pay for 10 months and get 12 months of service”) with dynamically calculated monthly-equivalent, total, and savings values.

### 2. PKR Currency Context in Pricing

**Verification:** Verified from fetched site/VPS page text.

- **Observed:** The fetched pages show PKR currency context (including `PKR` in site/VPS pricing text).
- **User consequence:** Pakistani customers can interpret prices in a familiar local currency without manual conversion.
- **Implementation decision – Preserved and improved:** PKR is the default/base currency and monthly PKR prices are stored directly in HTML. A currency selector was added for PKR, USD, and GBP using the fixed assessment exchange rates, with `Intl.NumberFormat` formatting and persisted preference.

### 3. Promotional/Discounted Price Presentation on Pricing Cards

**Verification:** Verified from fetched VPS pricing-page text fragments. Formatting was concatenated in the raw text extraction.

- **Observed:** The extracted pricing text includes:
  - Promotional label: `Black Friday · 14% off`
  - Displayed price: `Rs 38,490`
  - Annual price: `Rs 32,990 /yr`
  - Renewal text fragment: `First year Rs 32,990 · Renews at Rs 38,490 for the same term...`
- **User consequence:** Promotional pricing can attract attention and communicate savings, but users also need to understand the regular price, renewal price, and billing term to avoid confusion.
- **Implementation decision – Preserved in intent, changed for clarity:** The new page communicates annual savings using a dynamically calculated discount tag (`17% OFF`, based on two free months out of twelve). It displays the original monthly price alongside the annual monthly-equivalent price. No time-limited promotion or unverifiable renewal claim was added.

### 4. Pricing Plan Cards with Recommendation Label and Order CTA

**Verification:** Verified from fetched VPS pricing-page text.

- **Observed:** VPS plan cards include plan labels/names, recommendation/value markers such as `BEST VALUE` / `MOST POPULAR`, and action CTAs such as `Order Now`.
- **User consequence:** Users can scan plan options, notice a recommended plan, and take the next step without searching for the purchase action.
- **Implementation decision – Preserved in pattern, changed in content:** The new page uses four assessment-required plans (Starter, Growth, Scale, Dedicated Core), highlights Growth as “Most Popular,” and includes a clear “Get Started” CTA on every card. Plan names/specs/prices follow the assessment brief and are labeled as sample configurations.

### 5. Specification Summaries Inside Pricing Cards

**Verification:** Verified from fetched VPS pricing-page text fragments.

- **Observed:** Pricing card content includes resource/spec summaries such as vCPU, RAM, storage, port speed, transfer/fair-use, root/SSH, and IPv4/IPv6-related lines.
- **User consequence:** Users can compare core resources at a glance before choosing a plan.
- **Implementation decision – Preserved and expanded:** Each card shows key specs (vCPU, RAM, NVMe storage, bandwidth, dedicated IP, root access). A full semantic comparison table was added below pricing with all 10 required specification rows for side-by-side evaluation.

### 6. Pricing Comparison Entry Point (Partially Verified)

**Verification:** Partially verified from fetched page text.

- **Observed:** The VPS page text includes comparison-oriented prompts such as `Compare all plans` / `Compare plans`. Because the page is JS-rendered, the full rendered comparison UI (whether a table, cards-only comparison, or another module) could not be verified from the fetched source.
- **User consequence:** Users expect a way to compare plans before committing, but the exact comparison format was not confirmable from the inspected source.
- **Implementation decision – Improved with a verifiable static pattern:** The page includes a “Compare Plans” hero CTA and a dedicated comparison section with a complete HTML table (4 plans × 10 rows). This provides an explicit comparison format without claiming it matches the live site’s exact implementation.

## Design Decisions

- **Visual direction:** Original dark, PKHosting-inspired green/ink UI (not a copy of the live site).
- **Typography:** System font stack for offline/file:// compatibility.
- **Color system:** CSS custom properties in `css/variables.css` for colors, typography, spacing, radii, shadows, and layout widths.
- **Layout:** Single-page structure (header, hero, pricing, comparison, FAQ, footer) with responsive 2-column/stacked pricing cards.
- **Accessibility:** Semantic HTML, visible focus states, keyboard-operable controls, ARIA where needed, and contrast-aware dark theme.
- **Honesty:** No fabricated testimonials, uptime guarantees, certifications, or unverifiable PKHosting claims.

## Pricing Logic

Monthly PKR prices are stored directly in HTML using `data-monthly-pkr` attributes and are the source of truth.

| Plan | Monthly price |
|---|---:|
| Starter | PKR 2,400 |
| Growth | PKR 4,800 |
| Scale | PKR 9,600 |
| Dedicated Core | PKR 19,500 |

Annual billing formulas (from PKR base):
- `annualMonthlyEquivalent = (monthlyPrice * 10) / 12`
- `annualTotal = monthlyPrice * 10`
- `annualSavings = monthlyPrice * 2`

| Plan | Monthly price | Annual monthly equivalent | Annual total | Savings |
|---|---:|---:|---:|---:|
| Starter | PKR 2,400 | PKR 2,000 | PKR 24,000 | PKR 4,800 |
| Growth | PKR 4,800 | PKR 4,000 | PKR 48,000 | PKR 9,600 |
| Scale | PKR 9,600 | PKR 8,000 | PKR 96,000 | PKR 19,200 |
| Dedicated Core | PKR 19,500 | PKR 16,250 | PKR 195,000 | PKR 39,000 |

Savings/discount are calculated dynamically (annual discount ≈ 16.67%, displayed as 17% OFF). Intermediate calculations are not rounded.

## Currency Conversion

Fixed rates (assessment):
- `1 USD = 278.50 PKR`
- `1 GBP = 355.00 PKR`

Rules:
- Convert only from original PKR base values.
- Never convert from an already converted value.
- PKR: 0 decimals; USD/GBP: 2 decimals.
- Use `Intl.NumberFormat` with fallback formatting.

## State Persistence

- Keys: `pkh_currency`, `pkh_billing`
- Preferences saved on change and restored on load.
- Invalid stored values fall back to `PKR` and `monthly`.
- Storage access wrapped in `try/catch`; if storage is unavailable/blocked, page uses defaults/in-memory state.

## Payment Methods (Research, Proposals, and Omissions)

### Research / verification attempt (live PKHosting)

- Attempted to inspect PKHosting pages for explicit payment-method listings (`/`, `/vps-hosting/`, `/contact/`, `/payment-methods/`, `/billing/`) via `curl` on 2026-12-11.
- Results: `/payment-methods/` returned a 404 page title (“404 — Page Not Found | PK Hosting”), `/billing/` resolved to a login page, and other fetched JS-rendered pages did not expose a verifiable payment-method list in extracted text.
- **Conclusion:** Specific PKHosting-supported checkout/payment methods could **not be verified** from accessible fetched content in this environment. No PKHosting payment-method support is claimed as confirmed.

### Proposed Pakistan-friendly options shown in this assessment page

The footer displays these text/CSS-only labels as **proposed/common Pakistan-friendly options** (not verified PKHosting integrations):

- Bank Transfer
- JazzCash
- Easypaisa
- Visa / Mastercard
- Raast

**Why these were proposed:** They are recognizable local/card options relevant to Pakistani VPS buyers and can be represented without external logos/assets.

### Omitted / not claimed

- Branded payment logos or gateway badges (no external/hotlinked assets).
- PayPal/crypto/other gateways (not verified on PKHosting; not required).
- Any claim that the listed methods are currently active PKHosting checkout integrations.

**Reason:** The assessment requires a static, self-contained page and avoids unverifiable claims. The footer includes a clarification note.

## Accessibility Decisions

- Semantic structure: `header`, `nav`, `main`, `section`, `footer`, proper headings/labels.
- Skip link and visible `:focus-visible` styles.
- Mobile nav button supports keyboard operation; Escape/overlay/close button close it.
- Billing uses native radio inputs (radiogroup).
- Currency selector is a custom accessible dropdown (button + ARIA listbox/options) supporting click, Enter/Space, Arrow keys, Escape, and outside-click close.
- `aria-live="polite"` announces pricing updates.
- Comparison table has caption + scoped row/column headers and a keyboard-focusable scroll container.
- FAQ uses native `<details>/<summary>`.
- No color-only state communication.

## Responsive Decisions

- Breakpoints for mobile/tablet/desktop; tested target widths 360px, 768px, 1440px.
- No page-level horizontal overflow at 360px; table scrolls inside its container.
- Mobile/tablet nav uses a right-side drawer; desktop uses inline nav.
- Touch-friendly control sizes (44px+ where applicable).
- `prefers-reduced-motion` respected.

## Tests and Verification

### Automated and Local Checks

- [x] Direct local page loading using `file://`.
- [x] Four pricing cards and ten comparison rows verified.
- [x] Default monthly PKR prices verified.
- [x] Annual monthly-equivalent values verified.
- [x] Annual totals and savings verified.
- [x] USD and GBP conversions checked against original PKR prices.
- [x] Currency and billing preferences restored after reload.
- [x] JS-disabled behavior checked (automated Chromium): controls hidden while pricing cards, default PKR prices, comparison table, and FAQ remain available.
- [x] Responsive overflow checked at 360px; table scrolls within container.
- [x] Mobile navigation open/close/Escape behavior checked.
- [x] Native FAQ expand/collapse behavior checked.
- [x] Lighthouse run (local static server + headless Chrome). Latest scores/metrics are documented in `README.md` and the HTML report is saved in `reports/lighthouse-report.html`.

### Manual Browser Checks (User-Confirmed)

- [x] Opened `index.html` directly in Chrome and Firefox.
- [x] Checked layouts at 360px, 768px, and 1440px.
- [x] Checked 200% zoom.
- [x] Tested monthly/annual billing and currency selection.
- [x] Checked persistence after reload.
- [x] Tested FAQ and keyboard navigation.
- [x] Checked console for errors.
- [x] Disabled JavaScript and confirmed controls hidden while pricing content/table/FAQ remained available.
- [x] Tested offline behavior.

## Trade-offs and Limitations

- Live PKHosting VPS page could not be fully inspected due to JS-rendered content and blocked automated browser fetch; observations are limited to verifiable fetched text.
- Currency selector is custom (for styling/flags) instead of native `<select>`; ARIA/keyboard handling was implemented.
- Lighthouse scores can vary by machine/environment.
- Manual Chrome/Firefox GUI checks were user-confirmed, not executed directly by me.
- Plans/specs/prices are assessment sample data, not verified current PKHosting offerings.
- Payment methods are proposed Pakistan-friendly options, not verified PKHosting integrations.
- Screenshots are browser captures for required viewport sizes plus extra UI states.

## AI Assistance

AI assistance through OpenCode was used to help scaffold, implement, debug, and test the project. The resulting code and content were reviewed during development.
