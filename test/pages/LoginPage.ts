import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export type Credentials = { email: string; password: string };

export class LoginPage extends BasePage {
    readonly email: Locator;
    readonly password: Locator;
    readonly rememberMe: Locator;
    readonly submit: Locator;

    // header indicators (logged-in vs logged-out)
    readonly headerLogin: Locator;
    readonly headerLogout: Locator;
    readonly headerAccount: Locator;

    constructor(page: Page) {
        super(page, '/login');

        // Form (DOM has #Email, #Password, #RememberMe, and input.login-button[type=submit])
        this.email = page.locator('#Email');
        this.password = page.locator('#Password');
        this.rememberMe = page.locator('#RememberMe');
        this.submit = page.locator('input.button-1.login-button[type="submit"]');

        this.headerLogin = page.locator('.header-links a.ico-login');
        this.headerLogout = page.locator('.header-links a.ico-logout');
        this.headerAccount = page.locator('.header-links a.account');
    }

    async login(creds: Credentials, opts?: { rememberMe?: boolean }) {
        await this.email.fill(creds.email);
        await this.password.fill(creds.password);

        if (opts?.rememberMe) {
            await this.rememberMe.check();
        }

        await this.submit.click();
    }
}
