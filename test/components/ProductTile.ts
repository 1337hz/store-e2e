import { Locator, Page } from '@playwright/test';

export class ProductTile {
    private readonly page: Page;
    private readonly root: Locator;

    constructor(page: Page, root: Locator) {
        this.page = page;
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

    async price(): Promise<number> {
        const t = (await this.priceText.innerText()).trim().replace(',', '.');
        const m = t.match(/(\d+(\.\d+)?)/);
        if (!m) throw new Error(`Bad price text: "${t}"`);
        return Number(m[1]);
    }

    async open() {
        await this.titleLink.click();
    }

}