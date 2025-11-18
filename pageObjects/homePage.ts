import type { Locator, Page } from "@playwright/test";
import { HelperBase } from "../helper/helperBase";

export class HomePage extends HelperBase {

    readonly backpackItemAddToCartButton: Locator;
    readonly cartButton: Locator;

    constructor(page: Page) {
        super(page);

        // this.usernameInput = page.locator('#user-name');

        // this.backpackHeader = page.getByText('Sauce Labs Backpack').or(this.page.getByText('Sauce Labs Bike Light'));

        // this.backpackItemAddToCartButton = page.locator('id=add-to-cart-sauce-labs-backpack');
        this.backpackItemAddToCartButton = page.locator('#add-to-cart-sauce-labs-backpack');
        this.cartButton = page.locator('#shopping_cart_container > a');
    }
}