# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api/simple-books.spec.ts >> API - Simple Books Service >> POST /orders - Create order with Token
- Location: tests/api/simple-books.spec.ts:17:7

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
  9  |   test('GET /books - Retrieve book list', async ({ request }) => {
  10 |     const response = await request.get(`${API_BASE}/books`);
  11 |     expect(response.status()).toBe(200);
  12 |     const books = await response.json();
  13 |     expect(Array.isArray(books)).toBe(true);
  14 |     expect(books.length).toBeGreaterThan(0);
  15 |   });
  16 | 
  17 |   test('POST /orders - Create order with Token', async ({ request }) => {
  18 |     // 1. Generate a unique client registration per test run to guarantee a valid token
  19 |     const uniqueEmail = `test_user_${Date.now()}_${Math.floor(Math.random() * 10000)}@example.com`;
  20 |     
  21 |     const authResponse = await request.post(`${API_BASE}/api-clients/`, {
  22 |       data: {
  23 |         clientName: 'Playwright Tester',
  24 |         clientEmail: uniqueEmail,
  25 |       },
  26 |     });
  27 | 
  28 |     expect(authResponse.status()).toBe(201);
  29 |     const authData = await authResponse.json();
  30 |     accessToken = authData.accessToken;
  31 | 
  32 |     // 2. Submit Order with the Bearer token
  33 |     const response = await request.post(`${API_BASE}/orders`, {
  34 |       headers: {
  35 |         'Authorization': `Bearer ${accessToken}`,
  36 |         'Content-Type': 'application/json',
  37 |       },
  38 |       data: {
  39 |         bookId: 1,
  40 |         customerName: 'Alice Smith',
  41 |       },
  42 |     });
  43 | 
  44 |     // Output raw error message to console if status is not 201
  45 |     if (response.status() !== 201) {
  46 |       console.log('Error Body:', await response.text());
  47 |     }
  48 | 
> 49 |     expect(response.status()).toBe(201);
     |                               ^ Error: expect(received).toBe(expected) // Object.is equality
  50 |     const body = await response.json();
  51 |     expect(body.created).toBe(true);
  52 |     expect(body.orderId).toBeDefined();
  53 |     orderId = body.orderId;
  54 |   });
  55 | 
  56 |   test('PATCH /orders/:id - Update customer name on existing order', async ({ request }) => {
  57 |     const response = await request.patch(`${API_BASE}/orders/${orderId}`, {
  58 |       headers: {
  59 |         'Authorization': `Bearer ${accessToken}`,
  60 |         'Content-Type': 'application/json',
  61 |       },
  62 |       data: {
  63 |         customerName: 'Alice Johnson',
  64 |       },
  65 |     });
  66 | 
  67 |     expect(response.status()).toBe(204);
  68 |   });
  69 | 
  70 |   test('DELETE /orders/:id - Cancel created order', async ({ request }) => {
  71 |     const response = await request.delete(`${API_BASE}/orders/${orderId}`, {
  72 |       headers: {
  73 |         'Authorization': `Bearer ${accessToken}`,
  74 |       },
  75 |     });
  76 | 
  77 |     expect(response.status()).toBe(204);
  78 |   });
  79 | });
```