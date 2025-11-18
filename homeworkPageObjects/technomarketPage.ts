import { Locator, Page } from "@playwright/test";
import { HelperBase } from "../helper/helperBase";

export class TechnomarketPage extends HelperBase {

    readonly rejectCookiesButton: Locator;
    readonly searchBox: Locator;
    readonly searchInput: Locator;
    readonly searchButton: Locator;
    readonly itemButton: Locator;
    readonly addToCartButton: Locator;
    readonly cartButton: Locator;
    readonly viewCartButton: Locator;
    readonly proceedToCheckoutButton: Locator;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;

    constructor(page: Page) {
        super(page);

        this.rejectCookiesButton = page.locator('#cdk-overlay-0 > tm-terms-consent > div > div.actions > button.tm-button.secondary-invert');
        this.searchBox = page.locator('#search-box');

        this.searchInput = page.locator('#cdk-overlay-2 > tm-search > form > input[type=search]');
        this.searchButton = page.locator('#cdk-overlay-2 > tm-search > form > button:nth-child(2) > span');

        this.itemButton = page.locator('#main > tm-page > section > div > tm-product-filter > div.filter-body > div.filter-content > tm-product-item:nth-child(1) > a > picture > img');
        
        this.addToCartButton = page.locator('#main > tm-page > section.product_details.product-details > div > div.action > div.price-block > button.tm-button.gi2.add-cart.floatable-target');
        
        this.cartButton = page.locator('#header > div.header-desktop > div.main-links-wrapper > div > button.tm-button.show-cart');
        this.viewCartButton = page.locator('#cdk-overlay-4 > tm-show-cart > app-card > div.card-actions.ng-star-inserted > a');
        
        this.proceedToCheckoutButton = page.locator('#main > tm-cart > section > div > div.summary.ng-star-inserted > tm-cart-summary > button:nth-child(4)');
        
        this.emailInput = page.locator('#username');
        this.passwordInput = page.locator('#current-password');
        this.loginButton = page.locator('#main > tm-login > section > div > div > form > div > button');
    }
}
