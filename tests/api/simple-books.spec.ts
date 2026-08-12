import { test, expect } from '@playwright/test';
test.describe.configure({
  mode: 'serial'
});

const API_BASE = 'https://simple-books-api.click';

test.describe.serial('API - Simple Books Service', () => {
  let accessToken: string;
  let orderId: string;


  test.beforeAll(async ({ request }) => {
    const uniqueEmail = `qa_user_${Date.now()}_${Math.floor(Math.random() * 10000)}@gmail.com`;

    // Register API client to obtain the access token
    const authRes = await request.post(`${API_BASE}/api-clients/`, {
      data: {
        clientName: 'Playwright Automation',
        clientEmail: uniqueEmail,
      },
    });

    expect(authRes.status()).toBe(201);
    const authData = await authRes.json();
    accessToken = authData.accessToken;
    console.log('Access Token:', accessToken);
  });

  test('GET /books - Retrieve book list', async ({ request }) => {
    const response = await request.get(`${API_BASE}/books`);
    expect(response.status()).toBe(200);
    const books = await response.json();
    expect(Array.isArray(books)).toBe(true);
    expect(books.length).toBeGreaterThan(0);
  });

  test('POST /orders - Create order with Token', async ({ request }) => {
    // Access token added directly to request headers
    const response = await request.post(`${API_BASE}/orders`, {
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      data: {
        bookId: 1,
        customerName: 'Alice Smith',
      },
    });

    if (response.status() !== 201) {
      console.error('POST /orders error:', await response.text());
    }

    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.created).toBe(true);
    expect(body.orderId).toBeDefined();
    orderId = body.orderId;
  });

  test('PATCH /orders/:id - Update customer name on existing order', async ({ request }) => {
    const response = await request.patch(`${API_BASE}/orders/${orderId}`, {
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      data: {
        customerName: 'Arpit Manuja',
      },
    });

    expect(response.status()).toBe(204);
  });

  test('DELETE /orders/:id - Cancel created order', async ({ request }) => {
    const response = await request.delete(`${API_BASE}/orders/${orderId}`, {
      headers: {
        'Authorization': `Bearer ${accessToken}`,
      },
    });

    expect(response.status()).toBe(204);
  });
});