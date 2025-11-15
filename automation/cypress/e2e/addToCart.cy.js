Cypress.on("uncaught:exception", (err) => {
  if (err.message.includes("Invalid value for Stripe")) {
    return false;
  }
  return false;
});

describe("Cart Tests (Real DOM Selectors)", () => {
  beforeEach(() => {
    cy.intercept("https://js.stripe.com/**", { statusCode: 204 }).as("stripe");
    cy.intercept("https://m.stripe.com/**", { statusCode: 204 }).as("stripe2");
    cy.intercept("https://r.stripe.com/**", { statusCode: 204 }).as("stripe3");

    cy.visit("https://store.royoltech.com", {
      timeout: 120000,
      failOnStatusCode: false,
      pageLoad: false,
    });
  });

it("should add Hp elitebook 840 to cart successfully", () => {
  cy.get('input[placeholder*="Search for products"]').type("840");

  cy.contains(".group.box-border", "840").find(".cursor-pointer").click();

  cy.get('div[role="dialog"][aria-modal="true"]')
    .should("be.visible")
    .within(() => {
      cy.contains("h1", "840").should("be.visible");

      cy.contains("button", /add to cart/i).click();
    });
  // Toast confirmation appears
  cy.contains(/added to cart/i, { timeout: 8000 }).should("exist");
});

it("should show the correct product in the cart drawer", () => {
  cy.get('input[placeholder*="Search for products"]').type("840");

  cy.contains(".group.box-border", "840").find(".cursor-pointer").click();

  cy.get('div[role="dialog"][aria-modal="true"]')
    .should("be.visible")
    .within(() => {
      cy.contains("h1", "840").should("be.visible");

      cy.contains("button", /add to cart/i).click();
    });
  // Toast confirmation appears
  cy.contains(/added to cart/i, { timeout: 8000 }).should("exist");

  // Open cart drawer
  cy.get('button[aria-label="Cart"] svg').click({ force: true });

  cy.get(".drawer-content").should("be.visible").as("drawer");

  // Validate product exists by name
  cy.get("@drawer").contains("840").should("be.visible");

  // Validate price exists in drawer
  cy.get("@drawer")
    .contains(/Ksh\d+\.\d{2}/)
    .invoke("text")
    .should((text) => {
      expect(text.trim()).to.match(/Ksh\d+\.\d{2}/);
    });
});
});
