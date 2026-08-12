import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ProductsPage } from '../../pages/ProductsPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';

test.describe('UI - End-to-End Product Order', () => {
  const productName = 'Sauce Labs Backpack';

  test('Complete purchase flow for 1 product', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // 1. Login
    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');
    await productsPage.verifyOnPage();

    // 2. Add 1 item to cart
    await productsPage.addProductToCartByName(productName);
    expect(await productsPage.getCartCount()).toBe('1');

    // 3. Navigate to Cart & verify
    await productsPage.goToCart();
    await cartPage.verifyItemInCart(productName);

    // 4. Checkout Step 1 & Step 2
    await cartPage.proceedToCheckout();
    await checkoutPage.fillInformation('Arpit', 'Manuja', '12345');
    await checkoutPage.completeOrder();

    // 5. Verify confirmation
    await checkoutPage.verifyOrderSuccess();
  });
});