import { BasePage } from './BasePage.js';

export class SearchResultsPage extends BasePage {
  constructor(page) {
    super(page);
    // Popup close button
    // Primary: page.getByRole('button', { name: 'Close' })
    // Alt: page.getByRole('button', { name: 'Close', exact: true })
    this.closePopupButton = page.getByRole('button', { name: 'Close' });

    // First job details link (פרטים נוספים)
    // Primary: page.locator('#position-07268049').getByRole('link', { name: 'פרטים נוספים' })
    // Alt: page.getByRole('link', { name: /פרטים נוספים/ })
    this.firstJobDetailsLink = page.locator('#position-07268049').getByRole('link', { name: 'פרטים נוספים' });
  }

  /**
   * Closes the info popup overlay blocking access to job results.
   * @returns {Promise<this>}
   */
  async closeInfoPopup() {
    await this.closePopupButton.click({ timeout: 30000 });
    return this;
  }

  /**
   * Opens details for the first public job result (פרטים נוספים).
   * @returns {Promise<void>}
   */
  async openFirstJobDetails() {
    await this.firstJobDetailsLink.click({ timeout: 45000 });
  }
}
