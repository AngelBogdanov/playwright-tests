import type { Locator, Page } from "@playwright/test";
import { HelperBase } from "../helper/helperBase";

export class LoginPage extends HelperBase {

    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;

    constructor(page: Page) {
        super(page);

        // this.usernameInput = page.locator('id=user-name');
        this.usernameInput = page.locator('#user-name');
        this.passwordInput = page.locator('#password');
        this.loginButton = page.locator('#login-button');
    }
}