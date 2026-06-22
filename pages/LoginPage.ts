import { type Page } from '@playwright/test';

/**
 * Page object for the Sauce Demo login page (/).
 * All selectors sourced from AFS § Stable Selectors — login page.
 */
export class LoginPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  get usernameInput() {
    return this.page.getByTestId('username');
  }

  get passwordInput() {
    return this.page.getByTestId('password');
  }

  get loginButton() {
    // INPUT[type=submit] with data-test="login-button".
    // getByTestId is preferred over getByRole per AFS § Automation Hints.
    return this.page.getByTestId('login-button');
  }

  get errorMessage() {
    return this.page.getByTestId('error');
  }

  async navigate() {
    await this.page.goto('/');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    // Login is client-side only — no XHR fires. Wait for URL change.
    await this.page.waitForURL('**/inventory.html');
  }
}
