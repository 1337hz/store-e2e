import { test, expect } from '../helpers/fixture';

test.describe('Product Discovery — Path A (Search + Filter)', () => {
    test('can find electronics products using search and filters', async ({ app }) => {
        await app.search.open();

        await app.search.search({
            keyword: 'phone',
            categoryLabel: 'Electronics',
            includeSubcategories: true,
            price: { from: 10 },
        });

        const count = await app.search.grid.items.count();
        expect(count).toBeGreaterThan(0);

        // all results match applied price filter (sample first N to keep it fast)
        for (let i = 0; i < Math.min(count, 10); i++) {
            const price = await app.search.grid.tile(i).priceValue();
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

        await expect(app.search.noResultsText).toContainText(
            'No products were found that matched your criteria.'
        );
    });
});
