import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ProductsPage } from '../../pages/ProductsPage';

test.describe('UI - Login Scenarios', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigate();
  });

  test('Valid login - standard_user', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await loginPage.login('standard_user', 'secret_sauce');
    await productsPage.verifyOnPage();
  });

  test('Locked out user login attempt', async () => {
    await loginPage.login('locked_out_user', 'secret_sauce');
    await loginPage.verifyErrorMessage('Epic sadface: Sorry, this user has been locked out.');
  });

  test('Invalid password attempt', async () => {
    await loginPage.login('standard_user', 'wrong_password');
    await loginPage.verifyErrorMessage('Epic sadface: Username and password do not match any user in this service');
  });

  test('Empty fields submission', async () => {
    await loginPage.login('', '');
    await loginPage.verifyErrorMessage('Epic sadface: Username is required');
  });
});