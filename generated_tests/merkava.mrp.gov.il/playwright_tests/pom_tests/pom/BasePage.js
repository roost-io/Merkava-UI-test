export class BasePage {
  /**
   * @param {import('playwright').Page} page
   */
  constructor(page) {
    this.page = page;
  }

  /**
   * Waits for a selector to appear on the page.
   * @param {string | import('playwright').Locator} selector
   * @param {object} [options]
   * @returns {Promise<void>}
   */
  async waitForSelector(selector, options = {}) {
    const finalOptions = Object.assign({ timeout: 30000 }, options);
    if (typeof selector === 'string') {
      await this.page.waitForSelector(selector, finalOptions);
    } else {
      await selector.waitFor({ timeout: finalOptions.timeout });
    }
  }

  /**
   * Navigates to a given URL and waits for DOMContentLoaded.
   * @param {string} url
   * @returns {Promise<void>}
   */
  async goto(url) {
    await this.page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  }

  /**
   * Waits for URL to match a given pattern.
   * @param {string|RegExp} pattern
   * @returns {Promise<void>}
   */
  async waitForUrl(pattern) {
    await this.page.waitForURL(pattern, { timeout: 60000 });
  }
}
