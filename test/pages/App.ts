import { Page } from '@playwright/test';
import { RegistrationPage } from './RegistrationPage';
import { RegistrationResultPage } from './RegistrationResultPage';
import { LoginPage } from './LoginPage';
import { SearchPage } from './SearchPage';
import { Header } from '../components/Header';

export class App {
    readonly page: Page;
    readonly registration: RegistrationPage;
    readonly registrationResult: RegistrationResultPage;
    readonly login: LoginPage;
    readonly search: SearchPage;
    readonly header: Header;

    constructor(page: Page) {
        this.page = page;
        this.registration = new RegistrationPage(page);
        this.registrationResult = new RegistrationResultPage(page);
        this.login = new LoginPage(page);
        this.search = new SearchPage(page);
        this.header = new Header(page);
    }
}