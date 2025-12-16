import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { ProductGrid } from '../components/ProductGrid';
import { formatMoney } from '../helpers/money';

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
    readonly keywordInput: Locator;
    readonly advancedCheckbox: Locator;

    readonly includeSubcategoriesCheckbox: Locator;
    readonly categoryDropdown: Locator;

    readonly priceFromInput: Locator;
    readonly priceToInput: Locator;

    readonly submitButton: Locator;

    readonly grid: ProductGrid;

    readonly noResultsText: Locator;

    constructor(page: Page) {
        super(page, '/search');

        this.keywordInput = page.locator('#Q');
        this.advancedCheckbox = page.locator('#As');

        this.categoryDropdown = page.locator('#Cid');
        this.includeSubcategoriesCheckbox = page.locator('#Isc');

        this.priceFromInput = page.locator('#Pf');
        this.priceToInput = page.locator('#Pt');

        this.submitButton = page.locator('.search-button[type="submit"]');

        this.grid = new ProductGrid(page, page.locator('.product-grid .item-box'));

        this.noResultsText = page.locator('.search-results strong.result');
    }

    async search(opts: SearchOptions) {
        await this.keywordInput.fill(opts.keyword);

        const needsAdvanced =
            opts.advanced === true ||
            opts.categoryLabel !== undefined ||
            opts.includeSubcategories !== undefined ||
            opts.price !== undefined;

        if (needsAdvanced) {
            await this.advancedCheckbox.check();
        }

        if (opts.categoryLabel) {
            await this.categoryDropdown.selectOption({ label: opts.categoryLabel });
        }

        if (opts.includeSubcategories !== undefined) {
            await this.setCheckbox(this.includeSubcategoriesCheckbox, opts.includeSubcategories);
        }

        if (opts.price) {
            const { from, to } = opts.price;
            if (from !== undefined) await this.priceFromInput.fill(formatMoney(from));
            if (to !== undefined) await this.priceToInput.fill(formatMoney(to));
        }

        await Promise.all([
            this.page.waitForURL(/\/search(\?|$)/, { waitUntil: 'domcontentloaded' }),
            this.submitButton.click(),
        ]);

        await Promise.race([
            this.grid.items.first().waitFor({ state: 'visible', timeout: 10_000 }),
            this.noResultsText.waitFor({ state: 'visible', timeout: 10_000 }),
        ]);
    }


    private async setCheckbox(locator: Locator, value: boolean) {
        if (value) await locator.check();
        else await locator.uncheck();
    }
}
