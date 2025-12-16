import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { parseMoney } from '../helpers/money';

export class ProductPage extends BasePage {
    readonly root: Locator;

    readonly title: Locator;
    readonly price: Locator;

    readonly qty: Locator;
    readonly addToCartButton: Locator;

    readonly barNotification: Locator;

    constructor(page: Page) {
        super(page);

        this.root = page.locator('.page.product-details-page');

        this.title = page.locator('.product-details-page .product-name h1');
        this.price = page.locator('.product-details-page .prices [itemprop="price"]');

        this.qty = page.locator('.product-details-page .add-to-cart input.qty-input');
        this.addToCartButton = page.locator('.product-details-page .add-to-cart input.add-to-cart-button');

        this.barNotification = page.locator('#bar-notification');
    }

    async name(): Promise<string> {
        return (await this.title.innerText()).trim();
    }

    async priceValue(): Promise<number> {
        return parseMoney(await this.price.innerText());
    }

    async addToCart() {

        const predicate = (r) =>
            r.request().method() === 'POST' &&
            r.url().includes('/addproducttocart/') &&
            r.status() === 200;

        await Promise.all([
            this.page.waitForResponse(predicate),
            this.addToCartButton.click(),
        ]);
    }
}
