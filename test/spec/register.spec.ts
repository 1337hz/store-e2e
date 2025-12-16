import { test, expect } from '../helpers/fixture';
import { buildNewAccount } from '../helpers/accountFactory';

test('can register a new user', async ({ app }) => {
    const account = buildNewAccount();

    await app.registration.open();
    await app.registration.register(account);

    await expect(app.page).toHaveURL(/\/registerresult\/\d+$/);

    await expect(app.registrationResult.resultMessage).toContainText("Your registration completed");
});

test('cannot register a new user with incorrect password confirmation', async ({ app }) => {
    const account = {
        ...buildNewAccount(),
        confirmPassword: 'wrong',
    };

    await app.registration.open();
    await app.registration.register(account);

    await expect(app.registration.confirmPasswordError)
        .toContainText('The password and confirmation password do not match.');

    await expect(app.registration.firstName).toBeVisible();

});

