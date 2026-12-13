# Manual Testing and Bug Tracking

Manual test run on [Sauce Demo](https://www.saucedemo.com). I wrote 15 test cases for login, products, cart, checkout and the menu, ran each one with `standard_user` and with `problem_user` (an account the site breaks on purpose), and logged every bug I found.

- [test-cases.md](test-cases.md) - the 15 test cases and their results
- [bug-reports.md](bug-reports.md) - 9 bugs with steps, expected and actual results and screenshots
- [screenshots/](screenshots) - one screenshot per UI bug

Each bug is also logged as a GitHub Issue in this repo with the `bug` label.

## Results

| Total | Pass | Fail | Blocked |
|---|---|---|---|
| 15 | 5 | 8 | 2 |

The 2 blocked cases (order total and placing the order) could not be run with `problem_user` because BUG-06 stops the checkout form.
