import { LoginPage } from '../page-objects/LoginPage';

describe('Authentication Verification Flow', () => {
  const loginPage = new LoginPage();
  let credentials: any;

  beforeEach(() => {
    // Load the JSON test data before specs evaluate
    cy.fixture('example').then((data) => {
      credentials = data;
    });
    loginPage.visit();
  });

  it('should reject authentication with invalid credentials', () => {
    loginPage.login(credentials.invalidUser.username, credentials.invalidUser.password);
    loginPage.verifyErrorMessageVisible();
  });
});