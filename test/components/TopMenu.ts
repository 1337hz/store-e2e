import { Locator, Page } from '@playwright/test';
import type { CategorySlug, SubcategorySlug } from '../types/categories';

export class TopMenu {
    private readonly page: Page;
    private readonly root: Locator;

    constructor(page: Page) {
        this.page = page;
        this.root = this.page.locator('.header-menu .top-menu');
    }

    private categoryLink(category: CategorySlug): Locator {
        return this.root.locator(`a[href="/${category}"]`).first();
    }

    private subcategoryLink(subcategory: string): Locator {
        return this.root.locator(`a[href="/${subcategory}"]`).first();
    }

    async navigate<C extends CategorySlug>(category: C, subcategory?: SubcategorySlug<C>) {
        const categoryEl = this.categoryLink(category);

        const predicate = (url: URL) => url.pathname === `/${subcategory ?? category}`; // or startsWith

        if (!subcategory) {
            await Promise.all([
                this.page.waitForURL(predicate, { waitUntil: 'domcontentloaded' }),
                categoryEl.click(),
            ]);
            return;
        }

        await categoryEl.hover();

        await Promise.all([
            this.page.waitForURL(predicate, { waitUntil: 'domcontentloaded' }),
            this.subcategoryLink(subcategory).click(),
        ]);
    }
}
