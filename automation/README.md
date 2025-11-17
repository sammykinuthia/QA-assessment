
# Running Automated Tests

## Prerequisites

- Node.js and npm installed
- Project dependencies installed (`npm install`)

## Running Tests

### Open Cypress Test Runner
```bash
npx cypress open
```
This opens an interactive interface where you can view and run tests.

### Run Tests Headless
```bash
npx cypress run
```
Executes all tests in headless mode (ideal for CI/CD pipelines).

### Run Specific Test File
```bash
npx cypress run --spec "cypress/e2e/login.cy.js"
```

### Run Tests in Specific Browser
```bash
npx cypress run --browser chrome
```

## Configuration

Tests are configured in `cypress.config.js`. Update base URL and other settings as needed.

## Viewing Results

- Test reports are generated in `cypress/reports/` after headless runs
- Screenshots and videos are saved on test failures (configurable)

