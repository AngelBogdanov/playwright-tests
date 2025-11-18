import { test, expect } from '@playwright/test';
import { LoginPage } from '../pageObjects/loginPage';
import { HomePage } from '../pageObjects/homePage';
import { CartPage } from '../pageObjects/cartPage';
import { CheckoutPage } from '../pageObjects/checkoutPage';

//const delay = (ms: number) => new Promise(res => setTimeout(res, ms));
// To delay just put await delay(1000);

const withDelay = async (fn: () => Promise<void>, ms: number = 300) => {
    await fn();
    await new Promise(res => setTimeout(res, ms));
};

test('login test', async ({ page }) => {
    //  await page.goto('/');

    const loops = 3; // <-- Change this number to control how many times it repeats

    for (let i = 1; i <= loops; i++) {
        console.log(`🔁 Starting iteration ${i}/${loops}`);

        await page.goto('https://www.saucedemo.com/');

        const loginPage = new LoginPage(page);
        const homePage = new HomePage(page);
        const cartPage = new CartPage(page);
        const checkoutPage = new CheckoutPage(page);

        await withDelay(() => loginPage.usernameInput.fill('standard_user'));
        await withDelay(() => loginPage.passwordInput.fill('secret_sauce'));
        await withDelay(() => loginPage.loginButton.click());

        await withDelay(() => homePage.backpackItemAddToCartButton.click());
        await withDelay(() => homePage.cartButton.click());

        await withDelay(() => cartPage.checkoutButton.click());

        await withDelay(() => checkoutPage.firstName.fill('John'));
        await withDelay(() => checkoutPage.lastName.fill('Doe'));
        await withDelay(() => checkoutPage.postalCode.fill('123456789'));
        await withDelay(() => checkoutPage.continueButton.click());
        await withDelay(() => checkoutPage.finishButton.click());
        await withDelay(() => checkoutPage.backToHomePageButton.click());

        console.log(`✅ Finished iteration ${i}/${loops}`);
    }
});

// test.afterEach(async ({ page } =>
//     await page.close();
// ));