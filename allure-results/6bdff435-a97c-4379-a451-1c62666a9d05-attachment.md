# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api/simple-books.spec.ts >> API - Simple Books Service >> POST /orders - Create order with Token
- Location: tests/api/simple-books.spec.ts:47:7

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
  5  | // Run API tests sequentially to maintain token and order lifecycle
  6  | test.describe.serial('API - Simple Books Service', () => {
  7  |   let apiContext: APIRequestContext;
  8  |   let accessToken: string;
  9  |   let orderId: string;
  10 | 
  11 |   test.beforeAll(async ({ playwright }) => {
  12 |     // Create an isolated request context for API calls
  13 |     apiContext = await playwright.request.newContext({
  14 |       baseURL: API_BASE,
  15 |       extraHTTPHeaders: {
  16 |         'Content-Type': 'application/json',
  17 |       },
  18 |     });
  19 | 
  20 |     // ... rest of setup
  21 | 
  22 |     // Register client to retrieve access token
  23 |     const response = await apiContext.post('/api-clients/', {
  24 |       data: {
  25 |         clientName: 'Automation Tester',
  26 |         clientEmail: `test_${Date.now()}_${Math.floor(Math.random() * 1000)}@example.com`,
  27 |       },
  28 |     });
  29 | 
  30 |     expect(response.status()).toBe(201);
  31 |     const body = await response.json();
  32 |     accessToken = body.accessToken;
  33 |   });
  34 | 
  35 |   test.afterAll(async () => {
  36 |     await apiContext.dispose();
  37 |   });
  38 | 
  39 |   test('GET /books - Retrieve book list', async () => {
  40 |     const response = await apiContext.get('/books');
  41 |     expect(response.status()).toBe(200);
  42 |     const books = await response.json();
  43 |     expect(Array.isArray(books)).toBe(true);
  44 |     expect(books.length).toBeGreaterThan(0);
  45 |   });
  46 | 
  47 |   test('POST /orders - Create order with Token', async () => {
  48 |     const response = await apiContext.post('/orders', {
  49 |       headers: {
  50 |         Authorization: `Bearer ${accessToken}`,
  51 |       },
  52 |       data: {
  53 |         bookId: 1,
  54 |         customerName: 'Alice Smith',
  55 |       },
  56 |     });
  57 | 
> 58 |     expect(response.status()).toBe(201);
     |                               ^ Error: expect(received).toBe(expected) // Object.is equality
  59 |     const body = await response.json();
  60 |     expect(body.created).toBe(true);
  61 |     expect(body.orderId).toBeDefined();
  62 |     orderId = body.orderId;
  63 |   });
  64 | 
  65 |   test('PATCH /orders/:id - Update customer name on existing order', async () => {
  66 |     const response = await apiContext.patch(`/orders/${orderId}`, {
  67 |       headers: {
  68 |         Authorization: `Bearer ${accessToken}`,
  69 |       },
  70 |       data: {
  71 |         customerName: 'Alice Johnson',
  72 |       },
  73 |     });
  74 | 
  75 |     expect(response.status()).toBe(204);
  76 |   });
  77 | 
  78 |   test('DELETE /orders/:id - Cancel created order', async () => {
  79 |     const response = await apiContext.delete(`/orders/${orderId}`, {
  80 |       headers: {
  81 |         Authorization: `Bearer ${accessToken}`,
  82 |       },
  83 |     });
  84 | 
  85 |     expect(response.status()).toBe(204);
  86 |   });
  87 | });
```