import { Page, Locator, expect } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly completeHeader: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.completeHeader = page.locator('.complete-header');
  }

  async fillInformation(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
    await this.page.waitForTimeout(1000);
    await this.continueButton.click();
    await this.page.waitForTimeout(1000);
  }

  async completeOrder(): Promise<void> {
    await this.finishButton.click();
    await this.page.waitForTimeout(1000);
  }

  async verifyOrderSuccess(): Promise<void> {
    await expect(this.completeHeader).toHaveText('Thank you for your order!');
    await this.page.waitForTimeout(2000); // Leave open for 2 secs at completion
  }
}