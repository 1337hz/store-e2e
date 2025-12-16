import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export type PriceRange = {
    from?: number;
    to?: number;
};

export type SearchOptions = {
    keyword: string;
    advanced?: boolean;
    categoryLabel?: string;
    includeSubcategories?: boolean;
    price?: PriceRange;
};

export class SearchPage extends BasePage {
    readonly keyword: Locator;
    readonly advanced: Locator;

    readonly includeSubcategories: Locator;
    readonly category: Locator;

    readonly priceFrom: Locator;
    readonly priceTo: Locator;

    readonly submit: Locator;

    readonly productItems: Locator;
    readonly productPrices: Locator;

    readonly noResultsMessage: Locator;

    constructor(page: Page) {
        super(page, '/search');

        this.keyword = page.locator('#Q');
        this.advanced = page.locator('#As');

        this.category = page.locator('#Cid');
        this.includeSubcategories = page.locator('#Isc');

        this.priceFrom = page.locator('#Pf');
        this.priceTo = page.locator('#Pt');

        this.submit = page.locator('.search-button[type="submit"]');

        this.productItems = page.locator('.product-grid .item-box');
        this.productPrices = page.locator('.product-grid .item-box .prices');

        this.noResultsMessage = page.locator('.search-results');
    }

    async search(opts: SearchOptions) {
        await this.keyword.fill(opts.keyword);

        const needsAdvanced =
            opts.advanced ||
            opts.categoryLabel !== undefined ||
            opts.includeSubcategories !== undefined ||
            opts.price !== undefined;

        if (needsAdvanced) {
            await this.advanced.check();
        }

        if (opts.categoryLabel) {
            await this.category.selectOption({ label: opts.categoryLabel });
        }

        if (opts.includeSubcategories !== undefined) {
            await this.toggle(this.includeSubcategories, opts.includeSubcategories);
        }

        if (opts.price) {
            const { from, to } = opts.price;

            if (from !== undefined) {
                await this.priceFrom.fill(from.toFixed(2));
            }
            if (to !== undefined) {
                await this.priceTo.fill(to.toFixed(2));
            }
        }

        await this.submit.click();
    }

    private async toggle(locator: Locator, value: boolean) {
        value ? await locator.check() : await locator.uncheck();
    }
}