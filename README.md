# Merkava UI Test

Playwright UI test for applying to a public job on the Israeli Civil Service
Commission jobs portal (נציבות שירות המדינה).

## Scenario

This test automates the flow of finding and applying for the first available
public job listing on the Civil Service Commission's jobs site.

### Steps (עברית)

1. להיכנס לאתר המשרות של נציבות שירות המדינה
2. ללחוץ על "מעניין אותי"
3. לבחור "משרות פומביות לציבור הרחב"
4. ללחוץ על "חיפוש"
5. להיכנס ל"פרטים נוספים" של המשרה הראשונה
6. ללחוץ על "הגשת מועמדות"

### Steps (English)

1. Open the Civil Service Commission jobs site.
2. Click **"מעניין אותי"** (Interesting to me).
3. Select **"משרות פומביות לציבור הרחב"** (Public jobs for the general public).
4. Click **"חיפוש"** (Search).
5. Open **"פרטים נוספים"** (More details) of the first job in the results.
6. Click **"הגשת מועמדות"** (Submit application).

## Running the test

```bash
npm install
npx playwright test
```

To run in headed mode (watch the browser):

```bash
npx playwright test --headed
```
