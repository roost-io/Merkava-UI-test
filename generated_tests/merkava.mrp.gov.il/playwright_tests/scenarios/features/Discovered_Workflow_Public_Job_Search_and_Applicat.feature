Feature: Public Job Search and Application Workflow
  As a citizen job seeker
  I want to discover, view, and begin applying for public civil service positions via the official portal
  So that I can participate in competitive government employment opportunities

  @critical @e2e @public_jobs
  Scenario: Complete Public Job Search and Application User Journey
    Given I am on the homepage 'https://merkava.mrp.gov.il/giusp/index.html#/'
    Then the homepage title should be 'גיוס עובדים לשירות המדינה'
    And the "מעוניין אותי.... לא נבחר ערך. רשימת בחירה עם 2 אפשרויות" interest combobox should be visible

    When I click the "מעוניין אותי.... לא נבחר ערך. רשימת בחירה עם 2 אפשרויות" interest combobox
    Then the interest options dropdown should be displayed
    And the "למשרות פומביות לציבור הרחב. אפשרות 2 מתוך 2" option should be visible in the dropdown

    When I click the "למשרות פומביות לציבור הרחב. אפשרות 2 מתוך 2" option in the interest dropdown
    Then the combobox value should be set to "למשרות פומביות לציבור הרחב"

    When I click the "חפש" button in the search section
    Then the search results page should be loaded with URL "https://merkava.mrp.gov.il/giusp/index.html#/search-results?isPublic=true"
    And the results list or table should be visible

    When the information popup is displayed
    Then the popup should contain a "Close" button

    When I click the "Close" button on the information popup
    Then the information popup should not be visible
    And the job results table should be accessible

    When I locate the first job card in the results list
    And I click the "פרטים נוספים" link within the first job card with id "position-07268049"
    Then the job details modal or page should be displayed
    And the job title, department, and "הגשת מועמדות" (Apply) button should be visible

    When I click the "הגשת מועמדות" (Apply) button in the job details section
    Then I should be redirected to the login page or application form for the job with URL starting with "https://merkava.mrp.gov.il/giusp/index.html#/position/07268049"
    And the application initiation elements should be visible

  @edge_cases @slow_network
  Scenario: Popup Not Present or Fails to Close
    Given I am on the homepage 'https://merkava.mrp.gov.il/giusp/index.html#/'
    When I proceed to search for public jobs (as above)
    And the information popup is not displayed after search
    Then the jobs result table should be visible without requiring popup dismissal

  @edge_cases @refresh_after_popup
  Scenario: User Refreshes After Closing Popup Before Clicking Job Details
    Given I am on the homepage 'https://merkava.mrp.gov.il/giusp/index.html#/'
    When I complete a public job search and close the information popup
    And I reload the page
    Then the information popup should not appear again
    And the job results table should remain accessible

  @edge_cases @slow_selectors
  Scenario: Slow Selector Handling for Results Table Loading
    Given I am on the homepage 'https://merkava.mrp.gov.il/giusp/index.html#/'
    When I perform a public job search on a simulated slow network
    Then the jobs result table should load within a reasonable timeout (e.g., 30 seconds)
    And all selectors should continue to work reliably

  # End of feature file