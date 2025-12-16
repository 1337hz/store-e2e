import { Locator, Page } from "@playwright/test";

export class Header {
    readonly page: Page;

    readonly accountLink: Locator;
    readonly loginLink: Locator;
    readonly logoutLink: Locator;
    readonly cartLink: Locator;

    constructor(page: Page) {
        this.page = page;

        this.accountLink = page.locator('.header-links a.account');
        this.loginLink = page.locator('.header-links a.ico-login');
        this.logoutLink = page.locator('.header-links a.ico-logout');
        this.cartLink = page.locator('#topcartlink a.ico-cart');
    }

    async logout() {
        await Promise.all([
            this.page.waitForURL((url) => url.pathname === '/'),
            this.logoutLink.click(),
        ]);
    }
}
