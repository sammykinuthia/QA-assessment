# Test Plan — Royoltech E-commerce Store

## Summary
Validate end-to-end functionality and core APIs for store.royoltech.com to ensure a stable user experience and catch regressions.

---

## Table of contents
1. Objectives & Scope  
2. Assumptions, Environment & Tools  
3. Test Strategy (Manual, Automated, API)  
4. Core Test Coverage  
5. Entry / Exit Criteria, Deliverables, Reporting  
6. Roles & Responsibilities

---

## 1. Objectives & Scope

### Objectives
- Verify critical user journeys end-to-end.
- Identify and document functional defects.
- Validate core API endpoints supporting the platform.

### In scope
- Manual and automated testing of:
    - User login / logout
    - Product discovery and add-to-cart
    - End-to-end checkout (cart → payment → order confirmation)
    - API testing for authentication, product retrieval, cart and order endpoints


---

## 2. Assumptions, Environment & Tools

### Assumptions
- Test environment mirrors production behavior.
- Backend API at backend.royoltech.com is available.
- Required test data (accounts, products) exists.

### Test environment
- Website: https://store.royoltech.com  
- API: https://backend.royoltech.com  
- OS examples: Kali Linux 2024 
- Browsers: Chrome

### Tools
- Automation: Cypress  
- API testing: Postman (or Newman for automation)  
- Version control: Git / GitHub  
- Documentation: Markdown (in repo)  
- Session recording: Loom / OBS

---

## 3. Test Strategy

### Manual testing
- Focus: Checkout process and exploratory testing for edge cases (invalid coupons, multiple shipping methods, payment failures).
- Validate UI/UX flows and visual regressions for core journeys.
- Use session-based exploratory charters for ambiguous areas.

### Automated testing
- Goal: Regression suite for repeatable, critical-path scenarios; run frequently (CI).
- Candidates for automation:
    - Login / Logout
    - Product search / filters / add-to-cart
    - Basic checkout up to order placement (happy path)
- Maintain tests to be reliable and fast; flakiness threshold triggers manual review.

### API testing
- Validate response codes (200, 4xx, 5xx), payload schemas, and error handling for:
    - Authentication
    - Product listing & details
    - Cart operations
    - Order creation
- Automate API checks in CI (Postman/Newman or similar).

---

## 4. Core Test Coverage (high level)
- Authentication
    - Successful login/logout, invalid credentials, session expiry
- Product discovery
    - Search, filters, pagination, product detail
- Cart
    - Add / remove / update qty, persistence across sessions
- Checkout
    - Shipping options, coupon handling, payment failures & success, order confirmation
- APIs
    - Endpoints for auth, products, cart, orders — responses, schemas, error cases

