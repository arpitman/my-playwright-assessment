# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api/simple-books.spec.ts >> API - Simple Books Service >> PATCH /orders/:id - Update customer name on existing order
- Location: tests/api/simple-books.spec.ts:48:7

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 204
Received: 401
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | const API_BASE = 'https://simple-books-api.glitch.me';
  4  | 
  5  | test.describe('API - Simple Books Service', () => {
  6  |   let accessToken: string;
  7  |   let orderId: string;
  8  | 
  9  |   test.beforeAll(async ({ request }) => {
  10 |     // Authentication / Token Generation setup
  11 |     const response = await request.post(`${API_BASE}/api-clients/`, {
  12 |       data: {
  13 |         clientName: 'Automation Tester',
  14 |         clientEmail: `test_${Date.now()}@example.com`,
  15 |       },
  16 |     });
  17 |     expect(response.status()).toBe(201);
  18 |     const body = await response.json();
  19 |     accessToken = body.accessToken;
  20 |   });
  21 | 
  22 |   test('GET /books - Retrieve book list', async ({ request }) => {
  23 |     const response = await request.get(`${API_BASE}/books`);
  24 |     expect(response.status()).toBe(200);
  25 |     const books = await response.json();
  26 |     expect(Array.isArray(books)).toBe(true);
  27 |     expect(books.length).toBeGreaterThan(0);
  28 |   });
  29 | 
  30 |   test('POST /orders - Create order with Token', async ({ request }) => {
  31 |     const response = await request.post(`${API_BASE}/orders`, {
  32 |       headers: {
  33 |         Authorization: `Bearer ${accessToken}`,
  34 |       },
  35 |       data: {
  36 |         bookId: 1,
  37 |         customerName: 'Alice Smith',
  38 |       },
  39 |     });
  40 | 
  41 |     expect(response.status()).toBe(201);
  42 |     const body = await response.json();
  43 |     expect(body.created).toBe(true);
  44 |     expect(body.orderId).toBeDefined();
  45 |     orderId = body.orderId;
  46 |   });
  47 | 
  48 |   test('PATCH /orders/:id - Update customer name on existing order', async ({ request }) => {
  49 |     const response = await request.patch(`${API_BASE}/orders/${orderId}`, {
  50 |       headers: {
  51 |         Authorization: `Bearer ${accessToken}`,
  52 |       },
  53 |       data: {
  54 |         customerName: 'Alice Johnson',
  55 |       },
  56 |     });
  57 | 
> 58 |     expect(response.status()).toBe(204);
     |                               ^ Error: expect(received).toBe(expected) // Object.is equality
  59 |   });
  60 | 
  61 |   test('DELETE /orders/:id - Cancel created order', async ({ request }) => {
  62 |     const response = await request.delete(`${API_BASE}/orders/${orderId}`, {
  63 |       headers: {
  64 |         Authorization: `Bearer ${accessToken}`,
  65 |       },
  66 |     });
  67 | 
  68 |     expect(response.status()).toBe(204);
  69 |   });
  70 | });
```