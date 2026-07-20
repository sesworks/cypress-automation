export class LoginPage {
  // Updated selectors to match the live site elements
  private usernameInput = '#username';
  private passwordInput = '#password';
  private loginButton = 'button[type="submit"]'; // Swapped from '#submit'
  private errorMessage = '#flash'; 

  public visit(): this {
    cy.visit('https://the-internet.herokuapp.com/login');
    return this;
  }

  public login(user: string, pass: string): void {
    cy.get(this.usernameInput).type(user);
    cy.get(this.passwordInput).type(pass);
    cy.get(this.loginButton).click();
  }

  public verifyErrorMessageVisible(): void {
    // The container often includes trailing whitespace or icon classes, 
    // so verifying visibility or containment handles it cleanest.
    cy.get(this.errorMessage).should('be.visible');
  }
}