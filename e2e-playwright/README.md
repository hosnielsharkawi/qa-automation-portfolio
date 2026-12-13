# Playwright Tests: Sauce Demo UI and Restful Booker API

Playwright tests in TypeScript for [Sauce Demo](https://www.saucedemo.com), a practice shop made for testing, and API tests for [Restful Booker](https://restful-booker.herokuapp.com), a practice booking API.

## UI tests

17 tests, run on Chromium and Firefox:

- **Login (6):** valid login, wrong password, locked out user, empty username, empty password, opening the products page without logging in
- **Sorting (4):** default A to Z, Z to A, price low to high, price high to low
- **Cart (4):** add two products, remove from the products page, remove the last item from the cart page, cart survives a reload
- **Checkout (3):** full order with subtotal + tax = total checked, missing first name, missing postal code

## API tests

11 tests in `api-tests/`, no browser needed. Every test creates its own booking, so nothing depends on data that someone else on this shared demo API might change.

- **Auth (3):** valid login returns a token, wrong password returns no token, wrong password should return 401
- **Booking (8):** create, read by id, full update with a token, partial update, update without a token gets 403, delete then 404, unknown id gets 404, booking without a first name should get 400

All requests go through `helpers/BookingApi.ts`, the same idea as the page objects on the UI side.

### Bugs found

| Request | Expected | Actual |
|---|---|---|
| `POST /auth` with a wrong password | `401 Unauthorized` | `200 OK` with `{"reason":"Bad credentials"}` |
| `POST /booking` without `firstname` | `400 Bad Request` | `500 Internal Server Error` |

Each bug has a test that expects the correct answer and is marked `test.fail(...)`. The suite stays green while the bug is there, and the test will turn red the day the API is fixed, so I'll know to remove the mark.

## How it is built

- **Page Object Model:** every page has its own class in `pages/`, so the tests only talk about what the user does.
- **Fixtures:** `tests/fixtures.ts` gives each test its page objects, and a `loggedIn` fixture that starts the test already logged in.
- **Locators:** the site has `data-test` attributes, so the config sets `testIdAttribute: 'data-test'` and the tests use `getByTestId`.
- **On failure:** a screenshot and a trace are saved, and both show up in the HTML report.

```
e2e-playwright/
├── pages/          LoginPage, InventoryPage, CartPage, CheckoutPage
├── tests/          UI: fixtures + one spec file per feature
├── api-tests/      API: specs + helpers/BookingApi.ts
└── test-data/      demo users and checkout data
```

## Run it

```bash
npm ci
npx playwright install chromium firefox
npm test                 # everything
npm run test:ui          # UI tests, both browsers
npm run test:api         # API tests only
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
