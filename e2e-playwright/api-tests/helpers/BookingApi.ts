import { APIRequestContext, APIResponse } from '@playwright/test';

export type Booking = {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: { checkin: string; checkout: string };
  additionalneeds?: string;
};

// Public demo admin account, listed in the Restful Booker API docs.
export const ADMIN = { username: 'admin', password: 'password123' };

const JSON_HEADERS = { 'Content-Type': 'application/json', Accept: 'application/json' };

export function newBooking(overrides: Partial<Booking> = {}): Booking {
  return {
    firstname: 'Sara',
    lastname: `Adel-${Date.now()}`,
    totalprice: 150,
    depositpaid: true,
    bookingdates: { checkin: '2027-01-10', checkout: '2027-01-12' },
    additionalneeds: 'Breakfast',
    ...overrides,
  };
}

export class BookingApi {
  constructor(private request: APIRequestContext) {}

  auth(username: string, password: string): Promise<APIResponse> {
    return this.request.post('/auth', { headers: JSON_HEADERS, data: { username, password } });
  }

  async token(): Promise<string> {
    const res = await this.auth(ADMIN.username, ADMIN.password);
    const body = await res.json();
    return body.token;
  }

  create(data: object): Promise<APIResponse> {
    return this.request.post('/booking', { headers: JSON_HEADERS, data });
  }

  get(id: number): Promise<APIResponse> {
    return this.request.get(`/booking/${id}`, { headers: { Accept: 'application/json' } });
  }

  update(id: number, data: Booking, token?: string): Promise<APIResponse> {
    return this.request.put(`/booking/${id}`, { headers: this.withToken(token), data });
  }

  partialUpdate(id: number, data: Partial<Booking>, token?: string): Promise<APIResponse> {
    return this.request.patch(`/booking/${id}`, { headers: this.withToken(token), data });
  }

  delete(id: number, token?: string): Promise<APIResponse> {
    return this.request.delete(`/booking/${id}`, { headers: this.withToken(token) });
  }

  private withToken(token?: string) {
    return token ? { ...JSON_HEADERS, Cookie: `token=${token}` } : JSON_HEADERS;
  }
}
