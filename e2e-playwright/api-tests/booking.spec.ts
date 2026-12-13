import { test, expect } from '@playwright/test';
import { BookingApi, newBooking } from './helpers/BookingApi';

test.describe('Booking', () => {
  let api: BookingApi;

  test.beforeEach(({ request }) => {
    api = new BookingApi(request);
  });

  test('create a booking returns an id and the same data', async () => {
    const booking = newBooking();
    const res = await api.create(booking);

    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.bookingid).toBeGreaterThan(0);
    expect(body.booking).toEqual(booking);
  });

  test('read a booking by id', async () => {
    const booking = newBooking();
    const { bookingid } = await (await api.create(booking)).json();

    const res = await api.get(bookingid);
    expect(res.status()).toBe(200);
    expect(await res.json()).toEqual(booking);
  });

  test('update a booking with a token', async () => {
    const { bookingid } = await (await api.create(newBooking())).json();
    const token = await api.token();
    const changed = newBooking({ firstname: 'Mona', totalprice: 300, depositpaid: false });

    const res = await api.update(bookingid, changed, token);
    expect(res.status()).toBe(200);
    expect(await res.json()).toEqual(changed);

    // Read it again to be sure the change was saved
    expect(await (await api.get(bookingid)).json()).toEqual(changed);
  });

  test('partial update changes only the sent fields', async () => {
    const booking = newBooking();
    const { bookingid } = await (await api.create(booking)).json();
    const token = await api.token();

    const res = await api.partialUpdate(bookingid, { totalprice: 99 }, token);
    expect(res.status()).toBe(200);
    expect(await res.json()).toEqual({ ...booking, totalprice: 99 });
  });

  test('update without a token is refused with 403', async () => {
    const booking = newBooking();
    const { bookingid } = await (await api.create(booking)).json();

    const res = await api.update(bookingid, newBooking({ firstname: 'Hacker' }));
    expect(res.status()).toBe(403);

    // The booking is unchanged
    expect(await (await api.get(bookingid)).json()).toEqual(booking);
  });

  test('delete a booking, then it returns 404', async () => {
    const { bookingid } = await (await api.create(newBooking())).json();
    const token = await api.token();

    const res = await api.delete(bookingid, token);
    expect(res.status()).toBe(201); // the API answers 201 Created on delete

    expect((await api.get(bookingid)).status()).toBe(404);
  });

  test('a booking id that does not exist returns 404', async () => {
    const res = await api.get(999999999);
    expect(res.status()).toBe(404);
  });

  test('a booking without a first name should be rejected with 400', async () => {
    test.fail(true, 'Known bug: the API crashes with 500 instead of a 400 validation error');
    const { firstname, ...noFirstName } = newBooking();

    const res = await api.create(noFirstName);
    expect(res.status()).toBe(400);
  });
});
