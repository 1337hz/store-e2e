import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export type Credentials = { email: string; password: string };

export class LoginPage extends BasePage {
    readonly email: Locator;
    readonly password: Locator;
    readonly rememberMe: Locator;
    readonly submit: Locator;

    constructor(page: Page) {
        super(page, '/login');

        this.email = page.locator('#Email');
        this.password = page.locator('#Password');
        this.rememberMe = page.locator('#RememberMe');
        this.submit = page.locator('input.button-1.login-button[type="submit"]');
    }

    async login(creds: Credentials, opts?: { rememberMe?: boolean }) {
        await this.email.fill(creds.email);
        await this.password.fill(creds.password);

        if (opts?.rememberMe) {
            await this.rememberMe.check();
        }


        const predicate = (r) =>
            r.request().method() === 'POST' &&
            r.url().endsWith('/login') &&
            r.status() === 302;

        await Promise.all([
            this.submit.click(),
            this.page.waitForResponse(predicate)
        ])

    }
}
