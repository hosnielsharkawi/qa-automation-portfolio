import { test, expect } from './fixtures';

const BACKPACK = 'Sauce Labs Backpack';
const BIKE_LIGHT = 'Sauce Labs Bike Light';

test.describe('Cart', () => {
  test('adding two products updates the badge and the cart', async ({ loggedIn, cartPage }) => {
    await loggedIn.addToCart(BACKPACK);
    await loggedIn.addToCart(BIKE_LIGHT);
    await expect(loggedIn.cartBadge).toHaveText('2');

    await loggedIn.openCart();
    await expect(cartPage.itemNames).toHaveText([BACKPACK, BIKE_LIGHT]);
  });

  test('removing a product from the products page lowers the badge', async ({ loggedIn }) => {
    await loggedIn.addToCart(BACKPACK);
    await loggedIn.addToCart(BIKE_LIGHT);
    await loggedIn.removeFromCart(BACKPACK);
    await expect(loggedIn.cartBadge).toHaveText('1');
  });

  test('removing the last product from the cart page empties the cart', async ({ loggedIn, cartPage }) => {
    await loggedIn.addToCart(BACKPACK);
    await loggedIn.openCart();
    await cartPage.remove(BACKPACK);
    await expect(cartPage.items).toHaveCount(0);
    await expect(loggedIn.cartBadge).toBeHidden();
  });

  test('cart keeps its items after a page reload', async ({ page, loggedIn }) => {
    await loggedIn.addToCart(BACKPACK);
    await page.reload();
    await expect(loggedIn.cartBadge).toHaveText('1');
  });
});
