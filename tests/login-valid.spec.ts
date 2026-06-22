/**
 * TC-001: Login with valid standard_user credentials
 *
 * AFS: test-specs/auth/l1_login-valid_TC-001.md
 * Priority: l1 (critical) | Module: auth | Type: baseline happy-path
 */

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

// Credentials: prefer env vars; fall back to the published test-app values.
// Sauce Demo credentials are publicly documented — the fallback is intentional
// for this public demo app only.
const USERNAME = process.env.SAUCE_USERNAME ?? 'standard_user';
const PASSWORD = process.env.SAUCE_PASSWORD ?? 'secret_sauce';

test.describe('TC-001 @TC-001 — Auth: login with valid credentials', () => {
  test('standard_user can log in and reach the Products page', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    // Step 1: Navigate to base URL and verify login page is shown.
    await test.step('Navigate to login page', async () => {
      await loginPage.navigate();
      await expect(loginPage.usernameInput).toBeVisible();
      await expect(loginPage.passwordInput).toBeVisible();
      await expect(loginPage.loginButton).toBeVisible();
    });

    // Steps 2–3: Fill credentials.
    await test.step('Fill credentials', async () => {
      await loginPage.usernameInput.fill(USERNAME);
      await loginPage.passwordInput.fill(PASSWORD);
    });

    // Step 4: Click Login and verify Products page.
    await test.step('Click Login and verify redirect to Products page', async () => {
      await loginPage.loginButton.click();
      // No XHR fires — login is client-side only. Wait for URL change.
      await page.waitForURL('**/inventory.html');

      // URL must contain /inventory.html
      await expect(page).toHaveURL(/\/inventory\.html/);

      // Page title must read "Products"
      await expect(inventoryPage.title).toContainText('Products');

      // Inventory container must be visible
      await expect(inventoryPage.inventoryContainer).toBeVisible();

      // Exactly 6 inventory items must be present
      await expect(inventoryPage.inventoryItems).toHaveCount(6);

      // No error message should be present
      await expect(inventoryPage.errorMessage).toHaveCount(0);
    });
  });
});
