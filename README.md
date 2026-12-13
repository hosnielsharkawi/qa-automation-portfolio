# QA Automation Portfolio

Test projects I built to practice UI, API and manual testing, and to use Claude Code in real test work.

| Project | What it tests | Tools |
|---|---|---|
| [E2E web tests](e2e-playwright) | Login, sorting, cart and checkout on the Sauce Demo shop | Playwright, TypeScript, GitHub Actions |
| [Selenium login tests](e2e-selenium-csharp) | The same login checks, written again to compare tools | Selenium WebDriver, C#, NUnit |
| API tests | Coming next | Python, pytest, Postman, Docker, k6 |
| Manual testing | Coming next | Jira, test cases, bug reports |

All E2E tests run on every push in GitHub Actions. The Playwright job runs on Chromium and Firefox and keeps the HTML report as a downloadable artifact.
