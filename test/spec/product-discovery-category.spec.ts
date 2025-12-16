import { test, expect } from '../helpers/fixture'


test.describe('Product Discovery — Path B (Browse / Category / Featured)', () => {
    test('can navigate to product via top menu', async ({ app }) => {
        await app.main.open();

        await app.topMenu.navigate('electronics', 'cell-phones');
        await expect(app.page).toHaveURL(/\/cell-phones$/);

        const count = await app.category.grid.count();
        expect(count).toBeGreaterThan(0);

        const firstProduct = app.category.grid.first();

        const expectedValues = {
            productName: await firstProduct.name(),
            productURL: await firstProduct.titleLink.getAttribute("href") as string
        }

        await firstProduct.open();

        await expect(app.product.title).toBeVisible();

        // stronger: we opened the right product
        await expect(app.product.title).toHaveText(expectedValues.productName);


        await expect(app.page).toHaveURL(expectedValues.productURL);

    });
});