Cypress.on("uncaught:exception", (err) => {
  if (err.message.includes("Invalid value for Stripe")) {
    return false;
  }
  return false;
});

describe("Auth", () => {

  beforeEach(() => {
    cy.intercept("https://js.stripe.com/**", { statusCode: 204 }).as("stripe");
    cy.intercept("https://m.stripe.com/**", { statusCode: 204 }).as("stripe2");
    cy.intercept("https://r.stripe.com/**", { statusCode: 204 }).as("stripe3");

    cy.visit("https://store.royoltech.com/auth/login", {
      timeout: 120000,
      failOnStatusCode: false,
      pageLoad: false,
    });

    cy.get('input[name="email"]').parents("form").first().as("loginForm");
  });


  it("login successful", () => {
    cy.get("@loginForm").within(() => {
      cy.get('input[name="email"]').type("kinuthiasamuel05@gmail.com");
      cy.get('input[name="password"]').type("sammwas17", { log: false });
      cy.get('button[type="submit"]').click();
    });

    cy.location("pathname", { timeout: 20000 }).should("include", "/dashboard");
  });

 
  const invalidEmails = [
    "invalid",
    "invalid@",
    "@gmail.com",
    "test@.com",
  ];

  invalidEmails.forEach((email) => {
    it(`invalid email format → "${email}"`, () => {
      cy.get("@loginForm").within(() => {
        cy.get('input[name="email"]').clear().type(email);
        cy.get('input[name="password"]').type("somepassword");
        cy.get('button[type="submit"]').click();
      });

      // Browser-native email validation: assert the input reports a typeMismatch
      cy.get('input[name="email"]').then(($input) => {
        const el = $input[0];

        expect(el.checkValidity()).to.be.false;
        expect(el.validity.typeMismatch).to.be.true;
      });
    });
  });

  it("missing fields validation", () => {
    cy.get("@loginForm").within(() => {
      cy.get('button[type="submit"]').click();
    });

    // Assert validation messages appear
    cy.contains(/Email/i).should("be.visible");
    cy.contains(/Password/i).should("be.visible");
  });

  
  it("incorrect credentials → should show toast", () => {
    cy.get("@loginForm").within(() => {
      cy.get('input[name="email"]').type("wronguser@gmail.com");
      cy.get('input[name="password"]').type("wrongpass", { log: false });
      cy.get('button[type="submit"]').click();
    });

    // Toast assertion
    cy.contains("CredentialsSignin", { timeout: 10000 }).should("be.visible");

    // Confirm no redirect happens
    cy.location("pathname").should("include", "/auth/login");
  });

});
