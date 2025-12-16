import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { Gender, RegisterData } from '../types/registration';


export class RegistrationPage extends BasePage {
    readonly genderMaleRadio: Locator;
    readonly genderFemaleRadio: Locator;

    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly emailInput: Locator;

    readonly passwordInput: Locator;
    readonly confirmPasswordInput: Locator;

    readonly registerButton: Locator;

    readonly confirmPasswordError: Locator;

    constructor(page: Page) {
        super(page, '/register');

        this.genderMaleRadio = page.locator('#gender-male');
        this.genderFemaleRadio = page.locator('#gender-female');

        this.firstNameInput = page.locator('#FirstName');
        this.lastNameInput = page.locator('#LastName');
        this.emailInput = page.locator('#Email');

        this.passwordInput = page.locator('#Password');
        this.confirmPasswordInput = page.locator('#ConfirmPassword');

        this.registerButton = page.locator('#register-button');

        this.confirmPasswordError = page.locator('[data-valmsg-for="ConfirmPassword"]');
    }

    async fillForm(data: RegisterData) {
        await this.selectGender(data.gender ?? Gender.Male);

        await this.firstNameInput.fill(data.firstName);
        await this.lastNameInput.fill(data.lastName);
        await this.emailInput.fill(data.email);

        await this.passwordInput.fill(data.password);
        await this.confirmPasswordInput.fill(
            data.confirmPassword ?? data.password
        );
    }

    async register(data: RegisterData) {
        await this.fillForm(data);

        await Promise.all([
            this.page.waitForURL(/\/registerresult\/\d+$/),
            this.registerButton.click(),
        ]);
    }

    private async selectGender(gender: Gender) {
        if (gender === Gender.Male) {
            await this.genderMaleRadio.check();
        } else {
            await this.genderFemaleRadio.check();
        }
    }
}
