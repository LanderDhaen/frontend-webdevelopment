describe("Add Lesgever", () => {
  beforeEach(() => {
    cy.login("lander.dhaen@gmail.com", "12345678");
  });

  it("should add a new lesgever and return to the table", () => {
    cy.visit("http://localhost:5173/lesgevers/toevoegen");

    cy.get("[data-cy=lesgever_naam_input]").type("Jef");
    cy.get("[data-cy=groep_select]").select("Dolfijnen");
    cy.get("[data-cy=geboortedatum_input]").type("2001-03-30");
    cy.get("[data-cy=type_input").type("Reserve Lesgever");
    cy.get("[data-cy=aanwezigheidspercentage_input]").type("10");
    cy.get("[data-cy=diploma_input").type("Geen");
    cy.get("[data-cy=email_input]").type("jef@move-united.be");
    cy.get("[data-cy=gsm_input]").type("1231231231");
    cy.get("[data-cy=wachtwoord_input").type("12345678");
    cy.get("[data-cy=imageURL_input]").type("test");
    cy.get("[data-cy=submit_lesgever]").click();
    cy.wait(500);
    cy.get("[data-cy=lesgever_table]").should("exist");
  });

  it("should show the lesgever in the table", () => {
    cy.visit("http://localhost:5173/lesgevers/lijst");
    cy.get("[data-cy=lesgever_table]").should("exist");
    cy.get("[data-cy=lesgever_table] tbody tr").should("have.length", 5);
  });

  it("should remove the lesgever", () => {
    cy.visit("http://localhost:5173/lesgevers/lijst");
    cy.get("[data-cy=lesgever_table]").should("exist");
    cy.get("[data-cy=lesgever_Jef]").should("exist");
    cy.get("[data-cy=lesgever_Jef]").click();
    cy.get("[data-cy=delete_lesgever]").click();
    cy.visit("http://localhost:5173/lesgevers/lijst");
    cy.get("[data-cy=lesgever_table] tbody tr").should("have.length", 4);
  });
});
