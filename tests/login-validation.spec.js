
import { test } from '@playwright/test';

import { ApplicationPage } from '../pages/ApplicationPage';
import { ProductPage } from '../pages/ProductPage'
const loginData = require('../testData/loginData.json')

test.only(' SAN-002 - Verify successful login and PLP navigation',{ tag: '@p1' }, async ({ page }) => {

    const applicationPage = new ApplicationPage(page);

    const productPage = new ProductPage(page);

    // Step 1: Navigate to application
    await applicationPage.navigateToApplication();

    // Step 2: Login with valid credentials
    await applicationPage.login(loginData.login.validUser.username, loginData.login.validUser.password);

    // Step 3: Verify navigation to PLP
    await productPage.verifyProductPageURL();

    // Step 4: Verify Products heading
    await productPage.verifyProductsHeading();

    // Step 5: Verify product listing
    await productPage.verifyProductListVisible();

    // Step 6: Verify products are displayed
    await productPage.verifyProductsDisplayed();

    // Step 7: Verify first product name
    await productPage.verifyFirstProductName();

});
