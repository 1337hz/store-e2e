import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { ProductGrid } from '../components/ProductGrid';

export class ProductCategoryPage extends BasePage {
    readonly grid: ProductGrid;

    constructor(page: Page) {
        super(page);
        this.grid = new ProductGrid(
            page,
            page.locator('.product-grid .item-box')
        );
    }
}
