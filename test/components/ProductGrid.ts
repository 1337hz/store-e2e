import { Locator, Page } from "@playwright/test";
import { ProductTile } from "./ProductTile";

export class ProductGrid {
    private readonly page: Page;
    private readonly items: Locator;

    constructor(page: Page, items: Locator) {
        this.page = page;
        this.items = items;
    }

    async count() {
        return this.items.count();
    }

    tile(index: number) {
        return new ProductTile(this.page, this.items.nth(index));
    }

    first() {
        return this.tile(0);
    }
}