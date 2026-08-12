# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api/simple-books.spec.ts >> API - Simple Books Service >> POST /orders - Create order with Token
- Location: tests/api/simple-books.spec.ts:48:7

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: true
Received: undefined
```

# Test source

```ts
  1  | import { test, expect, APIRequestContext } from '@playwright/test';
  2  | 
  3  | const API_BASE = 'https://simple-books-api.glitch.me';
  4  | 
  5  | test.describe.serial('API - Simple Books Service', () => {
  6  |   let userContext: APIRequestContext;
  7  |   let orderId: string;
  8  | 
  9  |   test.beforeAll(async ({ playwright }) => {
  10 |     // 1. Create temporary unauthenticated context to register client
  11 |     const initContext = await playwright.request.newContext({ baseURL: API_BASE });
  12 |     const uniqueEmail = `qa_user_${Date.now()}_${Math.floor(Math.random() * 10000)}@gmail.com`;
  13 | 
  14 |     const authRes = await initContext.post('/api-clients/', {
  15 |       data: {
  16 |         clientName: 'Playwright Automation',
  17 |         clientEmail: uniqueEmail,
  18 |       },
  19 |     });
  20 | 
  21 |     expect(authRes.status()).toBe(201);
  22 |     const authData = await authRes.json();
  23 |     const accessToken = authData.accessToken;
  24 |     await initContext.dispose();
  25 | 
  26 |     // 2. Create authenticated context with default Authorization header for ALL subsequent requests
  27 |     userContext = await playwright.request.newContext({
  28 |       baseURL: API_BASE,
  29 |       extraHTTPHeaders: {
  30 |         'Authorization': `Bearer ${accessToken}`,
  31 |         'Content-Type': 'application/json',
  32 |       },
  33 |     });
  34 |   });
  35 | 
  36 |   test.afterAll(async () => {
  37 |     await userContext?.dispose();
  38 |   });
  39 | 
  40 |   test('GET /books - Retrieve book list', async () => {
  41 |     const response = await userContext.get('/books');
  42 |     expect(response.status()).toBe(200);
  43 |     const books = await response.json();
  44 |     expect(Array.isArray(books)).toBe(true);
  45 |     expect(books.length).toBeGreaterThan(0);
  46 |   });
  47 | 
  48 |   test('POST /orders - Create order with Token', async () => {
  49 |     const response = await userContext.post('/orders', {
  50 |       data: {
  51 |         bookId: 1,
  52 |         customerName: 'Alice Smith',
  53 |       },
  54 |     });
  55 | 
  56 |     if (response.status() !== 201) {
  57 |       console.error('POST /orders error:', await response.text());
  58 |     }
  59 | 
  60 |     expect(response.status()).toBe(401);
  61 |     const body = await response.json();
> 62 |     expect(body.created).toBe(true);
     |                          ^ Error: expect(received).toBe(expected) // Object.is equality
  63 |     expect(body.orderId).toBeDefined();
  64 |     orderId = body.orderId;
  65 |   });
  66 | 
  67 |   test('PATCH /orders/:id - Update customer name on existing order', async () => {
  68 |     const response = await userContext.patch(`/orders/${orderId}`, {
  69 |       data: {
  70 |         customerName: 'Alice Johnson',
  71 |       },
  72 |     });
  73 | 
  74 |     expect(response.status()).toBe(204);
  75 |   });
  76 | 
  77 |   test('DELETE /orders/:id - Cancel created order', async () => {
  78 |     const response = await userContext.delete(`/orders/${orderId}`);
  79 |     expect(response.status()).toBe(204);
  80 |   });
  81 | });
```