# Playwright TypeScript E2E, Mobile & REST API Automation Suite

An end-to-end **Playwright + TypeScript** test automation framework that validates both a **live e-commerce web application** ([SauceDemo](https://www.saucedemo.com)) and a **RESTful booking API** ([Restful-Booker](https://restful-booker.herokuapp.com)), integrated with **GitHub Actions CI/CD**.

---

## What This Project Does

This repository demonstrates a unified QA automation workflow across UI, mobile, and backend API layers:

1. **Web UI & Mobile Automation (`tests/ui/ecommerce-e2e.spec.ts`)**
   - Uses the **Page Object Model (POM)** (`LoginPage`, `InventoryPage`, `CartPage`) with Playwright's auto-waiting and web-first assertions.
   - Runs across **Desktop Chromium**, **Desktop Firefox**, and **Mobile Chrome (Pixel 5)** viewports.
   - **Scenarios Covered:**
     - `@smoke` Valid user login and product catalog verification.
     - `@regression` Locked-out user negative login error validation.
     - `@regression` Product price sorting (`low-to-high`) verification.
     - `@e2e @smoke` Full add-to-cart and checkout completion flow.

2. **REST API Integration & SLA Testing (`tests/api/booking-api.spec.ts` + `postman/`)**
   - Uses Playwright's built-in `APIRequestContext` alongside an exportable **Postman collection** (`postman/restful-booker.postman_collection.json`).
   - **Scenarios Covered:**
     - `@smoke @api` `GET /booking` status `200`, non-empty array check, and `< 3000ms` SLA response-time assertion.
     - `@regression @api` Full `POST /auth` → `POST /booking` → `GET /booking/:id` → `DELETE /booking/:id` CRUD flow with JSON/regex date validation and post-delete `404` verification.
     - `@regression @api` Negative edge-case test confirming `404` for non-existent booking IDs.

3. **Agile / JIRA & Reporting (`docs/` & GitHub Actions)**
   - Includes a sample **JIRA User Story Acceptance Criteria & Defect Report Template** (`docs/JIRA_TEST_PLAN_AND_BUG_TEMPLATE.md`).
   - Generates **Playwright HTML Reports**, **failure screenshots**, **videos**, and **Trace Viewer** files (`retain-on-failure`), uploaded automatically as artifacts in `.github/workflows/playwright.yml`.

---

## Project Structure

```text
playwright-ts-qa-suite/
├── .github/workflows/playwright.yml          # GitHub Actions CI/CD pipeline
├── docs/JIRA_TEST_PLAN_AND_BUG_TEMPLATE.md   # User story acceptance criteria & bug template
├── pages/                                    # Page Object Model classes
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   └── CartPage.ts
├── postman/restful-booker.postman_collection.json
├── tests/
│   ├── ui/ecommerce-e2e.spec.ts              # UI & Mobile E2E tests
│   └── api/booking-api.spec.ts               # REST API CRUD & SLA tests
├── playwright.config.ts                      # Browsers, Pixel 5 mobile, HTML & trace config
├── tsconfig.json
└── package.json
