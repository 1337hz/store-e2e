import { test, expect } from '../helpers/fixture';

test.describe('Product Discovery — Path A (Search + Filter)', () => {
    test('can find electronics products using search and filters', async ({ app }) => {
        await app.search.open();

        await app.search.search({
            keyword: 'cam',
            categoryLabel: 'Electronics',
            includeSubcategories: true,
            price: { from: 10 },
        });

        // results exist
        expect(await app.search.productItems.count()).toBeGreaterThan(0);

        // all results match applied price filter
        const prices = app.search.productPrices;
        const count = await prices.count();

        for (let i = 0; i < count; i++) {
            const priceText = await prices.nth(i).innerText();
            const price = Number(priceText.replace(/[^0-9.]/g, ''));
            expect(price).toBeGreaterThanOrEqual(10);
        }
    });

    test('shows no results message when filters exclude all products', async ({ app }) => {
        await app.search.open();

        await app.search.search({
            keyword: 'electronics',
            categoryLabel: 'Electronics',
            price: { from: 10_000 }, // deliberately impossible
        });

        await expect(app.search.noResultsMessage)
            .toContainText('No products were found');
    });
});
