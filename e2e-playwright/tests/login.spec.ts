import { test, expect } from './fixtures';
import { users, PASSWORD } from '../test-data/users';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('standard user can log in and sees the products page', async ({ page, loginPage, inventoryPage }) => {
    await loginPage.login(users.standard, PASSWORD);
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.title).toHaveText('Products');
    await expect(inventoryPage.items).toHaveCount(6);
  });

  test('wrong password shows an error', async ({ page, loginPage }) => {
    await loginPage.login(users.standard, 'wrong_password');
    await expect(loginPage.error).toContainText('Username and password do not match');
    await expect(page).not.toHaveURL(/inventory/);
  });

  test('locked out user cannot log in', async ({ loginPage }) => {
    await loginPage.login(users.locked, PASSWORD);
    await expect(loginPage.error).toContainText('Sorry, this user has been locked out');
  });

  test('empty username shows a required message', async ({ loginPage }) => {
    await loginPage.login('', PASSWORD);
    await expect(loginPage.error).toContainText('Username is required');
  });

  test('empty password shows a required message', async ({ loginPage }) => {
    await loginPage.login(users.standard, '');
    await expect(loginPage.error).toContainText('Password is required');
  });

  test('products page cannot be opened without logging in', async ({ page, loginPage }) => {
    await page.goto('/inventory.html');
    await expect(loginPage.error).toContainText("You can only access '/inventory.html' when you are logged in");
  });
});
