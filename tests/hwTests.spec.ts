import { test, expect } from '@playwright/test';

const withDelay = async (fn: () => Promise<void>, ms: number = 1000 ) => {
    await fn();
    await new Promise(res => setTimeout(res, ms));
};

test('PU Website Test', async ({ page }) => {
    // await page.goto('https://fmi-plovdiv.org/index.jsp?ln=1&id=1');
    await page.goto('https://uni-plovdiv.bg/');

    await withDelay(() => page.locator('#top-menu > ul > li:nth-child(5) > a').click());    
    await withDelay(() => page.locator('#mainContainer > div.container.mainContent > div.row > div.col-sm-9.pagesContainer > div > div > main > ul > li:nth-child(1) > a').click());    
    await withDelay(() => page.locator('#mainContainer > div.container.mainContent > div.row > div.col-sm-9.pagesContainer > div > div > main > ul:nth-child(15) > li:nth-child(15) > span > a').click());    
    await withDelay(() => page.locator('#mainContainer > div.container.mainContent > div.row > div.col-sm-9.pagesContainer > div > div > main > div > p:nth-child(6) > span > a').click());    
});

test('Wikipedia Test', async ({ page }) => {
    await page.goto('https://wikipedia.org/');

    await withDelay(() => page.locator('#searchInput').fill('european union'));
    await withDelay(() => page.locator('#search-form > fieldset > button > i').click());
    await withDelay(() => page.locator('#mw-content-text > div.mw-content-ltr.mw-parser-output > table.infobox.ib-country.vcard > tbody > tr:nth-child(5) > td > div.switcher-container > label:nth-child(5) > input[type=radio]').click());
    await withDelay(() => page.locator('#mw-content-text > div.mw-content-ltr.mw-parser-output > figure:nth-child(224) > a > img').click());
    await withDelay(() => page.locator('body > div.mw-mmv-wrapper > div > div.mw-mmv-pre-image.mw-no-invert > button.cdx-button.cdx-button--icon-only.mw-mmv-button.mw-mmv-close > span').click());
    await withDelay(() => page.locator('#mw-content-text > div.mw-content-ltr.mw-parser-output > figure:nth-child(185) > a > img').click());
    await withDelay(() => page.locator('body > div.mw-mmv-wrapper > div > div.mw-mmv-pre-image.mw-no-invert > button.cdx-button.cdx-button--icon-only.mw-mmv-button.mw-mmv-close > span').click());
    await withDelay(() => page.locator('#mw-content-text > div.mw-content-ltr.mw-parser-output > figure:nth-child(148) > a > img').click());
    await withDelay(() => page.locator('body > div.mw-mmv-wrapper > div > div.mw-mmv-pre-image.mw-no-invert > button.cdx-button.cdx-button--icon-only.mw-mmv-button.mw-mmv-close > span').click());
});

test('YouTube Test', async ({ page }) => {
    await page.goto('https://youtube.com');

    // Search
    await withDelay(() => page.locator('#content > div.body.style-scope.ytd-consent-bump-v2-lightbox > div.eom-buttons.style-scope.ytd-consent-bump-v2-lightbox > div:nth-child(1) > ytd-button-renderer:nth-child(1) > yt-button-shape > button > yt-touch-feedback-shape > div.yt-spec-touch-feedback-shape__fill').click());
    await withDelay(() => page.locator('#center > yt-searchbox > div.ytSearchboxComponentInputBox > form > input').fill('gandalf 10 hours'));
    await withDelay(() => page.locator('#center > yt-searchbox > button').click());

    // Click on video
    // await page.locator('#inline-preview-player > div.html5-video-container > video').click();
    // await page.locator('#inline-preview-player > div.html5-video-container > video').click();
    // await page.locator('#contents > ytd-video-renderer:nth-child(1) > div > ytd-thumbnail > a > yt-image > img').click();
    await withDelay(() => page.locator('#contents > ytd-video-renderer:nth-child(1) > div > ytd-thumbnail > a > yt-image > img').click());
    await withDelay(() => page.locator('#movie_player > div.ytp-chrome-bottom > div.ytp-chrome-controls > div.ytp-left-controls > button').click());
});

test('Technomarket Test', async ({ page }) => { 
    await page.goto('https://technomarket.bg');

    await withDelay(() => page.locator('#search-box').click());
    await withDelay(() => page.locator('#cdk-overlay-1 > tm-search > form > input[type=search]').fill('слушалки'));
    await withDelay(() => page.locator('#cdk-overlay-1 > tm-search > form > button:nth-child(2) > span').click());
    await withDelay(() => page.locator('#main > tm-page > section > div > tm-product-filter > div.facets > div:nth-child(2) > div > a:nth-child(1)').click());
    await withDelay(() => page.locator('#main > tm-page > section > div > tm-product-filter > div.filter-body > div.filter-content > tm-product-item:nth-child(4) > div.overview > a > span.type').click());
    await withDelay(() => page.locator('#main > tm-page > section.product_details.product-details > div > div.action > div.price-block > button.tm-button.gi2.add-cart.floatable-target > span.button-text').click());
    await withDelay(() => page.locator('#header > div.header-desktop > div.main-links-wrapper > div > button.tm-button.show-cart > span.button-text').click());
    await withDelay(() => page.locator('#cdk-overlay-3 > tm-show-cart > app-card > div.card-actions.ng-star-inserted > a > span.button-text').click());
    await withDelay(() => page.locator('#main > tm-cart > section > div > div.summary.ng-star-inserted > tm-cart-summary > button:nth-child(4) > span').click());
    await withDelay(() => page.locator('#username').fill('john_doe27'));
    await withDelay(() => page.locator('#current-password').fill('123456'));
    await withDelay(() => page.locator('#main > tm-login > section > div > div > form > div > button').click());
});