
import { expect } from '@playwright/test';

export class ProductPage {

    constructor(page) {
        this.page = page;

        // PLP locators
        this.productsTitle = page.locator('.title');

        this.productList = page.locator('.inventory_list');

        this.productItems = page.locator('.inventory_item');

        this.firstProductName = page.locator('.inventory_item_name').first();
    }

    // Verify PLP URL
    async verifyProductPageURL() {
        await expect(this.page).toHaveURL(/inventory\.html/);
    }

    // Verify Products heading
    async verifyProductsHeading() {
        await expect(this.productsTitle).toHaveText('Products');
    }

    // Verify product listing is visible
    async verifyProductListVisible() {
        await expect(this.productList).toBeVisible();
    }

    // Verify at least one product is displayed
    async verifyProductsDisplayed() {
        await expect(this.productItems.first()).toBeVisible();

        const productCount = await this.productItems.count();

        expect(productCount).toBeGreaterThan(0);
    }

    // Verify first product name
    async verifyFirstProductName() {
        await expect(this.firstProductName).toBeVisible();
    }
}
