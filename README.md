# SauceDemo UI Test Automation — Playwright + TypeScript (POM)

[![Playwright Tests](https://github.com/MohdShoeb-23/saucedemo-playwright-ts/actions/workflows/playwright.yml/badge.svg)](https://github.com/MohdShoeb-23/saucedemo-playwright-ts/actions/workflows/playwright.yml)

A portfolio-grade **End-to-End UI Automation Framework** targeting [SauceDemo](https://www.saucedemo.com), built with **Playwright**, **TypeScript**, and the **Page Object Model (POM)**.

Every Page Object method is wrapped in `test.step(...)` and supports screenshot attachments so the **Playwright HTML Report** reads clearly step-by-step by Page Object class and method name (e.g., `LoginPage.login("standard_user")`, `InventoryPage.addProductToCart(...)`, `CheckoutPage.assertPriceBreakdown(...)`).

---

## Key Highlights

- **Page Object Model (POM)** with reusable `BasePage` and `FooterComponent`
- **Custom Playwright Fixtures** injecting all Page Objects + a pre-authenticated `authenticatedInventoryPage` fixture
- **POM-Structured HTML Reports** via `test.step(...)` inside Page Object methods + embedded full-page, element, and masked screenshots
- **Comprehensive QA Coverage** (auth, sorting, interactive clicks, cart persistence, E2E checkout & price math, **multi-tab handling**, screenshots, console/page errors, cookies/localStorage, browser history, responsive viewports)
- **Cross-Browser Config** (`chromium`, `firefox`, `webkit`) + Tag Filtering (`@smoke`, `@regression`)
- **GitHub Actions CI** running on push/PR and uploading HTML report artifacts

---

## Project Structure

```text
saucedemo-playwright-ts/
├── .github/workflows/
│   └── playwright.yml                 # CI workflow running tests & uploading HTML report
├── src/
│   ├── data/
│   │   └── testData.ts                # Users, products, checkout info, expected messages
│   ├── fixtures/
│   │   └── pageFixtures.ts            # Custom fixtures injecting Page Objects
│   ├── pages/
│   │   ├── BasePage.ts                # Shared navigation & screenshot helpers
│   │   ├── LoginPage.ts               # Login & validation actions
│   │   ├── InventoryPage.ts           # Product catalog, sorting, cart badge, menu
│   │   ├── ProductDetailsPage.ts      # Product detail view actions
│   │   ├── CartPage.ts                # Cart item verification & actions
│   │   ├── CheckoutPage.ts            # Checkout Step 1, Overview, Complete
│   │   └── FooterComponent.ts         # Social links opening new tabs
│   └── utils/
│       └── screenshotHelper.ts        # Report-attached screenshot utilities
├── tests/
│   ├── 01-auth.spec.ts                # Valid/invalid/locked login, logout, protected route
│   ├── 02-inventory-sorting.spec.ts   # Product count, A-Z/Z-A/price sorting, details view
│   ├── 03-cart-and-elements.spec.ts   # Multi-item add/remove, reload persistence, reset state
│   ├── 04-checkout-e2e.spec.ts        # Full purchase E2E, tax/total math, form validation
│   ├── 05-multiple-tabs.spec.ts       # Social links in new tabs & cross-tab cart sync
│   ├── 06-screenshots-visual.spec.ts  # Full-page, element, and masked screenshots
│   └── 07-network-and-storage.spec.ts # Console errors, cookies, storage, history, viewports
├── playwright.config.ts
├── tsconfig.json
└── package.json
```

---

## Test Suite Coverage

| Spec File | Scenarios Covered | Tags |
| :--- | :--- | :--- |
| `01-auth.spec.ts` | Valid login, locked-out user, invalid credentials + dismiss banner, empty/missing password validation, logout, unauthenticated redirect | `@auth`, `@smoke`, `@regression` |
| `02-inventory-sorting.spec.ts` | Catalog count & positive prices, A–Z / Z–A sorting, price Low–High / High–Low sorting, product detail navigation & cart toggle | `@inventory`, `@smoke`, `@regression` |
| `03-cart-and-elements.spec.ts` | Multi-item add/remove, badge updates, cart removal, continue shopping, reload persistence, Reset App State | `@cart`, `@smoke`, `@regression` |
| `04-checkout-e2e.spec.ts` | Full E2E order placement, subtotal + tax = total validation, required field error checks on step 1 | `@checkout`, `@smoke`, `@regression` |
| `05-multiple-tabs.spec.ts` | Clicking social links opening new browser tabs (`context.waitForEvent('page')`), tab focus switch & close, cart sync across two tabs | `@tabs`, `@smoke`, `@regression` |
| `06-screenshots-visual.spec.ts` | Full-page screenshot, element-level screenshot, masked screenshot attached directly to Playwright HTML report | `@screenshots`, `@smoke` |
| `07-network-and-storage.spec.ts` | Zero console/page errors, `session-username` cookie & `cart-contents` localStorage, back/forward history, desktop/tablet/mobile viewports | `@quality`, `@regression` |

---

## Getting Started

### 1. Install Dependencies & Browsers

```bash
npm install
npx playwright install
```

### 2. Run Tests

```bash
# Run on Chromium (fast local run)
npm run test:chromium

# Run all configured browsers (Chromium, Firefox, WebKit)
npm test

# Run by tag
npm run test:smoke
npm run test:regression

# Run in headed or interactive UI mode
npm run test:headed
npm run test:ui

# Type-check TypeScript files
npm run typecheck
```

### 3. View the POM-Structured HTML Report

```bash
npm run report
```

Inside the HTML report, expand any test case to see:
- Step-by-step **Page Object method calls** (e.g., `LoginPage.login(...)` → `InventoryPage.sortBy("hilo")` → `CheckoutPage.assertPriceBreakdown(...)`)
- Attached **full-page, element, and masked screenshots**
- Traces and videos automatically retained on failure

---

## CI/CD (GitHub Actions)

Tests run automatically on GitHub's cloud runners via [`.github/workflows/playwright.yml`](.github/workflows/playwright.yml):

- **Triggers:**
  - `push` and `pull_request` to `main` / `master`
  - **Nightly schedule:** daily at `02:00 UTC`
  - **Manual run (`workflow_dispatch`):** choose a browser (`all`, `chromium`, `firefox`, `webkit`) and suite tag (`all`, `@smoke`, `@regression`, `@auth`, etc.)
- **Pipeline stages:**
  1. `typecheck`: runs `npm run typecheck` once and resolves the browser matrix & tag filter
  2. `test`: runs the Playwright suite across the matrix with cached browser binaries (`~/.cache/ms-playwright`), inline GitHub PR annotations (`github` reporter), and a Markdown summary in **Job Summary**
- **Artifacts:** Uploads `playwright-report-<browser>` (`playwright-report/` + `test-results/`) for 14 days on every run (`if: always()`).

---

## Author

- **GitHub:** [@MohdShoeb-23](https://github.com/MohdShoeb-23)

