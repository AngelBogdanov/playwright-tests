import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
	await page.goto('https://playwright.dev/');

	// Expect a title "to contain" a substring.
	await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
	await page.goto('https://practicesoftwaretesting.com/auth/login/');

	await page.locator('#email').fill('admin@johndoe.com');
	await page.locator('#password').fill('admin');
	await page.locator('body > app-root > div > app-login > div > div > div > form > div.input-group.mb-3 > input').click();
	// await page.locator('css=button:has-text("Login")').click();

	// Click the get started link.
	// await page.getByRole('link', { name: 'Get started' }).click();

	// Expects page to have a heading with the name of Installation.
	// await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();

	// await page.locator('css=#password')
	// await page.locator('path=//*')
});

test('registration form', async ({ page }) => {
	await page.goto('https://practicesoftwaretesting.com/auth/register');

	await page.locator('#first_name').fill('John');
	await page.locator('#last_name').fill('Doe');
	await page.locator('#dob').fill('1990-08-24');
	await page.locator('#street').fill('Ivan Vazov');
	await page.locator('#postal_code').fill('4000');
	await page.locator('#city').fill('Plovdiv');
	await page.locator('#state').fill('Plovdiv');
	await page.locator('#country').selectOption('Bulgaria');
	await page.locator('#phone').fill('1234567890');
	await page.locator('#email').fill('john_doe@gmail.com');
	await page.locator('#password').fill('JohnDoeIsAwesome123#');
	await page.locator('body > app-root > div > app-register > div > div > div > form > div > button').click();
});

test('log in', async ({ page }) => {
	await page.goto('https://www.saucedemo.com/');

	await page.locator('#user-name').fill('standard_user');
	await page.locator('#password').fill('secret_sauce');
	await page.locator('#login-button').click();

	await page.locator('#add-to-cart-sauce-labs-backpack').click();
	await page.locator('#add-to-cart-sauce-labs-fleece-jacket').click();
	await page.locator('#shopping_cart_container > a').click();

	await page.locator('#checkout').click();

	await page.locator('#first-name').fill('John Doe');
	await page.locator('#first-name').fill('John');
	await page.locator('#last-name').fill('Doe');
	await page.locator('#postal-code').fill('123456789');
	await page.locator('#continue').click();

	await page.locator('#finish').click();

	await page.locator('#back-to-products').click();


	// var i: number;
	// for (var i: number = 1; i <= 2; i++) {
	// 	await page.locator('#user-name').fill('standard_user');
	// 	await page.locator('#password').fill('secret_sauce');
	// 	await page.locator('#login-button').click();
	// 	await page.locator('#add-to-cart-sauce-labs-backpack').click();
	// 	await page.locator('#add-to-cart-sauce-labs-fleece-jacket').click();
	// 	await page.locator('#shopping_cart_container > a').click();
	// 	await page.locator('#checkout').click();
	// 	await page.locator('#first-name').fill('John Doe');
	// 	await page.locator('#first-name').fill('John');
	// 	await page.locator('#last-name').fill('Doe');
	// 	await page.locator('#postal-code').fill('123456789');
	// 	await page.locator('#continue').click();
	// 	await page.locator('#finish').click();
	// 	await page.locator('#back-to-products').click();
	// }
});
