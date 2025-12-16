import { test, expect } from '../helpers/fixture';

test.describe('Cart operations', () => {
    let expectedName, expectedPrice;
    test.beforeEach(async ({ app }) => {
        await app.main.open();
        await app.topMenu.navigate('electronics', 'cell-phones');
        const tile = app.category.grid.first();
        expectedName = await tile.name();

        await tile.open();
        expectedPrice = await app.product.priceValue();

        await app.product.addToCart();
        expect(app.product.barNotification).toContainClass("success");

        await app.header.cartLink.click();
        await expect(app.cart.root).toBeVisible();
    });

    test.afterEach(async ({ app }) => {
        await app.cart.clear();
        await expect(app.cart.rows).toHaveCount(0);
    });

    test('can add to cart', async ({ app }) => {
        const cartItem = app.cart.getItemByIndex(0);

        await expect(cartItem.nameLink).toHaveText(expectedName);

        const unit = await cartItem.unitPriceValue();
        expect(unit).toBe(expectedPrice);

        const subtotal = await cartItem.subtotalValue();
        expect(subtotal).toBe(expectedPrice);

        expect(await app.cart.subTotalValue()).toBe(unit);
    });
    test('can change quantity of item', async ({ app }) => {
        const cartItem = app.cart.getItemByIndex(0);

        expect(await cartItem.quantity()).toBe(1);

        const expectedQuantity = 2;
        await cartItem.setQuantity(expectedQuantity);

        await app.cart.update();

        const updatedCartItem = app.cart.getItemByIndex(0);
        expect(await updatedCartItem.quantity()).toBe(expectedQuantity);

        const unit = await updatedCartItem.unitPriceValue();
        const subtotal = await updatedCartItem.subtotalValue();
        expect(subtotal).toBe(unit * expectedQuantity);

        expect(await app.cart.subTotalValue()).toBe(unit * expectedQuantity);
    });

    test('cannot apply invalid coupon', async ({ app }) => {
        await app.header.cartLink.click();
        await expect(app.cart.root).toBeVisible();

        await app.cart.applyCoupon('NOT_A_REAL_COUPON_123');

        // nopCommerce may show it in-page OR in the top bar notification
        await expect(app.cart.couponMessage)
            .toContainText("The coupon code you entered couldn't be applied to your order");
    });
});
