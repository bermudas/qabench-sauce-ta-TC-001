import { type Page } from '@playwright/test';

/**
 * Page object for the Sauce Demo products/inventory page (/inventory.html).
 * All selectors sourced from AFS § Stable Selectors — products page.
 */
export class InventoryPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  get title() {
    return this.page.getByTestId('title');
  }

  get inventoryContainer() {
    return this.page.getByTestId('inventory-container');
  }

  get inventoryItems() {
    // Returns a Locator that resolves to all 6 product cards.
    return this.page.locator('[data-test="inventory-item"]');
  }

  get errorMessage() {
    return this.page.getByTestId('error');
  }
}
