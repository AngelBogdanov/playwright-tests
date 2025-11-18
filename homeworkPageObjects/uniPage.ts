import type { Locator, Page } from "@playwright/test";
import { HelperBase } from "../helper/helperBase";

export class UniPage extends HelperBase {

    readonly topMenuLearningButton: Locator;
    readonly bachelorButton: Locator;
    readonly bulgarianWithSpanishLink: Locator;
    readonly gradeFormingLink: Locator;

    constructor(page: Page) {
        super(page);

        this.topMenuLearningButton = page.locator('#top-menu > ul > li:nth-child(5) > a');
        this.bachelorButton = page.locator('#mainContainer > div.container.mainContent > div.row > div.col-sm-9.pagesContainer > div > div > main > ul > li:nth-child(1) > a');
        this.bulgarianWithSpanishLink = page.locator('#mainContainer > div.container.mainContent > div.row > div.col-sm-9.pagesContainer > div > div > main > ul:nth-child(15) > li:nth-child(15) > span > a');
        this.gradeFormingLink = page.locator('#mainContainer > div.container.mainContent > div.row > div.col-sm-9.pagesContainer > div > div > main > div > p:nth-child(6) > span > a');
    }
}