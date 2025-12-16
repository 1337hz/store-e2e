import { Page } from '@playwright/test';
import { RegistrationPage } from './RegistrationPage';
import { RegistrationResultPage } from './RegistrationResultPage';

export class App {
    readonly page: Page;
    readonly registration: RegistrationPage;
    readonly registrationResult: RegistrationResultPage;

    constructor(page: Page) {
        this.page = page;
        this.registration = new RegistrationPage(page);
        this.registrationResult = new RegistrationResultPage(page);
    }
}