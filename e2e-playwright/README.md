# E2E Web Tests for Sauce Demo

Playwright tests in TypeScript for [Sauce Demo](https://www.saucedemo.com), a practice shop made for testing.

## What is covered

17 tests, run on Chromium and Firefox:

- **Login (6):** valid login, wrong password, locked out user, empty username, empty password, opening the products page without logging in
- **Sorting (4):** default A to Z, Z to A, price low to high, price high to low
- **Cart (4):** add two products, remove from the products page, remove the last item from the cart page, cart survives a reload
- **Checkout (3):** full order with subtotal + tax = total checked, missing first name, missing postal code

## How it is built

- **Page Object Model:** every page has its own class in `pages/`, so the tests only talk about what the user does.
- **Fixtures:** `tests/fixtures.ts` gives each test its page objects, and a `loggedIn` fixture that starts the test already logged in.
- **Locators:** the site has `data-test` attributes, so the config sets `testIdAttribute: 'data-test'` and the tests use `getByTestId`.
- **On failure:** a screenshot and a trace are saved, and both show up in the HTML report.

```
e2e-playwright/
├── pages/          LoginPage, InventoryPage, CartPage, CheckoutPage
├── tests/          fixtures + one spec file per feature
└── test-data/      demo users and checkout data
```

## Run it

```bash
npm ci
npx playwright install chromium firefox
npm test                 # both browsers
npm run test:chromium    # Chromium only
npm run report           # open the last HTML report
```

## Playwright vs Selenium

I wrote the login tests a second time in [Selenium with C#](../e2e-selenium-csharp) to see the difference for myself. On my machine, one worker, Chromium headless:

| | Playwright (TS) | Selenium (C#) |
|---|---|---|
| Login tests | 6 | 5 |
| Time | 12 s | 24 s |
| Lines (page + tests) | 66 | 105 |

Playwright waits for elements by itself, so I didn't need any explicit waits. In Selenium I added a `WebDriverWait` for the error message and the page title. Selenium starts a new browser for each test, which is most of the extra time.
