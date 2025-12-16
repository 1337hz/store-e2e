import { Page } from '@playwright/test';

export abstract class BasePage {
    protected readonly page: Page;
    protected readonly path?: string;

    constructor(page: Page, path?: string) {
        this.page = page;
        this.path = path;
    }

    async open() {
        if (!this.path) {
            throw new Error(`${this.constructor.name} has no stable path; do not call open() on it.`);
        }
        await this.page.goto(this.path);
    }

}
