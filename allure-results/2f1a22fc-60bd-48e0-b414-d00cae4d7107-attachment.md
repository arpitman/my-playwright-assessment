# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api/simple-books.spec.ts >> API - Simple Books Service >> POST /orders - Create order with Token
- Location: tests/api/simple-books.spec.ts:38:7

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
  27 |     console.log('Access Token:', accessToken);
  28 |   });
  29 | 
  30 |   test.skip('GET /books - Retrieve book list', async ({ request }) => {
  31 |     const response = await request.get(`${API_BASE}/books`);
  32 |     expect(response.status()).toBe(200);
  33 |     const books = await response.json();
  34 |     expect(Array.isArray(books)).toBe(true);
  35 |     expect(books.length).toBeGreaterThan(0);
  36 |   });
  37 | 
  38 |   test('POST /orders - Create order with Token', async ({ request }) => {
  39 |     // Access token added directly to request headers
  40 |      
  41 |   const response = await request.post(
  42 |     `${API_BASE}/orders`,
  43 |     {
  44 |       headers: {
  45 |         Authorization: `Bearer ${accessToken}`
  46 |       },
  47 |       data: {
  48 |         bookId: 1,
  49 |         customerName: 'Mohd Aamir'
  50 |       }
  51 |     }
  52 |   );
  53 |  
> 54 |   expect(response.status()).toBe(201);
     |                             ^ Error: expect(received).toBe(expected) // Object.is equality
  55 |  
  56 |   const responseBody = await response.json();
  57 |  
  58 |   console.log('POST Order Response:');
  59 |   console.log(JSON.stringify(responseBody, null, 2));
  60 |  
  61 |   // Store order ID for PATCH and DELETE
  62 |   orderId = responseBody.orderId;
  63 |  
  64 |   expect(orderId).toBeTruthy();
  65 |  
  66 |   console.log(`Order ${orderId} created successfully`);
  67 | });
  68 | 
  69 | 
  70 |   test.skip('PATCH /orders/:id - Update customer name on existing order', async ({ request }) => {
  71 |     const response = await request.patch(`${API_BASE}/orders/${orderId}`, {
  72 |       headers: {
  73 |         'Authorization': `Bearer ${accessToken}`,
  74 |         'Content-Type': 'application/json',
  75 |       },
  76 |       data: {
  77 |         customerName: 'Alice Johnson',
  78 |       },
  79 |     });
  80 | 
  81 |     expect(response.status()).toBe(204);
  82 |   });
  83 | 
  84 |   test.skip('DELETE /orders/:id - Cancel created order', async ({ request }) => {
  85 |     const response = await request.delete(`${API_BASE}/orders/${orderId}`, {
  86 |       headers: {
  87 |         'Authorization': `Bearer ${accessToken}`,
  88 |       },
  89 |     });
  90 | 
  91 |     expect(response.status()).toBe(204);
  92 |   });
  93 | });
```