describe('Custom Command System Verification', () => {
  it('should authenticate cleanly using framework shortcuts', () => {
    cy.fixture('example').then((user) => {
      // One line handles complete navigation, filling fields, and tracking submission
      cy.loginToApp(user.validUser.username, user.validUser.password);
      
      // Fast assert secure landing page state
      cy.url().should('include', '/secure');
      cy.get('.subheader').should('contain', 'Welcome to the Secure Area');
    });
  });
});