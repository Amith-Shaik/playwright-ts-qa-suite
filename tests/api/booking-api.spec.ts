import { test, expect } from '@playwright/test';

const API_BASE = 'https://restful-booker.herokuapp.com';

test.describe('REST API Integration & SLA Validation Suite', () => {
  test('@smoke @api GET /booking returns 200 within 3s SLA and valid IDs', async ({ request }) => {
    const start = Date.now();
    const response = await request.get(`${API_BASE}/booking`);
    const elapsedMs = Date.now() - start;

    expect(response.status()).toBe(200);
    expect(elapsedMs).toBeLessThan(3000);

    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);
    expect(typeof body[0].bookingid).toBe('number');
  });

  test('@regression @api POST -> GET -> DELETE booking CRUD integration flow', async ({ request }) => {
    // 1. Authenticate and obtain token
    const authRes = await request.post(`${API_BASE}/auth`, {
      data: { username: 'admin', password: 'password123' },
    });
    expect(authRes.status()).toBe(200);
    const { token } = await authRes.json();
    expect(token).toMatch(/^[a-zA-Z0-9]+$/);

    // 2. Create booking and validate JSON schema fields
    const createRes = await request.post(`${API_BASE}/booking`, {
      data: {
        firstname: 'Amith',
        lastname: 'Shaik',
        totalprice: 150,
        depositpaid: true,
        bookingdates: { checkin: '2026-12-10', checkout: '2026-12-15' },
        additionalneeds: 'Breakfast',
      },
    });
    expect(createRes.status()).toBe(200);
    const created = await createRes.json();
    expect(typeof created.bookingid).toBe('number');
    expect(created.booking.firstname).toBe('Amith');
    expect(created.booking.bookingdates.checkin).toMatch(/^\d{4}-\d{2}-\d{2}$/);

    // 3. Verify created booking via GET
    const getRes = await request.get(`${API_BASE}/booking/${created.bookingid}`);
    expect(getRes.status()).toBe(200);
    const fetched = await getRes.json();
    expect(fetched.lastname).toBe('Shaik');

    // 4. Delete booking and confirm 404 on subsequent GET
    const deleteRes = await request.delete(`${API_BASE}/booking/${created.bookingid}`, {
      headers: { Cookie: `token=${token}` },
    });
    expect([200, 201]).toContain(deleteRes.status());

    const verifyDeleted = await request.get(`${API_BASE}/booking/${created.bookingid}`);
    expect(verifyDeleted.status()).toBe(404);
  });

  test('@regression @api GET non-existent booking returns 404 negative edge case', async ({ request }) => {
    const response = await request.get(`${API_BASE}/booking/999999999`);
    expect(response.status()).toBe(404);
  });
});
