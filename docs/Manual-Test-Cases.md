# Manual Test Cases: Royoltech E-commerce Store

## Journey 1: User Login & Logout

| Test Case ID | Title | Preconditions | Test Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|
| TC-001 | Verify successful user login and logout | User has a valid, existing account. User is logged out. | 1. Navigate to store.royoltech.com.<br>2. Click the "Login" link<br>3. Enter valid email and password.<br>4. Click the "Login" button.<br>5. The user is redirected to the user dashboard page.<br>6. Click the "Logout" Link. | 1. User is successfully logged in.<br>2. The user is redirected the dashboard page.<br>3. User is successfully logged out and returned to the login page. | 1. User logins successfuly and is Redirected to the user dashboard page  <br/> 2. User is successfully logged out and redirected to the login page | <b>PASS</b>  |
| TC-002 | Verify unsuccessful login with invalid password | User has a valid, existing account. User is logged out. | 1. Navigate to the login page.<br>2. Enter valid email.<br>3. Enter an incorrect password.<br>4. Click the "Login" button. | An informative error message "Invalid credentials" is displayed on a popup. The user is not logged in. | An informative error message "Invalid credentials" is displayed on a popup. The user is not logged in.  | <b>PASS</b> |
| TC-002a | Verify login fails with an incorrectly formatted email address | User is logged out. | 1. Navigate to the login page.<br>2. Enter an invalid email format (e.g., sam@gm).<br>3. Enter any password.<br>4. Click the "Login" button. | The form should display a validation error message like "Please enter a valid email address." The login request should not be submitted. | The form submits the invalid email without any client-side validation. | <b>FAIL</b> |
|
## Journey 2: Product Discovery & Add to Cart

| Test Case ID | Title | Preconditions | Test Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|
| TC-003 | Verify user can find and add a product to the cart | User can be logged in or anonymous. | 1. Navigate to the home page.<br>2. Use the search bar to search for a "elitebook" product.<br>3. Click on the product from the search results to view its details.<br>4. On the Product Detail Page, update the quatity.<br>5. Click the "Add to Cart" button. | 1. The product is successfully added to the cart.<br>2. A toast message appears.<br>3. The cart icon updates with the correct quantity of items. | 1. product is added to cart <br/> 2. A toast message appears <br/> 3. cart icon updates quantity items correctly | <b>PASS</b>  |
| TC-004 | Verify cart contents after adding a product | A product has just been added to the cart. | 1. After adding the product, click on the main "Cart" icon.<br>2. Opens shopping cart drawer. | The cart displays the correct product name, image, price, and quantity (1) that was just added. The subtotal is correct. | Displays product info correctly including the product price and the subtotal  | <b>PASS</b> |

## Journey 3: Checkout Process

| Test Case ID | Title | Preconditions | Test Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|
| TC-005 | Verify user can complete the checkout process | User is logged in and has at least one item in the cart. | 1. Navigate to the shopping cart drawer.<br>2. Click the "Proceed to Checkout" button.<br>3. On the checkout page, fill in all required shipping address fields.<br>4. Select a shipping details.<br>5. Select Payment Method (Cash on Delivery).<br>6. Click the "Confirm Order" button. | 1. The order is successfully processed and a success toast message appears<br>2. The user is redirected to an "Order page".<br>3. The order confirmation page displays a unique invoice number and a summary of the purchase. |1. Order is placed successfully and a successfull toast message appears <br/> 2. User is redirected to "Order Page" <br/>3. Order page displace invoice number and a summary of the purchase  | <b>PASS</b> |