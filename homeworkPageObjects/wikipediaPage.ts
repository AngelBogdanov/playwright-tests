import type { Locator, Page } from '@playwright/test';
import { HelperBase } from '../helper/helperBase';

export class WikipediaPage extends HelperBase {

    readonly searchInput: Locator;
    readonly searchButton: Locator;
    readonly radioButtonEuro: Locator;
    readonly firstImage: Locator;
    readonly closeImageButton: Locator;
    readonly secondImage: Locator;
    readonly thirdImage: Locator;

    constructor(page: Page) {
        super(page);

        this.searchInput = page.locator('#searchInput');
        this.searchButton = page.locator('#search-form > fieldset > button > i');
        this.radioButtonEuro = page.locator('#mw-content-text > div.mw-content-ltr.mw-parser-output > table.infobox.ib-country.vcard > tbody > tr:nth-child(5) > td > div.switcher-container > label:nth-child(5) > input[type=radio]');
        this.firstImage = page.locator('#mw-content-text > div.mw-content-ltr.mw-parser-output > figure:nth-child(224) > a > img');
        this.closeImageButton = page.locator('body > div.mw-mmv-wrapper > div > div.mw-mmv-pre-image.mw-no-invert > button.cdx-button.cdx-button--icon-only.mw-mmv-button.mw-mmv-close > span');
        this.secondImage = page.locator('#mw-content-text > div.mw-content-ltr.mw-parser-output > figure:nth-child(185) > a > img');
        this.thirdImage = page.locator('#mw-content-text > div.mw-content-ltr.mw-parser-output > figure:nth-child(148) > a > img');
    }
}