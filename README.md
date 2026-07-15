# SauceDemo Cypress Test Suite

Automated end-to-end tests for [SauceDemo](https://www.saucedemo.com/), Sauce Labs' stable e-commerce demo app built specifically for practicing test automation. Every interactive element ships a `data-test` attribute, so this suite uses those hooks exclusively — no fragile CSS/text selectors on interactive controls.

## Coverage

**24 test cases** across 6 areas, all in a single spec file: `cypress/e2e/sauceDemo.cy.js`.

| Area | Tests |
|------|-------|
| **Login** | Valid login → inventory; locked-out user blocked; wrong password rejected; empty-username validation; empty-password validation |
| **Inventory** | Add one item (badge + button toggle); add multiple items (running count); remove from list; open product detail page and return; add from detail page |
| **Sorting** | Name A→Z, Name Z→A, Price low→high, Price high→low — each verified by asserting the rendered order matches a sorted array |
| **Cart** | Lists added items correctly; removes an item; "Continue Shopping" returns to inventory |
| **Checkout** | Full happy path with **total math verification** (subtotal = sum of line items, total = subtotal + tax); missing first name / last name / postal code validation; cancel returns to cart with items intact |
| **Menu** | Logout via burger menu; "Reset App State" clears the cart badge |

## Demo accounts used

All published, public SauceDemo test accounts (password `secret_sauce` for all):
- `standard_user` — used for the happy-path suite
- `locked_out_user` — used to verify the lockout error

The other published accounts (`problem_user`, `performance_glitch_user`, `error_user`, `visual_user`) aren't currently exercised — see **Possible extensions** below if you want to add coverage for their known quirks.

## Setup

```bash
npm install
```

## Run

Interactive:
```bash
npm run cypress:open
```

Headless (CI-style):
```bash
npm run cypress:run
```

## Notes

- `support/e2e.js` disables Cypress's default "fail on uncaught exception" behavior, because a few SauceDemo seeded accounts intentionally throw client-side JS errors as part of the demo — this suite doesn't touch those accounts, but the guard is there so it doesn't surprise you if you extend it.
- The checkout total-math test recomputes the expected subtotal and tax-inclusive total from the actual line-item prices shown, rather than hardcoding dollar amounts — so it keeps working even if SauceDemo's catalog prices change.

## Possible extensions

- `problem_user` — has a known broken "remove" button and image-swap bug; good for negative-path tests.
- `performance_glitch_user` — artificially slow page loads; useful for testing timeout handling.
- `error_user` / `visual_user` — additional seeded quirks documented on the SauceDemo site itself.
