import type { Locator, Page } from "@playwright/test";
import { HelperBase } from "../helper/helperBase";

export class CartPage extends HelperBase {

    readonly checkoutButton: Locator;

    constructor(page: Page) {
        super(page);

        this.checkoutButton = page.locator('id=checkout');
    }
}