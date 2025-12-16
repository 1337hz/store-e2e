import { Locator } from '@playwright/test';
import { parseMoney } from '../helpers/money';

export class CartItem {
    private readonly root: Locator;
    readonly nameLink: Locator
    readonly unitPriceField: Locator
    readonly quantityInput: Locator
    readonly subtotalField: Locator
    readonly removeCheckbox: Locator

    constructor(root: Locator) {
        this.root = root

        this.nameLink = this.root.locator('a.product-name');
        this.unitPriceField = this.root.locator('.product-unit-price');
        this.quantityInput = this.root.locator('input.qty-input');
        this.subtotalField = this.root.locator('.product-subtotal');
        this.removeCheckbox = this.root.locator('input[name="removefromcart"]');
    }


    async name(): Promise<string> {
        return (await this.nameLink.innerText()).trim();
    }


    async unitPriceValue(): Promise<number> {
        return parseMoney(await this.unitPriceField.innerText());
    }

    async subtotalValue(): Promise<number> {
        return parseMoney(await this.subtotalField.innerText());
    }

    async quantity(): Promise<number> {
        const v = (await this.quantityInput.inputValue()).trim();
        return Number(v);
    }

    async setQuantity(quantity: number) {
        await this.quantityInput.fill(`${quantity}`);
    }
}
