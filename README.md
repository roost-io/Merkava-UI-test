# Merkava UI Test

Playwright UI test for searching and applying to a public job on the Israeli
Civil Service Commission jobs portal (נציבות שירות המדינה).

- **Application base URL:** https://merkava.mrp.gov.il/giusp/index.html#/

## Scenario

**Public Job Search and Application — Complete User Journey**

End-to-end test covering the process of searching for public civil service jobs
and starting the application via the official portal.

### Steps (עברית)

1. להיכנס לאתר המשרות של נציבות שירות המדינה
2. ללחוץ על "מעניין אותי"
3. לבחור "משרות פומביות לציבור הרחב"
4. ללחוץ על "חיפוש"
5. להיכנס ל"פרטים נוספים" של המשרה הראשונה
6. ללחוץ על "הגשת מועמדות"

### Steps (English)

1. Open the Civil Service Commission jobs site.
2. Click **"מעניין אותי"** (Interesting to me) to open the options.
3. Select **"משרות פומביות לציבור הרחב"** (Public jobs for the general public).
4. Click **"חיפוש"** (Search) to view jobs.
5. Open **"פרטים נוספים"** (More details) of the first job in the results.
6. Click **"הגשת מועמדות"** (Submit application) to begin the application.

### Expected results

- The public job search workflow completes successfully.
- No unexpected popups interrupt the flow after selecting a job.
- Applying redirects to the login / application flow.

## Test suite

The generated Playwright tests live under
[`generated_tests/merkava.mrp.gov.il/playwright_tests`](generated_tests/merkava.mrp.gov.il/playwright_tests).

```
playwright_tests/
├── README.md                  # suite-specific instructions
├── scenarios/                 # scenario definitions (.json) and .feature files
├── pom_tests/                 # Page Object Model based tests
│   └── pom/                   # BasePage, HomePage, SearchResultsPage, JobDetailsPage
└── tests/                     # Playwright config and package.json
```

## Running the tests

```bash
cd generated_tests/merkava.mrp.gov.il/playwright_tests/pom_tests
cp .env.template .env
npm install
npx playwright test
```

View the HTML report after a run:

```bash
npx playwright show-report
```

See the suite's own [README](generated_tests/merkava.mrp.gov.il/playwright_tests/README.md)
for full details.
