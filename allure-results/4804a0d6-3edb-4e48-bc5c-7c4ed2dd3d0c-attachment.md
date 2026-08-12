# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api/simple-books.spec.ts >> API - Simple Books Service >> POST /orders - Create order with Token
- Location: tests/api/simple-books.spec.ts:58:7

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 201
Received: 401
```

# Test source

```ts
  1   | import { test, expect, APIRequestContext } from '@playwright/test';
  2   | 
  3   | const API_BASE = 'https://simple-books-api.glitch.me';
  4   | 
  5   | test.describe.serial('API - Simple Books Service', () => {
  6   |   let apiContext: APIRequestContext;
  7   |   let accessToken: string;
  8   |   let orderId: string;
  9   | 
  10  |   test.beforeAll(async ({ playwright }) => {
  11  |     // 1. Create a isolated API context
  12  |     apiContext = await playwright.request.newContext({
  13  |       baseURL: API_BASE,
  14  |       extraHTTPHeaders: {
  15  |         'Content-Type': 'application/json',
  16  |       },
  17  |     });
  18  | 
  19  |     // 2. Generate a unique email every run
  20  |     const randomEmail = `test_user_${Date.now()}_${Math.floor(Math.random() * 10000)}@example.com`;
  21  | 
  22  |     // 3. Register client to obtain token
  23  |     const response = await apiContext.post('/api-clients/', {
  24  |       data: {
  25  |         clientName: 'Playwright Tester',
  26  |         clientEmail: randomEmail,
  27  |       },
  28  |     });
  29  | 
  30  |     // Log error details if client registration fails
  31  |     if (response.status() !== 201) {
  32  |       const errBody = await response.text();
  33  |       console.error(`Registration failed with status ${response.status()}:`, errBody);
  34  |     }
  35  | 
  36  |     expect(response.status()).toBe(201);
  37  | 
  38  |     const body = await response.json();
  39  |     accessToken = body.accessToken;
  40  |     
  41  |     // Safety check to ensure token is populated
  42  |     expect(accessToken).toBeDefined();
  43  |     expect(accessToken.length).toBeGreaterThan(0);
  44  |   });
  45  | 
  46  |   test.afterAll(async () => {
  47  |     await apiContext.dispose();
  48  |   });
  49  | 
  50  |   test('GET /books - Retrieve book list', async () => {
  51  |     const response = await apiContext.get('/books');
  52  |     expect(response.status()).toBe(200);
  53  |     const books = await response.json();
  54  |     expect(Array.isArray(books)).toBe(true);
  55  |     expect(books.length).toBeGreaterThan(0);
  56  |   });
  57  | 
  58  |   test('POST /orders - Create order with Token', async () => {
  59  |     const response = await apiContext.post('/orders', {
  60  |       headers: {
  61  |         Authorization: `Bearer ${accessToken}`,
  62  |       },
  63  |       data: {
  64  |         bookId: 1,
  65  |         customerName: 'Alice Smith',
  66  |       },
  67  |     });
  68  | 
  69  |     // If still failing, output error response body to debug console
  70  |     if (response.status() !== 201) {
  71  |       console.error('POST /orders failed:', await response.text());
  72  |     }
  73  | 
> 74  |     expect(response.status()).toBe(201);
      |                               ^ Error: expect(received).toBe(expected) // Object.is equality
  75  |     const body = await response.json();
  76  |     expect(body.created).toBe(true);
  77  |     expect(body.orderId).toBeDefined();
  78  |     orderId = body.orderId;
  79  |   });
  80  | 
  81  |   test('PATCH /orders/:id - Update customer name on existing order', async () => {
  82  |     const response = await apiContext.patch(`/orders/${orderId}`, {
  83  |       headers: {
  84  |         Authorization: `Bearer ${accessToken}`,
  85  |       },
  86  |       data: {
  87  |         customerName: 'Alice Johnson',
  88  |       },
  89  |     });
  90  | 
  91  |     expect(response.status()).toBe(204);
  92  |   });
  93  | 
  94  |   test('DELETE /orders/:id - Cancel created order', async () => {
  95  |     const response = await apiContext.delete(`/orders/${orderId}`, {
  96  |       headers: {
  97  |         Authorization: `Bearer ${accessToken}`,
  98  |       },
  99  |     });
  100 | 
  101 |     expect(response.status()).toBe(204);
  102 |   });
  103 | });
```