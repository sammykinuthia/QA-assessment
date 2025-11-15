
## **Bug Reports**

### **Bug #2: Missing Client-Side Email Validation on Login Form That is submitted to the server**

*   **Bug ID:** BR-001
*   **Title:** Login form allows submission of incorrectly formatted email addresses, leading to form submission.
*   **Severity:** Low (Causes poor user experience and unnecessary server load).
*   **Environment:**
    *   **URL:** `store.royoltech.com/auth/login`
    *   **Browser:** Google Chrome 
    *   **OS:** Kali Linux
*   **Steps to Reproduce:**
    1.  Navigate to the login page.
    2.  In the email address field, enter an invalid email format (e.g., `sam@gm` or just `test@g`).
    3.  Enter any text in the password field.
    4.  Click the "Login" button.
*   **Expected Result:**
    *   A validation error message (e.g., "Please enter a valid email address") should appear directly on the form, below the email field.
    *   The form submission should be blocked until the user corrects the email format.
*   **Actual Result:**
    *   The form submits the invalid data without any warning.
*   **Attachments:**
    *   ![alt text](Screenshot_2025-11-13_10_38_51.png)

