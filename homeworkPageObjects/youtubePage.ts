import { Locator, Page } from "@playwright/test";
import { HelperBase } from "../helper/helperBase";

export class YoutubePage extends HelperBase {

    readonly rejectCookiesButton: Locator;
    readonly searchInput: Locator;
    readonly searchButton: Locator;
    readonly firstVideoLink: Locator;
    readonly pauseButton: Locator;

    constructor(page: Page) {
        super(page);

        this.rejectCookiesButton = page.locator('#content > div.body.style-scope.ytd-consent-bump-v2-lightbox > div.eom-buttons.style-scope.ytd-consent-bump-v2-lightbox > div:nth-child(1) > ytd-button-renderer:nth-child(1) > yt-button-shape > button > yt-touch-feedback-shape > div.yt-spec-touch-feedback-shape__fill');
        this.searchInput = page.locator('#center > yt-searchbox > div.ytSearchboxComponentInputBox > form > input');
        this.searchButton = page.locator('#center > yt-searchbox > button');
        // this.firstVideoLink = page.locator('#ytd-video-renderer:nth-child(1) a#video-title');
        // this.firstVideoLink = page.locator('#thumbnail > yt-image > img');
        this.firstVideoLink = page.locator('#contents > ytd-video-renderer:nth-child(1) > div > ytd-thumbnail > a > yt-image > img');
        this.pauseButton = page.locator('#movie_player > div.ytp-chrome-bottom > div.ytp-chrome-controls > div.ytp-left-controls > button');
    }
}