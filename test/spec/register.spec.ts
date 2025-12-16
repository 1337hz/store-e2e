import { test, expect } from '../helpers/fixture';
import { buildNewAccount } from '../helpers/accountFactory';

test.describe("User Registration", () => {
    let account;
    test.beforeEach(async ({ app }) => {
        account = buildNewAccount();

        await app.registration.open();
    });

    test('can register a new user', async ({ app }) => {
        await app.registration.register(account);

        await expect(app.page).toHaveURL(/\/registerresult\/\d+$/);

        await expect(app.registrationResult.resultMessage).toContainText("Your registration completed");
    });

    test('cannot register a new user with incorrect password confirmation', async ({ app }) => {
        await app.registration.fillForm({
            ...account,
            confirmPassword: 'wrong',
        });

        await app.registration.registerButton.click();

        await expect(app.registration.confirmPasswordError)
            .toContainText('The password and confirmation password do not match.');

        await expect(app.registration.firstNameInput).toBeVisible();
    });
})
