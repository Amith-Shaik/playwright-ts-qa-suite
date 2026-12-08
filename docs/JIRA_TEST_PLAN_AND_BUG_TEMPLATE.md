# Agile Test Plan & JIRA Defect Template

## Sample User Story Acceptance Criteria
- **Story ID:** QA-101 — *E2E Checkout Flow*
- **Acceptance Criteria:**
  1. Valid user (`standard_user`) can log in and view sorted product prices (`lohi`).
  2. Adding an item updates the cart badge count immediately.
  3. Completing checkout displays `Thank you for your order!`.
  4. Locked-out users receive an explicit validation banner.

## JIRA Defect Report Template
- **Summary:** `[UI/API] Concise description of failure`
- **Severity / Priority:** `High / P1` (or `Medium / P2`)
- **Environment:** `Chromium / Pixel 5 | Playwright v1.49 | GitHub Actions`
- **Steps to Reproduce:**
  1. Navigate to `/`
  2. Perform action X
- **Expected Result:** `...`
- **Actual Result:** `...`
- **Attachments:** Playwright `trace.zip` + failure screenshot from `playwright-report/`
