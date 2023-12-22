describe("Lesgevers", () => {
  beforeEach(() => {
    cy.login("lander.dhaen@gmail.com", "12345678");
  });

  it("should show the lesgevers", () => {
    cy.visit("http://localhost:5173/lesgevers/lijst");
    cy.intercept("GET", "http://localhost:9000/api/lesgevers", {
      fixture: "lesgevers.json",
    });
  });
});
