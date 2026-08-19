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
    this.inventoryItems = page.locator('//button[@id="add-to-cart-sauce-labs-backpack"]/ancestor::div[@class="inventory_item"]');
    this.cartBadge = page.locator('//span[@class="shopping_cart_badge"]');
    this.cartLink = page.locator('//a[@class="shopping_cart_link"]');
  }

  async verifyOnPage(): Promise<void> {
    await expect(this.title).toHaveText('Products');
  }

  async addProductToCartByName(productName: string): Promise<void> {
    const product = this.inventoryItems.filter({ hasText: productName });
    await product.locator('button:has-text("Add to cart")').click();
  }

  async getCartCount(): Promise<string> {
    return (await this.cartBadge.textContent()) || '0';
  }

  async goToCart(): Promise<void> {
    await this.cartLink.click();
  }
}