
import { test } from '@playwright/test';
import { ApplicationPage } from '../pages/ApplicationPage';

test('SAN-001 - Verify application availability after deployment',{ tag: '@p2' },async ({ page }) => {

    const applicationPage = new ApplicationPage(page);

    // Step 1: Navigate to application
    const response = await applicationPage.navigateToApplication();

    // Step 2: Verify HTTP response
    await applicationPage.verifyApplicationResponse(response);

    // Step 3: Verify application URL
    await applicationPage.verifyApplicationURL();

    

    // Step 4: Verify login page components
    await applicationPage.verifyLoginPageComponents();

});
