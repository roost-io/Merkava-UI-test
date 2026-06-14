import { BasePage } from './BasePage.js';

export class JobDetailsPage extends BasePage {
  constructor(page) {
    super(page);
    // Apply button ('הגשת מועמדות')
    // Primary: page.getByRole('button', { name: 'הגשת מועמדות' })
    // Alt 1: page.getByRole('button', { name: /הגשת מועמדות/ })
    // Alt 2: page.getByText('הגשת מועמדות')
    this.applyButton = page.getByRole('button', { name: 'הגשת מועמדות' });
  }

  /**
   * Begins the job application flow by clicking 'הגשת מועמדות'.
   * @returns {Promise<void>}
   */
  async beginJobApplication() {
    await this.applyButton.click({ timeout: 45000 });
  }
}
