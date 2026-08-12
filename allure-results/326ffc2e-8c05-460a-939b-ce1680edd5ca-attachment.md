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
  10 |   // Helper function to ensure each worker context gets a valid token
  11 |   async function getAuthToken(requestContext: APIRequestContext): Promise<string> {
  12 |     const randomEmail = `test_user_${Date.now()}_${Math.floor(Math.random() * 10000)}@example.com`;
  13 |     const response = await requestContext.post('/api-clients/', {
  14 |       data: {
  15 |         clientName: 'Playwright Tester',
  16 |         clientEmail: randomEmail,
  17 |       },
  18 |     });
  19 | 
  20 |     if (response.status() !== 201) {
  21 |       console.error('Client registration failed:', await response.text());
  22 |     }
  23 | 
  24 |     expect(response.status()).toBe(201);
  25 |     const body = await response.json();
  26 |     return body.accessToken;
  27 |   }
  28 | 
  29 |   test.beforeEach(async ({ playwright }) => {
  30 |     if (!apiContext) {
  31 |       apiContext = await playwright.request.newContext({
  32 |         baseURL: API_BASE,
  33 |         extraHTTPHeaders: {
  34 |           'Content-Type': 'application/json',
  35 |         },
  36 |       });
  37 |     }
  38 |   });
  39 | 
  40 |   test('GET /books - Retrieve book list', async () => {
  41 |     const response = await apiContext.get('/books');
  42 |     expect(response.status()).toBe(200);
  43 |     const books = await response.json();
  44 |     expect(Array.isArray(books)).toBe(true);
  45 |     expect(books.length).toBeGreaterThan(0);
  46 |   });
  47 | 
  48 |   test('POST /orders - Create order with Token', async () => {
  49 |     // Generate token per worker instance
  50 |     if (!accessToken) {
  51 |       accessToken = await getAuthToken(apiContext);
  52 |     }
  53 | 
  54 |     const response = await apiContext.post('/orders', {
  55 |       headers: {
  56 |         Authorization: `Bearer ${accessToken}`,
  57 |       },
  58 |       data: {
  59 |         bookId: 1,
  60 |         customerName: 'Alice Smith',
  61 |       },
  62 |     });
  63 | 
  64 |     if (response.status() !== 201) {
  65 |       console.error('POST /orders error details:', await response.text());
  66 |     }
  67 | 
> 68 |     expect(response.status()).toBe(201);
     |                               ^ Error: expect(received).toBe(expected) // Object.is equality
  69 |     const body = await response.json();
  70 |     expect(body.created).toBe(true);
  71 |     expect(body.orderId).toBeDefined();
  72 |     orderId = body.orderId;
  73 |   });
  74 | 
  75 |   test('PATCH /orders/:id - Update customer name on existing order', async () => {
  76 |     const response = await apiContext.patch(`/orders/${orderId}`, {
  77 |       headers: {
  78 |         Authorization: `Bearer ${accessToken}`,
  79 |       },
  80 |       data: {
  81 |         customerName: 'Alice Johnson',
  82 |       },
  83 |     });
  84 | 
  85 |     expect(response.status()).toBe(204);
  86 |   });
  87 | 
  88 |   test('DELETE /orders/:id - Cancel created order', async () => {
  89 |     const response = await apiContext.delete(`/orders/${orderId}`, {
  90 |       headers: {
  91 |         Authorization: `Bearer ${accessToken}`,
  92 |       },
  93 |     });
  94 | 
  95 |     expect(response.status()).toBe(204);
  96 |   });
  97 | });
```