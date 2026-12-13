# QA Automation Portfolio

Test projects I built to practice UI, API and manual testing, and to use Claude Code in real test work.

| Project | What it tests | Tools |
|---|---|---|
| [E2E web tests](e2e-playwright) | Login, sorting, cart and checkout on the Sauce Demo shop | Playwright, TypeScript, GitHub Actions |
| [Selenium login tests](e2e-selenium-csharp) | The same login checks, written again to compare tools | Selenium WebDriver, C#, NUnit |
| [API tests](e2e-playwright/api-tests) | Create, read, update and delete on the Restful Booker API, plus 2 bugs found | Playwright API testing, TypeScript |
| [Manual testing](manual-testing) | 15 test cases on login, products, cart and checkout, 9 bugs logged | Test cases, GitHub Issues |

All tests run on every push in GitHub Actions. The Playwright job runs on Chromium and Firefox and keeps the HTML report as a downloadable artifact.
