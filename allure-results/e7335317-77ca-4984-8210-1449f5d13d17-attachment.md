# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui/order.spec.ts >> UI - End-to-End Product Order >> Complete purchase flow for 1 product
- Location: tests/ui/order.spec.ts:10:7

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator:  locator('.complete-header')
Expected: "Thank you for placing your order!"
Received: "Thank you for your order!"
Timeout:  5000ms

Call log:
  - Expect "toHaveText" with timeout 5000ms
  - waiting for locator('.complete-header')
    14 × locator resolved to <h2 class="complete-header" data-test="complete-header">Thank you for your order!</h2>
       - unexpected value "Thank you for your order!"

```

```yaml
- heading "Thank you for your order!" [level=2]
```

# Test source

```ts
  1  | import { Page, Locator, expect } from '@playwright/test';
  2  | 
  3  | export class CheckoutPage {
  4  |   readonly page: Page;
  5  |   readonly firstNameInput: Locator;
  6  |   readonly lastNameInput: Locator;
  7  |   readonly postalCodeInput: Locator;
  8  |   readonly continueButton: Locator;
  9  |   readonly finishButton: Locator;
  10 |   readonly completeHeader: Locator;
  11 | 
  12 |   constructor(page: Page) {
  13 |     this.page = page;
  14 |     this.firstNameInput = page.locator('[data-test="firstName"]');
  15 |     this.lastNameInput = page.locator('[data-test="lastName"]');
  16 |     this.postalCodeInput = page.locator('[data-test="postalCode"]');
  17 |     this.continueButton = page.locator('[data-test="continue"]');
  18 |     this.finishButton = page.locator('[data-test="finish"]');
  19 |     this.completeHeader = page.locator('.complete-header');
  20 |   }
  21 | 
  22 |   async fillInformation(firstName: string, lastName: string, postalCode: string): Promise<void> {
  23 |     await this.firstNameInput.fill(firstName);
  24 |     await this.lastNameInput.fill(lastName);
  25 |     await this.postalCodeInput.fill(postalCode);
  26 |     await this.page.waitForTimeout(1000);
  27 |     await this.continueButton.click();
  28 |     await this.page.waitForTimeout(1000);
  29 |   }
  30 | 
  31 |   async completeOrder(): Promise<void> {
  32 |     await this.finishButton.click();
  33 |     await this.page.waitForTimeout(1000);
  34 |   }
  35 | 
  36 |   async verifyOrderSuccess(): Promise<void> {
> 37 |     await expect(this.completeHeader).toHaveText('Thank you for placing your order!');
     |                                       ^ Error: expect(locator).toHaveText(expected) failed
  38 |     await this.page.waitForTimeout(2000); // Leave open for 2 secs at completion
  39 |   }
  40 | }
```