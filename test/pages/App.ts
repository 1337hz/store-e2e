import { Page } from '@playwright/test';
import { RegistrationPage } from './RegistrationPage';
import { RegistrationResultPage } from './RegistrationResultPage';
import { LoginPage } from './LoginPage';

export class App {
    readonly page: Page;
    readonly registration: RegistrationPage;
    readonly login: LoginPage;

    constructor(page: Page) {
        this.page = page;
        this.registration = new RegistrationPage(page);
        this.login = new LoginPage(page);
    }
}