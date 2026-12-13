import { test, expect } from './fixtures';
import { customer } from '../test-data/users';

const BACKPACK = 'Sauce Labs Backpack';
const ONESIE = 'Sauce Labs Onesie';

test.describe('Checkout', () => {
  test('full order: totals add up and the order is placed', async ({ page, loggedIn, cartPage, checkoutPage }) => {
    const expectedSubtotal = (await loggedIn.priceOf(BACKPACK)) + (await loggedIn.priceOf(ONESIE));
    await loggedIn.addToCart(BACKPACK);
    await loggedIn.addToCart(ONESIE);
    await loggedIn.openCart();
    await cartPage.checkout();
    await checkoutPage.fillInfo(customer);

    const subtotal = await checkoutPage.amount(checkoutPage.subtotal);
    const tax = await checkoutPage.amount(checkoutPage.tax);
    const total = await checkoutPage.amount(checkoutPage.total);
    expect(subtotal).toBeCloseTo(expectedSubtotal, 2);
    expect(total).toBeCloseTo(subtotal + tax, 2);

    await checkoutPage.finishButton.click();
    await expect(page).toHaveURL(/checkout-complete/);
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
    await expect(loggedIn.cartBadge).toBeHidden();
  });

  test('checkout needs a first name', async ({ loggedIn, cartPage, checkoutPage }) => {
    await loggedIn.addToCart(BACKPACK);
    await loggedIn.openCart();
    await cartPage.checkout();
    await checkoutPage.fillInfo({ ...customer, firstName: '' });
    await expect(checkoutPage.error).toContainText('First Name is required');
  });

  test('checkout needs a postal code', async ({ loggedIn, cartPage, checkoutPage }) => {
    await loggedIn.addToCart(BACKPACK);
    await loggedIn.openCart();
    await cartPage.checkout();
    await checkoutPage.fillInfo({ ...customer, postalCode: '' });
    await expect(checkoutPage.error).toContainText('Postal Code is required');
  });
});
