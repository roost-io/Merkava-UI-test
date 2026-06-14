import { BasePage } from './BasePage.js';

export class HomePage extends BasePage {
  constructor(page) {
    super(page);
    // Selectors for the interest dropdown (מעניין אותי)
    // Primary: page.getByRole('combobox', { name: 'מעניין אותי.... לא נבחר ערך. רשימת בחירה עם 2 אפשרויות' })
    // Alt: page.getByRole('combobox', { name: /מעניין אותי\.\.\.\. לא נבחר ערך\. רשימת בחירה עם 2 אפשרויות/ })
    this.interestDropdown = page.getByRole('combobox', { name: 'מעניין אותי.... לא נבחר ערך. רשימת בחירה עם 2 אפשרויות' });

    // Selector for the public job option (למשרות פומביות לציבור הרחב)
    // Primary: page.getByRole('option', { name: 'למשרות פומביות לציבור הרחב. אפשרות 2 מתוך' })
    // Alt: page.locator('[role="listbox"]').getByRole('option', { name: 'למשרות פומביות לציבור הרחב. אפשרות 2 מתוך 2' })
    this.publicJobOption = page.getByRole('option', { name: 'למשרות פומביות לציבור הרחב. אפשרות 2 מתוך' });

    // Selector for the search button (חפש)
    // Primary: page.getByRole('button', { name: 'חפש' })
    // Alt: page.getByRole('button', { name: 'חפש', exact: true })
    this.searchButton = page.getByRole('button', { name: 'חפש' });
  }

  /**
   * Opens the interest dropdown (מעניין אותי).
   * @returns {Promise<this>}
   */
  async openInterestDropdown() {
    await this.interestDropdown.click({ timeout: 30000 });
    return this;
  }

  /**
   * Selects the public job option (למשרות פומביות לציבור הרחב).
   * @returns {Promise<this>}
   */
  async selectInterestOptionPublic() {
    await this.publicJobOption.click({ timeout: 30000 });
    return this;
  }

  /**
   * Clicks the search button (חפש) to perform the job search.
   * @returns {Promise<void>}
   */
  async clickSearchButton() {
    await this.searchButton.click({ timeout: 45000 });
  }
}
