import { test, expect } from '@playwright/test';
import { BookingApi, ADMIN } from './helpers/BookingApi';

test.describe('Auth', () => {
  test('valid admin login returns a token', async ({ request }) => {
    const api = new BookingApi(request);
    const res = await api.auth(ADMIN.username, ADMIN.password);

    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.token).toMatch(/^\w{10,}$/);
  });

  test('wrong password returns a "Bad credentials" reason and no token', async ({ request }) => {
    const api = new BookingApi(request);
    const res = await api.auth(ADMIN.username, 'wrong_password');

    const body = await res.json();
    expect(body.reason).toBe('Bad credentials');
    expect(body.token).toBeUndefined();
  });

  test('wrong password should return 401', async ({ request }) => {
    test.fail(true, 'Known bug: the API answers 200 OK for bad credentials');
    const api = new BookingApi(request);
    const res = await api.auth(ADMIN.username, 'wrong_password');

    expect(res.status()).toBe(401);
  });
});
