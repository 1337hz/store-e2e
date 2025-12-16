import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class ProductPage extends BasePage {
    readonly title: Locator;
    readonly detailsRoot: Locator;

    constructor(page: Page) {
        super(page);
        this.detailsRoot = page.locator('.page.product-details-page');
        this.title = page.locator('.product-details-page .product-name h1');
    }
}