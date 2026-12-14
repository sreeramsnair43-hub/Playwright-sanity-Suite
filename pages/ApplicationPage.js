
import { expect } from '@playwright/test';

export class ApplicationPage {

    constructor(page) {
        this.page = page;

        // Login page locators
        this.applicationLogo = page.locator('.login_logo');

        this.usernameField = page.getByPlaceholder('Username');

        this.passwordField = page.getByPlaceholder('Password');

        this.loginButton = page.getByRole('button', {
            name: 'Login',
            exact: true
        });
    }

    // Navigate to application
    async navigateToApplication() {
        const response = await this.page.goto('/');

        return response;
    }

    // Verify application URL
    async verifyApplicationURL() {
        await expect(this.page).toHaveURL(
            'https://www.saucedemo.com/'
        );
    }

    // Verify successful HTTP response
    async verifyApplicationResponse(response) {
        expect(response).not.toBeNull();
        expect(response.status()).toBe(200);
    }

    // Verify login page components
    async verifyLoginPageComponents() {

        await expect(this.applicationLogo).toBeVisible();

        await expect(this.usernameField).toBeVisible();

        await expect(this.passwordField).toBeVisible();

        await expect(this.loginButton).toBeVisible();
    }
}
