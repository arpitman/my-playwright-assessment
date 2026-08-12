# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api/simple-books.spec.ts >> API - Simple Books Service >> POST /orders - Create order with Token
- Location: tests/api/simple-books.spec.ts:33:7

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 201
Received: 401
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | const API_BASE = 'https://simple-books-api.glitch.me';
  4  | 
  5  | test.describe.serial('API - Simple Books Service', () => {
  6  |   let accessToken: string;
  7  |   let orderId: string;
  8  | 
  9  |   test.beforeAll(async ({ request }) => {
  10 |     const uniqueEmail = `qa_user_${Date.now()}_${Math.floor(Math.random() * 10000)}@gmail.com`;
  11 | 
  12 |     // Register API client to obtain the access token
  13 |     const authRes = await request.post(`${API_BASE}/api-clients/`, {
  14 |       data: {
  15 |         clientName: 'Playwright Automation',
  16 |         clientEmail: uniqueEmail,
  17 |       },
  18 |     });
  19 | 
  20 |     expect(authRes.status()).toBe(201);
  21 |     const authData = await authRes.json();
  22 |     accessToken = authData.accessToken;
  23 |   });
  24 | 
  25 |   test('GET /books - Retrieve book list', async ({ request }) => {
  26 |     const response = await request.get(`${API_BASE}/books`);
  27 |     expect(response.status()).toBe(200);
  28 |     const books = await response.json();
  29 |     expect(Array.isArray(books)).toBe(true);
  30 |     expect(books.length).toBeGreaterThan(0);
  31 |   });
  32 | 
  33 |   test('POST /orders - Create order with Token', async ({ request }) => {
  34 |     // Access token added directly to request headers
  35 |     const response = await request.post(`${API_BASE}/orders`, {
  36 |       headers: {
  37 |         'Authorization': `Bearer ${accessToken}`,
  38 |         'Content-Type': 'application/json',
  39 |       },
  40 |       data: {
  41 |         bookId: 1,
  42 |         customerName: 'Alice Smith',
  43 |       },
  44 |     });
  45 | 
  46 |     if (response.status() !== 201) {
  47 |       console.error('POST /orders error:', await response.text());
  48 |     }
  49 | 
> 50 |     expect(response.status()).toBe(201);
     |                               ^ Error: expect(received).toBe(expected) // Object.is equality
  51 |     const body = await response.json();
  52 |     expect(body.created).toBe(true);
  53 |     expect(body.orderId).toBeDefined();
  54 |     orderId = body.orderId;
  55 |   });
  56 | 
  57 |   test('PATCH /orders/:id - Update customer name on existing order', async ({ request }) => {
  58 |     const response = await request.patch(`${API_BASE}/orders/${orderId}`, {
  59 |       headers: {
  60 |         'Authorization': `Bearer ${accessToken}`,
  61 |         'Content-Type': 'application/json',
  62 |       },
  63 |       data: {
  64 |         customerName: 'Alice Johnson',
  65 |       },
  66 |     });
  67 | 
  68 |     expect(response.status()).toBe(204);
  69 |   });
  70 | 
  71 |   test('DELETE /orders/:id - Cancel created order', async ({ request }) => {
  72 |     const response = await request.delete(`${API_BASE}/orders/${orderId}`, {
  73 |       headers: {
  74 |         'Authorization': `Bearer ${accessToken}`,
  75 |       },
  76 |     });
  77 | 
  78 |     expect(response.status()).toBe(204);
  79 |   });
  80 | });
```