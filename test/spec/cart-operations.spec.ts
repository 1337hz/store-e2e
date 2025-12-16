import { test, expect } from '../helpers/fixture';

test.describe('Cart operations', () => {
    let expectedName, expectedPrice, cartItem;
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

        cartItem = app.cart.getItemByIndex(0);
    });

    test.afterEach(async ({ app }) => {
        await app.cart.clear();
        await expect(app.cart.rows).toHaveCount(0);
    });

    test('can add to cart', async ({ app }) => {
        await expect(cartItem.nameLink).toHaveText(expectedName);

        const unit = await cartItem.unitPriceValue();
        expect(unit).toBe(expectedPrice);

        const subtotal = await cartItem.subtotalValue();
        expect(subtotal).toBe(expectedPrice);

        expect(await app.cart.subTotalValue()).toBe(unit);
    });
    test('can change quantity of item', async ({ app }) => {
        expect(await cartItem.quantity()).toBe(1);

        const expectedQuantity = 2;
        await cartItem.setQuantity(expectedQuantity);

        await app.cart.update();

        expect(await cartItem.quantity()).toBe(expectedQuantity);

        const unit = await cartItem.unitPriceValue();
        const subtotal = await cartItem.subtotalValue();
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
