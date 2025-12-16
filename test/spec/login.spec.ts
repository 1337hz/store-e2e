import { test, expect } from '../helpers/fixture';
import { getUserCredentials } from '../helpers/credentials';

test.describe('Login / Session', () => {
    test('can log in with valid credentials', async ({ app }) => {
        const creds = getUserCredentials();

        await app.login.open();
        await app.login.login(creds);

        await expect(app.header.accountLink).toBeVisible();
        await expect(app.header.accountLink).toContainText(creds.email);
    });

    test.describe('when logged in', () => {
        test.beforeEach(async ({ app }) => {
            const creds = getUserCredentials();

            await app.login.open();
            await app.login.login(creds);

            await expect(app.header.logoutLink).toBeVisible();
        });

        test('can stay logged in after page reload', async ({ app }) => {
            const creds = getUserCredentials();

            await app.page.reload();


            await expect(app.header.accountLink).toBeVisible();
            await expect(app.header.accountLink).toContainText(creds.email);
        });

        test('can log out', async ({ app }) => {
            await app.header.logout();

            await expect(app.header.loginLink).toBeVisible();
            await expect(app.header.logoutLink).toHaveCount(0);
        });
    });
});
