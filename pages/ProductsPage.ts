import { Page, Locator, expect } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly title: Locator;
  readonly inventoryItems: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('.title');
    this.inventoryItems = page.locator('.inventory_item');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
  }

  async verifyOnPage(): Promise<void> {
    await expect(this.title).toHaveText('Products');
    await this.page.waitForTimeout(1000);
  }

  async addProductToCartByName(productName: string): Promise<void> {
    const product = this.inventoryItems.filter({ hasText: productName });
    await product.locator('button:has-text("Add to cart")').click();
    await this.page.waitForTimeout(1000);
  }

  async getCartCount(): Promise<string> {
    return (await this.cartBadge.textContent()) || '0';
  }

  async goToCart(): Promise<void> {
    await this.cartLink.click();
    await this.page.waitForTimeout(1000);
  }
}