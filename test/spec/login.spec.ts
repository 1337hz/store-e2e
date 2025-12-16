import { test, expect } from '../helpers/fixture';
import { getUserCredentials } from '../helpers/credentials';

test.describe('Login / Session', () => {
    test('can log in with valid credentials', async ({ app }) => {
        const creds = getUserCredentials();

        await app.login.open();
        await app.login.login(creds);

        await expect(app.login.headerLogout).toBeVisible();
        await expect(app.login.headerAccount).toContainText(creds.email);
    });

    test.describe('when logged in', () => {
        test.beforeEach(async ({ app }) => {
            const creds = getUserCredentials();

            await app.login.open();
            await app.login.login(creds);

            await expect(app.login.headerLogout).toBeVisible();
        });

        test('can stay logged in after page reload', async ({ app }) => {
            const creds = getUserCredentials();

            await app.page.reload();

            await expect(app.login.headerLogout).toBeVisible();
            await expect(app.login.headerAccount).toContainText(creds.email);
        });

        test('can log out', async ({ app }) => {
            await app.login.headerLogout.click();

            await expect(app.login.headerLogin).toBeVisible();
            await expect(app.login.headerLogout).toHaveCount(0);
        });
    });
});
