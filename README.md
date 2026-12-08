# Playwright TypeScript E2E & REST API Automation Suite

Modular **Playwright + TypeScript** test automation framework covering **Web UI (POM)**, **Mobile Viewport Emulation**, **REST API Integration**, **Postman**, and **GitHub Actions CI/CD**.

## Tech Stack & Capabilities
- **Playwright (TypeScript)** with Page Object Model (POM) and web-first assertions
- **Test Suites:** Functional, Smoke (`@smoke`), Regression (`@regression`), and End-to-End (`@e2e`)
- **Cross-Browser & Mobile:** Desktop Chromium, Desktop Firefox, and Mobile Chrome (Pixel 5)
- **API Testing:** Playwright `APIRequestContext` CRUD integration, JSON/regex schema checks, `<3s` SLA latency checks, negative `404` handling + Postman collection
- **Reporting & Debugging:** HTML Test Report, Trace Viewer (`retain-on-failure`), failure screenshots, and GitHub Actions CI/CD

## Quick Start
```bash
npm install
npx playwright install
npm test
```

## Targeted Runs
```bash
npm run test:smoke
npm run test:regression
npm run test:api
npm run test:mobile
npm run report
```
