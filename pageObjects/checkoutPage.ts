import type { Locator, Page } from "@playwright/test";
import { HelperBase } from "../helper/helperBase";

export class CheckoutPage extends HelperBase {

    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly postalCode: Locator;
    readonly continueButton: Locator;
    readonly finishButton: Locator;
    readonly backToHomePageButton: Locator;

    constructor(page: Page) {
        super(page);

        this.firstName = page.locator('#first-name');
        this.lastName = page.locator('#last-name');
        this.postalCode = page.locator('#postal-code');
        this.continueButton = page.locator('#continue');
        this.finishButton = page.locator('#finish');
        this.backToHomePageButton = page.locator('#back-to-products');
    }
}