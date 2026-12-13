# QA Automation Portfolio

Test projects for the Sauce Demo shop (UI) and the Restful Booker API.

## Layout

- `e2e-playwright/tests/` - UI tests (Playwright, TypeScript), one spec file per feature
- `e2e-playwright/pages/` - one page object per page
- `e2e-playwright/api-tests/` - API tests, requests go through `helpers/BookingApi.ts`
- `e2e-selenium-csharp/` - Selenium + NUnit login tests
- `manual-testing/` - test cases, bug reports and screenshots. Bug IDs (BUG-01...) match the GitHub Issues

## Test rules

- UI tests talk to page objects, never to raw selectors.
- Use `getByTestId` (the site uses `data-test`). Fall back to `getByRole`. No CSS or XPath chains.
- No fixed waits (`waitForTimeout`). Use web-first assertions like `toHaveText`.
- Each test sets up its own data. API tests create their own booking and never reuse a shared id.
- Test names say what should happen: `wrong password shows an error`.
- A known bug gets a test that expects the correct behaviour, marked `test.fail(true, 'Known bug: ...')`.

## Commands

Run from `e2e-playwright/`:

- `npx tsc` - type check
- `npm run test:ui` - UI tests on Chromium and Firefox
- `npm run test:api` - API tests
- `npx playwright test --ui` - open the test runner window

A change is done when `npx tsc` is clean and the tests for that area pass.
