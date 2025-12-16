import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { Credentials } from '../types/registration'

export class LoginPage extends BasePage {
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly rememberMeCheckbox: Locator;
    readonly submitButton: Locator;

    constructor(page: Page) {
        super(page, '/login');

        this.emailInput = page.locator('#Email');
        this.passwordInput = page.locator('#Password');
        this.rememberMeCheckbox = page.locator('#RememberMe');
        this.submitButton = page.locator('input.button-1.login-button[type="submit"]');
    }

    async login(creds: Credentials, opts?: { rememberMe?: boolean }) {
        await this.emailInput.fill(creds.email);
        await this.passwordInput.fill(creds.password);

        if (opts?.rememberMe) {
            await this.rememberMeCheckbox.check();
        }


        const predicate = (r) =>
            r.request().method() === 'POST' &&
            r.url().endsWith('/login') &&
            r.status() === 302;

        await Promise.all([
            this.submitButton.click(),
            this.page.waitForResponse(predicate)
        ])

    }
}
