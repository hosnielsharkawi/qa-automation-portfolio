# Test Cases: Sauce Demo

**Site:** https://www.saucedemo.com
**Browser:** Chrome, desktop
**Accounts:** `standard_user` (normal account) and `problem_user` (account with known problems), password `secret_sauce`
**Run date:** 13 Dec 2026

Each test case was run with both accounts. `standard_user` passed all of them, so the Result column shows the `problem_user` run.

| ID | Area | Test case | Steps | Expected result | Result (problem_user) | Bug |
|---|---|---|---|---|---|---|
| TC-01 | Login | Log in with a valid account | 1. Open the site 2. Enter username and password 3. Click Login | Products page opens | Pass | |
| TC-02 | Login | Log in with a wrong password | 1. Enter a valid username and a wrong password 2. Click Login | Error: "Username and password do not match" | Pass | |
| TC-03 | Login | Log in with a locked account | 1. Enter `locked_out_user` 2. Click Login | Error: "Sorry, this user has been locked out" | Pass | |
| TC-04 | Products | Each product shows its own picture | 1. Log in 2. Look at the 6 products | Every product has the right picture | **Fail** | [BUG-01](bug-reports.md#bug-01) |
| TC-05 | Products | Sort by name Z to A | 1. Choose "Name (Z to A)" in the sort menu | Products are listed from Z to A | **Fail** | [BUG-02](bug-reports.md#bug-02) |
| TC-06 | Products | Sort by price low to high | 1. Choose "Price (low to high)" | Cheapest product first | **Fail** | [BUG-02](bug-reports.md#bug-02) |
| TC-07 | Cart | Add every product to the cart | 1. Click "Add to cart" on all 6 products | Each button turns to "Remove" and the cart badge shows 6 | **Fail** (badge shows 3) | [BUG-03](bug-reports.md#bug-03) |
| TC-08 | Cart | Remove a product from the products page | 1. Add a product 2. Click "Remove" on the same product | Button goes back to "Add to cart" and the badge goes down by 1 | **Fail** | [BUG-04](bug-reports.md#bug-04) |
| TC-09 | Cart | Remove a product from the cart page | 1. Add a product 2. Open the cart 3. Click "Remove" | Cart is empty | Pass | |
| TC-10 | Products | Open a product's details | 1. Click the name "Sauce Labs Backpack" | Details page of Sauce Labs Backpack opens | **Fail** (Fleece Jacket opens) | [BUG-05](bug-reports.md#bug-05) |
| TC-11 | Checkout | Fill in the checkout form | 1. Add a product 2. Cart > Checkout 3. Type first name, last name, postal code 4. Click Continue | Overview page opens | **Fail** | [BUG-06](bug-reports.md#bug-06) |
| TC-12 | Checkout | Total = item total + tax | 1. Reach the overview page 2. Add item total and tax | The sum equals the total shown | Blocked by BUG-06 | |
| TC-13 | Checkout | Place the order | 1. Click Finish on the overview page | "Thank you for your order!" and the cart is empty | Blocked by BUG-06 | |
| TC-14 | Menu | Log out | 1. Open the menu 2. Click Logout | Back to the login page | Pass | |
| TC-15 | Menu | About link | 1. Open the menu 2. Click About | Sauce Labs home page opens | **Fail** (404 page) | [BUG-07](bug-reports.md#bug-07) |

## Summary

| Total | Pass | Fail | Blocked |
|---|---|---|---|
| 15 | 5 | 8 | 2 |
