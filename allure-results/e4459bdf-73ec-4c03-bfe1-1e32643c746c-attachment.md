# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api/simple-books.spec.ts >> API - Simple Books Service >> POST /orders - Create order with Token
- Location: tests/api/simple-books.spec.ts:46:8

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 201
Received: 401
```

# Test source

```ts
  1  | import { test, expect, APIRequestContext } from '@playwright/test';
  2  | 
  3  | const API_BASE = 'https://simple-books-api.glitch.me';
  4  | 
  5  | test.describe.serial('API - Simple Books Service', () => {
  6  |   let apiContext: APIRequestContext;
  7  |   let accessToken: string;
  8  |   let orderId: string;
  9  | 
  10 |   test.beforeAll(async ({ playwright }) => {
  11 |     // 1. Create a persistent context for this test worker
  12 |     apiContext = await playwright.request.newContext({
  13 |       baseURL: API_BASE,
  14 |       headers: {
  15 |         'Content-Type': 'application/json',
  16 |       },
  17 |     });
  18 | 
  19 |     const uniqueEmail = `qa_user_${Date.now()}_${Math.floor(Math.random() * 10000)}@gmail.com`;
  20 | 
  21 |     // 2. Register API client to obtain the access token
  22 |     const authRes = await apiContext.post('/api-clients/', {
  23 |       data: {
  24 |         clientName: 'Playwright Automation',
  25 |         clientEmail: uniqueEmail,
  26 |       },
  27 |     });
  28 | 
  29 |     expect(authRes.status()).toBe(201);
  30 |     const authData = await authRes.json();
  31 |     accessToken = authData.accessToken;
  32 |   });
  33 | 
  34 |   test.afterAll(async () => {
  35 |     await apiContext?.dispose();
  36 |   });
  37 | 
  38 |   test('GET /books - Retrieve book list', async () => {
  39 |     const response = await apiContext.get('/books');
  40 |     expect(response.status()).toBe(200);
  41 |     const books = await response.json();
  42 |     expect(Array.isArray(books)).toBe(true);
  43 |     expect(books.length).toBeGreaterThan(0);
  44 |   });
  45 | 
  46 |   test.only('POST /orders - Create order with Token', async () => {
  47 |     const response = await apiContext.post('/orders', {
  48 |       headers: {
  49 |         'Authorization': `Bearer ${accessToken}`,
  50 |       },
  51 |       data: {
  52 |         bookId: 1,
  53 |         customerName: 'Alice Smith',
  54 |       },
  55 |     });
  56 | 
  57 |     if (response.status() !== 201) {
  58 |       console.error('POST /orders error:', await response.text());
  59 |     }
  60 | 
> 61 |     expect(response.status()).toBe(201);
     |                               ^ Error: expect(received).toBe(expected) // Object.is equality
  62 |     const body = await response.json();
  63 |     expect(body.created).toBe(true);
  64 |     expect(body.orderId).toBeDefined();
  65 |     orderId = body.orderId;
  66 |   });
  67 | 
  68 |   test('PATCH /orders/:id - Update customer name on existing order', async () => {
  69 |     const response = await apiContext.patch(`/orders/${orderId}`, {
  70 |       headers: {
  71 |         'Authorization': `Bearer ${accessToken}`,
  72 |       },
  73 |       data: {
  74 |         customerName: 'Alice Johnson',
  75 |       },
  76 |     });
  77 | 
  78 |     expect(response.status()).toBe(204);
  79 |   });
  80 | 
  81 |   test('DELETE /orders/:id - Cancel created order', async () => {
  82 |     const response = await apiContext.delete(`/orders/${orderId}`, {
  83 |       headers: {
  84 |         'Authorization': `Bearer ${accessToken}`,
  85 |       },
  86 |     });
  87 | 
  88 |     expect(response.status()).toBe(204);
  89 |   });
  90 | });
```