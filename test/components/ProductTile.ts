import { Locator, Page } from '@playwright/test';
import { parseMoney } from '../helpers/money';

export class ProductTile {
    private readonly root: Locator;

    constructor(page: Page, root: Locator) {
        this.root = root;
    }

    get titleLink(): Locator {
        return this.root.locator('.product-title a');
    }

    async name(): Promise<string> {
        return (await this.titleLink.innerText()).trim();
    }

    get priceText(): Locator {
        return this.root.locator('.prices');
    }

    async priceValue(): Promise<number> {
        return parseMoney(await this.priceText.innerText());
    }

    async open() {
        await this.titleLink.click();
    }

}