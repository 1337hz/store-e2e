import { expect, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { Gender, RegisterData } from '../types/registration';
import { RegistrationResultPage } from './RegistrationResultPage';


export class RegistrationPage extends BasePage {
    protected readonly path = '/register';

    readonly genderMale: Locator;
    readonly genderFemale: Locator;

    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly email: Locator;

    readonly password: Locator;
    readonly confirmPassword: Locator;

    readonly registerButton: Locator;

    readonly confirmPasswordError: Locator;

    constructor(page: any) {
        super(page);

        this.genderMale = page.locator('#gender-male');
        this.genderFemale = page.locator('#gender-female');

        this.firstName = page.locator('#FirstName');
        this.lastName = page.locator('#LastName');
        this.email = page.locator('#Email');

        this.password = page.locator('#Password');
        this.confirmPassword = page.locator('#ConfirmPassword');

        this.registerButton = page.locator('#register-button');

        this.confirmPasswordError = page.locator('[data-valmsg-for="ConfirmPassword"]');
    }

    async fillForm(data: RegisterData) {
        await this.selectGender(data.gender ?? Gender.Male);

        await this.firstName.fill(data.firstName);
        await this.lastName.fill(data.lastName);
        await this.email.fill(data.email);

        await this.password.fill(data.password);
        await this.confirmPassword.fill(
            data.confirmPassword ?? data.password
        );
    }

    async submit() {
        await this.registerButton.click();
    }

    async register(data: RegisterData) {
        await this.fillForm(data);
        await this.submit();

        const result = new RegistrationResultPage(this.page);
        await result.resultMessage.waitFor();
        return result;
    }

    private async selectGender(gender: Gender) {
        if (gender === Gender.Male) {
            await this.genderMale.check();
        } else {
            await this.genderFemale.check();
        }
    }
}
