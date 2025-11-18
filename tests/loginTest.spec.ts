import { test, expect } from '@playwright/test';
import { LoginPage } from '../pageObjects/loginPage';
import { HomePage } from '../pageObjects/homePage';
import { CartPage } from '../pageObjects/cartPage';
import { CheckoutPage } from '../pageObjects/checkoutPage';

test('login test', async ({ page }) => {
    //  await page.goto('/');

    await page.goto('https://www.saucedemo.com/');

    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.usernameInput.fill('standard_user');
    await loginPage.passwordInput.fill('secret_sauce');
    await loginPage.loginButton.click();

    await homePage.backpackItemAddToCartButton.click();
    await homePage.cartButton.click();

    await cartPage.checkoutButton.click();

    await checkoutPage.firstName.fill('John');
    await checkoutPage.lastName.fill('Doe');
    await checkoutPage.postalCode.fill('123456789');
    await checkoutPage.continueButton.click();
    await checkoutPage.finishButton.click();
    await checkoutPage.backToHomePageButton.click();
});

// test.afterEach(async ({ page } =>
//     await page.close();
// ));