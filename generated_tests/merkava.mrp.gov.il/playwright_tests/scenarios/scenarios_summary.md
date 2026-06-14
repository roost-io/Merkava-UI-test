# Generated Test Scenarios Summary

## Overview

- **Total Scenarios**: 1
- **Application Base URL**: https://merkava.mrp.gov.il/giusp/index.html#/
- **Generated On**: 2026-06-14 15:23:36

## Scenarios

### 1. Discovered Workflow: Public Job Search and Application - Complete User Journey
_Comprehensive test covering the process of searching for public civil service jobs and starting the application via the official portal._

**Complexity**: high | **Priority**: high | **Risk Level**: high  
**Tags**: e2e, form-submission, navigation, popup, application-flow, job-search, accessibility  
**Est. Execution Time**: 35 seconds | **Flakiness Potential**: low

**Type**: e2e_business_workflow  
**Pages Involved:**
- https://merkava.mrp.gov.il/giusp/index.html#/
- https://merkava.mrp.gov.il/giusp/index.html#/search-results?isPublic=true
- https://merkava.mrp.gov.il/giusp/index.html#/position/07268049

#### Steps:
- Navigate to homepage
- Click on the 'מעוניין אותי' interest selector to open options
- Select the 'למשרות פומביות לציבור הרחב' public jobs option in the combobox list
- Click the 'חפש' (Search) button to view jobs
- Close the initial information popup blocking results
- Click 'פרטים נוספים' (More details) for the first job in results
- Click the 'הגשת מועמדות' (Apply) button to begin application

#### Expected Results:
- User completes public job search workflow
- No unexpected popups interrupt the flow after job selection
- Redirect to login or application flow upon applying

---