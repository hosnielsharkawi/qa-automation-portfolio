# Bug Reports

Bugs found while running the [test cases](test-cases.md) on Sauce Demo, plus two from the [API tests](../e2e-playwright/api-tests).

**Environment:** Chrome, desktop, 1280x720, 13 Dec 2026. UI bugs only happen with `problem_user`; `standard_user` works fine.

| ID | Title | Severity |
|---|---|---|
| [BUG-01](#bug-01) | All products show the same broken picture | Medium |
| [BUG-02](#bug-02) | Sorting does not change the product order | Medium |
| [BUG-03](#bug-03) | "Add to cart" does nothing for 3 products | High |
| [BUG-04](#bug-04) | "Remove" on the products page does nothing | Medium |
| [BUG-05](#bug-05) | Clicking a product opens a different product | High |
| [BUG-06](#bug-06) | Last name field writes into first name, checkout is blocked | Critical |
| [BUG-07](#bug-07) | About link opens a 404 page | Low |
| [BUG-08](#bug-08) | API: wrong password returns 200 instead of 401 | Medium |
| [BUG-09](#bug-09) | API: booking without a first name crashes with 500 | Medium |

---

## BUG-01
**All products show the same broken picture**
Severity: Medium

**Steps**
1. Log in as `problem_user`
2. Look at the products page

**Expected:** each product shows its own picture.
**Actual:** all 6 products show the same dog picture. The image file for all of them is `sl-404-...jpg`, so the real pictures are not found.

![BUG-01](screenshots/bug-01-images.png)

---

## BUG-02
**Sorting does not change the product order**
Severity: Medium

**Steps**
1. Log in as `problem_user`
2. Choose "Price (low to high)" in the sort menu (same with "Name (Z to A)")

**Expected:** products are listed from the cheapest ($7.99) to the most expensive ($49.99).
**Actual:** the order stays A to Z: $29.99, $9.99, $15.99, $49.99, $7.99, $15.99.

![BUG-02](screenshots/bug-02-sorting.png)

---

## BUG-03
**"Add to cart" does nothing for 3 products**
Severity: High

**Steps**
1. Log in as `problem_user`
2. Click "Add to cart" on Sauce Labs Bolt T-Shirt, Sauce Labs Fleece Jacket and Test.allTheThings() T-Shirt (Red)

**Expected:** each button turns to "Remove" and the cart badge shows 3.
**Actual:** the buttons stay "Add to cart" and the cart has no badge. The other 3 products can be added.

![BUG-03](screenshots/bug-03-add-to-cart.png)

---

## BUG-04
**"Remove" on the products page does nothing**
Severity: Medium

**Steps**
1. Log in as `problem_user`
2. Click "Add to cart" on Sauce Labs Backpack
3. Click "Remove" on the same product

**Expected:** button goes back to "Add to cart" and the cart badge goes away.
**Actual:** button stays "Remove" and the badge still shows 1. Removing from the cart page works.

![BUG-04](screenshots/bug-04-remove.png)

---

## BUG-05
**Clicking a product opens a different product**
Severity: High

**Steps**
1. Log in as `problem_user`
2. Click the name "Sauce Labs Backpack"

**Expected:** details page of Sauce Labs Backpack (`inventory-item.html?id=4`).
**Actual:** details page of Sauce Labs Fleece Jacket opens (`inventory-item.html?id=5`).

![BUG-05](screenshots/bug-05-product-details.png)

---

## BUG-06
**Last name field writes into first name, checkout is blocked**
Severity: Critical (no order can be placed)

**Steps**
1. Log in as `problem_user`
2. Add any product, open the cart, click Checkout
3. Type "Sara" in First Name, "Adel" in Last Name, "11511" in Postal Code
4. Click Continue

**Expected:** the overview page opens.
**Actual:** First Name now shows "Adel", Last Name is empty, and the error "Last Name is required" appears. The user cannot finish the order.

![BUG-06](screenshots/bug-06-last-name.png)

---

## BUG-07
**About link opens a 404 page**
Severity: Low

**Steps**
1. Log in as `problem_user`
2. Open the menu and click About

**Expected:** Sauce Labs home page (`https://saucelabs.com/`), like with `standard_user`.
**Actual:** opens `https://saucelabs.com/error/404` (Not Found).

![BUG-07](screenshots/bug-07-about-link.png)

---

## BUG-08
**API: wrong password returns 200 instead of 401**
Severity: Medium

**Request**
```
POST https://restful-booker.herokuapp.com/auth
{"username": "admin", "password": "wrong_password"}
```

**Expected:** `401 Unauthorized`.
**Actual:** `200 OK` with `{"reason":"Bad credentials"}`. A client that only checks the status code thinks the login worked.

Covered by the test `wrong password should return 401` in [auth.spec.ts](../e2e-playwright/api-tests/auth.spec.ts).

---

## BUG-09
**API: booking without a first name crashes with 500**
Severity: Medium

**Request**
```
POST https://restful-booker.herokuapp.com/booking
{"lastname": "Adel", "totalprice": 150, "depositpaid": true,
 "bookingdates": {"checkin": "2027-01-10", "checkout": "2027-01-12"}}
```

**Expected:** `400 Bad Request` with a message saying `firstname` is missing.
**Actual:** `500 Internal Server Error`. The server does not check the input before saving it.

Covered by the test `a booking without a first name should be rejected with 400` in [booking.spec.ts](../e2e-playwright/api-tests/booking.spec.ts).
