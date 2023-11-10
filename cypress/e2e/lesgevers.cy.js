describe("Lesgevers", () => {
  it("should show the lesgevers", () => {
    cy.intercept("GET", "http://localhost:9000/api/lesgevers", {
      fixture: "lesgevers.json",
    });
  });
});
