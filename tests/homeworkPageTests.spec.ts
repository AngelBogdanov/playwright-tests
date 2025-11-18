import { test, expect } from '@playwright/test';
import { UniPage } from '../homeworkPageObjects/uniPage';
import { WikipediaPage } from '../homeworkPageObjects/wikipediaPage';
import { YoutubePage } from '../homeworkPageObjects/youtubePage';
import { TechnomarketPage } from '../homeworkPageObjects/technomarketPage';

const withDelay = async (fn: () => Promise<void>, ms: number = 500 ) => {
    await fn();
    await new Promise(res => setTimeout(res, ms));
}

test('PU Website Test', async ({ page }) => {
    const uniPage = new UniPage(page);
    await page.goto('https://uni-plovdiv.bg/');

    await withDelay(() => uniPage.topMenuLearningButton.click());
    await withDelay(() => uniPage.bachelorButton.click());
    await withDelay(() => uniPage.bulgarianWithSpanishLink.click());
    await withDelay(() => uniPage.gradeFormingLink.click());
});

test('Wikipedia Test', async ({ page }) => {
    const wikipediaPage = new WikipediaPage(page);
    await page.goto('https://wikipedia.org/');

    await withDelay(() => wikipediaPage.searchInput.fill('european union'));
    await withDelay(() => wikipediaPage.searchButton.click());

    await withDelay(() => wikipediaPage.radioButtonEuro.click());

    await withDelay(() => wikipediaPage.firstImage.click());
    await withDelay(() => wikipediaPage.closeImageButton.click());
    await withDelay(() => wikipediaPage.secondImage.click());
    await withDelay(() => wikipediaPage.closeImageButton.click());
    await withDelay(() => wikipediaPage.thirdImage.click());
    await withDelay(() => wikipediaPage.closeImageButton.click());
});

test('YouTube Test', async ({ page }) => {
    const youtubePage = new YoutubePage(page);
    await page.goto('https://youtube.com');

    await withDelay(() => youtubePage.rejectCookiesButton.click());
    await withDelay(() => youtubePage.searchInput.fill('gandalf 10 hours'));
    await withDelay(() => youtubePage.searchButton.click());

    await withDelay(() => youtubePage.firstVideoLink.click());
    await withDelay(() => youtubePage.pauseButton.click());
});

test('Technomarket Test', async ({ page }) => {
    const technomarketPage = new TechnomarketPage(page);
    await page.goto('https://technomarket.bg');

    await withDelay(() => technomarketPage.rejectCookiesButton.click());
    await withDelay(() => technomarketPage.searchBox.click());

    await withDelay(() => technomarketPage.searchInput.fill('слушалки'));
    await withDelay(() => technomarketPage.searchButton.click());

    await withDelay(() => technomarketPage.itemButton.click());

    await withDelay(() => technomarketPage.addToCartButton.click());

    await withDelay(() => technomarketPage.cartButton.click());
    await withDelay(() => technomarketPage.viewCartButton.click());

    await withDelay(() => technomarketPage.proceedToCheckoutButton.click());

    await withDelay(() => technomarketPage.emailInput.fill('john_doe27'));
    await withDelay(() => technomarketPage.passwordInput.fill('123456'));
    await withDelay(() => technomarketPage.loginButton.click());
});
