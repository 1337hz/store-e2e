import { Locator, Page } from '@playwright/test';
import { expect } from '../helpers/fixture'
import { BasePage } from './BasePage';
import { CartItem } from '../components/CartItem';
import { parseMoney } from '../helpers/money';

export class CartPage extends BasePage {
    readonly root: Locator;

    private readonly rows: Locator;

    readonly updateCartButton: Locator;
    readonly couponInput: Locator;
    readonly applyCouponButton: Locator;
    readonly couponMessage: Locator;
    readonly subTotal: Locator;

    constructor(page: Page) {
        super(page, '/cart');

        this.root = page.locator('.page.shopping-cart-page');

        this.rows = page.locator('tr.cart-item-row');

        this.updateCartButton = page.locator('input[name="updatecart"]');
        this.couponInput = page.locator('input.discount-coupon-code');
        this.applyCouponButton = page.locator('input[name="applydiscountcouponcode"]');
        this.couponMessage = page.locator('.coupon-box .message');
        this.subTotal = page.locator('.cart-total tr:has-text("Sub-Total") .product-price');
    }

    async itemsCount(): Promise<number> {
        return this.rows.count();
    }

    getItemByIndex(index: number): CartItem {
        return new CartItem(this.rows.nth(index));
    }

    async clear(): Promise<void> {
        const count = await this.itemsCount()

        if (count === 0) {
            return;
        }

        for (let i = 0; i < count; i++) {
            const cartItem = this.getItemByIndex(i);
            await cartItem.removeCheckbox.check();
        }

        await this.updateCartButton.click();


        await expect(this.rows).toHaveCount(0);
    }

    async applyCoupon(coupon: string): Promise<void> {
        await this.couponInput.fill(coupon);
        await this.applyCouponButton.click();
    }

    async subTotalValue(): Promise<number> {
        return parseMoney(await this.subTotal.innerText());
    }

    async updateCart() {
        const predicate = (r) =>
            r.request().method() === 'POST' &&
            r.url().endsWith('/cart') &&
            r.status() === 200;

        await Promise.all([
            this.page.waitForResponse(predicate),
            this.updateCartButton.click(),
        ]);
    }

}
