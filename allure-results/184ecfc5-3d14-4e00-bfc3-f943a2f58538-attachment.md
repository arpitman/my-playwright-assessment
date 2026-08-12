# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api/simple-books.spec.ts >> API - Simple Books Service >> POST /orders - Create order with Token
- Location: tests/api/simple-books.spec.ts:37:7

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 201
Received: 401
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | test.describe.configure({
  3  |   mode: 'serial'
  4  | });
  5  | 
  6  | const API_BASE = 'https://simple-books-api.glitch.me';
  7  | 
  8  | test.describe.serial('API - Simple Books Service', () => {
  9  |   let accessToken: string;
  10 |   let orderId: string;
  11 | 
  12 | 
  13 |   test.beforeAll(async ({ request }) => {
  14 |     const uniqueEmail = `qa_user_${Date.now()}_${Math.floor(Math.random() * 10000)}@gmail.com`;
  15 | 
  16 |     // Register API client to obtain the access token
  17 |     const authRes = await request.post(`${API_BASE}/api-clients/`, {
  18 |       data: {
  19 |         clientName: 'Playwright Automation',
  20 |         clientEmail: uniqueEmail,
  21 |       },
  22 |     });
  23 | 
  24 |     expect(authRes.status()).toBe(201);
  25 |     const authData = await authRes.json();
  26 |     accessToken = authData.accessToken;
  27 |   });
  28 | 
  29 |   test('GET /books - Retrieve book list', async ({ request }) => {
  30 |     const response = await request.get(`${API_BASE}/books`);
  31 |     expect(response.status()).toBe(200);
  32 |     const books = await response.json();
  33 |     expect(Array.isArray(books)).toBe(true);
  34 |     expect(books.length).toBeGreaterThan(0);
  35 |   });
  36 | 
  37 |   test('POST /orders - Create order with Token', async ({ request }) => {
  38 |     // Access token added directly to request headers
  39 |     const response = await request.post(`${API_BASE}/orders`, {
  40 |       headers: {
  41 |         'Authorization': `Bearer ${accessToken}`,
  42 |         'Content-Type': 'application/json',
  43 |       },
  44 |       data: {
  45 |         bookId: 1,
  46 |         customerName: 'Alice Smith',
  47 |       },
  48 |     });
  49 | 
  50 |     if (response.status() !== 201) {
  51 |       console.error('POST /orders error:', await response.text());
  52 |     }
  53 | 
> 54 |     expect(response.status()).toBe(201);
     |                               ^ Error: expect(received).toBe(expected) // Object.is equality
  55 |     const body = await response.json();
  56 |     expect(body.created).toBe(true);
  57 |     expect(body.orderId).toBeDefined();
  58 |     orderId = body.orderId;
  59 |   });
  60 | 
  61 |   test('PATCH /orders/:id - Update customer name on existing order', async ({ request }) => {
  62 |     const response = await request.patch(`${API_BASE}/orders/${orderId}`, {
  63 |       headers: {
  64 |         'Authorization': `Bearer ${accessToken}`,
  65 |         'Content-Type': 'application/json',
  66 |       },
  67 |       data: {
  68 |         customerName: 'Alice Johnson',
  69 |       },
  70 |     });
  71 | 
  72 |     expect(response.status()).toBe(204);
  73 |   });
  74 | 
  75 |   test('DELETE /orders/:id - Cancel created order', async ({ request }) => {
  76 |     const response = await request.delete(`${API_BASE}/orders/${orderId}`, {
  77 |       headers: {
  78 |         'Authorization': `Bearer ${accessToken}`,
  79 |       },
  80 |     });
  81 | 
  82 |     expect(response.status()).toBe(204);
  83 |   });
  84 | });
```