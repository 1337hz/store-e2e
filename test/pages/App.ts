import { Page } from '@playwright/test';
import { RegistrationPage } from './RegistrationPage';
import { RegistrationResultPage } from './RegistrationResultPage';
import { LoginPage } from './LoginPage';
import { SearchPage } from './SearchPage';
import { Header } from '../components/Header';
import { TopMenu } from '../components/TopMenu';
import { MainPage } from './MainPage';
import { ProductCategoryPage } from './ProductCategoryPage';
import { ProductPage } from './ProductPage';
import { CartPage } from './CartPage';

export class App {
    readonly page: Page;
    readonly main: MainPage
    readonly registration: RegistrationPage;
    readonly registrationResult: RegistrationResultPage;
    readonly login: LoginPage;
    readonly search: SearchPage;
    readonly header: Header;
    readonly topMenu: TopMenu;
    readonly category: ProductCategoryPage;
    readonly product: ProductPage;
    readonly cart: CartPage;


    constructor(page: Page) {
        this.page = page;
        this.main = new MainPage(page);
        this.registration = new RegistrationPage(page);
        this.registrationResult = new RegistrationResultPage(page);
        this.login = new LoginPage(page);
        this.search = new SearchPage(page);
        this.header = new Header(page);
        this.topMenu = new TopMenu(page);
        this.category = new ProductCategoryPage(page);
        this.product = new ProductPage(page);
        this.cart = new CartPage(page);
    }
}