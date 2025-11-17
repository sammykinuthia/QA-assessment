# QA Assessment: Testing `store.royoltech.com`

## Project Overview
This repository contains the deliverables for the QA assessment, focusing on testing the e-commerce platform `store.royoltech.com`. The project demonstrates the integration of manual, automated, and API testing within an Agile workflow.

---

## Deliverables

### 1. Documentation
- **Test Plan**: Located in the `docs/` folder, outlining objectives, scope, assumptions, and the testing strategy.
- **Test Cases & Bug Reports**: Includes detailed manual test cases and bug reports with steps to reproduce, expected vs actual results, severity, and supporting screenshots.
- **QA Process Proposal**: A brief document outlining how manual, automated, and API testing are integrated into an Agile startup environment.

### 2. Automated Testing
- **Scripts**: Automated test scripts for key user flows (e.g., login, add-to-cart) are located in the `automation/` folder.
- **Tools**: Cypress is used for end-to-end testing, with GitHub Actions for CI/CD integration.
- **Setup Instructions**: Refer to the `automation/README.md` for setup and execution details.

### 3. API Testing
- **Postman Collection**: API test cases for validating endpoints (e.g., GET/POST requests, response codes, payloads) are located in the `api-tests/` folder.
- **Tools**: Postman and Newman are used for API validation and automation.
- **Exported Collection**: The Postman collection is included for easy import and execution.

---

## Repository Structure
```
qa-assessment/
├── api-tests/
│   └── Royotech store - ecommerce - qa assessment.postman_collection.json
├── automation/
│   ├── cypress.config.js
│   ├── package.json
│   ├── cypress/
│   │   ├── e2e/
│   │   │   ├── addToCart.cy.js
│   │   │   └── login.cy.js
│   │   ├── fixtures/
│   │   │   └── example.json
│   │   └── support/
│   │       ├── commands.js
│   │       └── e2e.js
│   └── README.md
├── docs/
│   ├── Bug-Reports.md
│   ├── Manual-Test-Cases.md
│   ├── QA-Process-Proposal.md
│   └── Test-Plan.md
└── README.md
```

---

## Tools and Frameworks
- **Manual Testing**: TestRail for test case management, GitHub Issues for bug tracking.
- **Automated Testing**: Cypress for end-to-end testing, GitHub Actions for CI/CD.
- **API Testing**: Postman for API validation, Newman for running collections in CI/CD.
- **Documentation**: Confluence for test plans, test cases, and bug reports.

---

## Demo Video
A short demo video explaining the following will be appended here:
- Test strategy (manual, automated, and API)
- Tools and frameworks used
- Repository structure
- Key findings and recommendations

**https://photos.app.goo.gl/erwbeMMfibW75xZ58**

---

## Key Findings and Recommendations
- **Findings**: Identified critical issues in the checkout flow and API error handling.
- **Recommendations**: Prioritize fixing checkout-related bugs and improving API response validation.

---

## Setup and Execution
### Automated Tests
1. Navigate to the `automation/` folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run Cypress tests:
   ```bash
   npx cypress open
   ```
4. For headless execution:
   ```bash
   npx cypress run
   ```

### API Tests
1. Import the Postman collection from the `api-tests/` folder.
2. Run the collection in Postman or execute it using Newman:
   ```bash
   newman run "Royotech store - ecommerce - qa assessment.postman_collection.json"
   ```

---

## Contact
For any questions or clarifications, feel free to reach out.