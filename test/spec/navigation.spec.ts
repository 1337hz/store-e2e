import { test, expect } from '../helpers/fixture'

test.describe('Product Discovery — Path B (Browse / Category / Featured)', () => {
    test('can navigate to product via top menu', async ({ app }) => {
        await app.main.open();

        await app.topMenu.navigate('electronics', 'camera-photo');

        await expect(app.page).toHaveURL(/\/camera-photo$/);

        const count = await app.category.products.count()
        expect(count).toBeGreaterThan(0);

    })
});
