import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class RegistrationResultPage extends BasePage {
    readonly resultMessage: Locator;

    constructor(page: Page) {
        super(page);
        this.resultMessage = page.locator('.registration-result-page .result');
    }
}

