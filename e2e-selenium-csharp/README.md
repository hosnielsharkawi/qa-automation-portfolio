# Selenium Login Tests (C#)

The Sauce Demo login tests written with Selenium WebDriver, C# and NUnit, to compare with the [Playwright version](../e2e-playwright).

Tests: valid login, wrong password, locked out user, empty username, empty password. They run headless in Chrome. Selenium Manager downloads the right ChromeDriver, so there is nothing to set up by hand.

```bash
dotnet test
```
