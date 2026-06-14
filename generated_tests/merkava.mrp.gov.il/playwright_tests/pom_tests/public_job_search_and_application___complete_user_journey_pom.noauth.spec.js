import 'dotenv/config';
import { test, expect } from '@playwright/test';
import { HomePage } from './pom/HomePage.js';
import { SearchResultsPage } from './pom/SearchResultsPage.js';
import { JobDetailsPage } from './pom/JobDetailsPage.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const BASE_HOST_URL = process.env.BASE_HOST_URL;
const BASE_URL = process.env.BASE_URL;
let stepTimeout30 = { timeout: 30000 };

// The following test implements the "Discovered Workflow: Public Job Search and Application - Complete User Journey" scenario.
test(
  'Discovered Workflow: Public Job Search and Application - Complete User Journey', 
  { tag: ['@smoke'] },
  async ({ page }) => {
    // Step 1: Navigate to homepage
    await page.goto(BASE_URL || BASE_HOST_URL, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL('https://merkava.mrp.gov.il/giusp/index.html#/');

    const homePage = new HomePage(page);

    // Step 2: Open interest dropdown
    await homePage.openInterestDropdown();
    await expect(page).toHaveURL('https://merkava.mrp.gov.il/giusp/index.html#/');

    // Step 3: Select public jobs option
    await homePage.selectInterestOptionPublic();
    await expect(page).toHaveURL('https://merkava.mrp.gov.il/giusp/index.html#/');

    // Step 4: Click search button
    await homePage.clickSearchButton();
    await expect(page).toHaveURL('https://merkava.mrp.gov.il/giusp/index.html#/search-results?isPublic=true');

    // Step 5: Close popup
    const resultsPage = new SearchResultsPage(page);
    await resultsPage.closeInfoPopup();
    await expect(page).toHaveURL('https://merkava.mrp.gov.il/giusp/index.html#/search-results?isPublic=true');

    // Step 6: Open first job details
    await resultsPage.openFirstJobDetails();
    await expect(page).toHaveURL('https://merkava.mrp.gov.il/giusp/index.html#/position/07268049');

    // Step 7: Begin application
    const jobDetailsPage = new JobDetailsPage(page);
    await jobDetailsPage.beginJobApplication();
    // User gets redirected to login.gov.il SSO page when unauthenticated
    await expect(page).toHaveURL(/https:\/\/login\.gov\.il\/nidp\/saml2\/sso.*/);
  }
);

