describe("Add Lesgever", () => {
  it("should add a new lesgever", () => {
    cy.visit("http://localhost:5173/lesgevers");

    cy.get("[data-cy=naam-input]").type("Jef");
    cy.get("[data-cy=groep-input]").select("Waterschildpadden");
    cy.get("[data-cy=date-input]").type("2020-01-01");
    cy.get("[data-cy=type-input").select("Vast");
    cy.get("[data-cy=aanwezigheidspercentage-input]").type("80");
    cy.get("[data-cy=diploma-input").select("Basisredder");
    cy.get("[data-cy=email-input]").type("jef@move-united.be");
    cy.get("[data-cy=GSM-input]").type("0499999999");
    cy.get("[data-cy=groep_id-input").type("3");
    cy.get("[data-cy=submit-button]").click();
  });

  it("should show the new lesgever in the list", () => {
    cy.visit("http://localhost:5173/lesgevers");
    cy.get("[data-cy=lesgever-Jef]").should("exist");
  });
});
