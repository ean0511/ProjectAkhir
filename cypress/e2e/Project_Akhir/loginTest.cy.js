import LoginPage from './LoginPage.js';

describe('Login Tests with POM', () => {
  beforeEach(() => {
    LoginPage.visit();
  });

  it('successLogin', () => {
    LoginPage.interceptForm('GET', '**/action-summary', 'actionSummary')
    LoginPage.login('Admin', 'admin123');
    LoginPage.resultInterceptForm('@actionSummary', 200)
    cy.wait(3000)
    cy.url().should('include', '/dashboard');
  });

  it('failedLogin - InvalidUsername', () => {
    LoginPage.login('wrongUser', 'admin123');
    cy.wait(3000)
    LoginPage.getErrorMessage().should('have.text', 'Invalid credentials');
  });

  it('failedLogin - InvalidPassword', () => {
    LoginPage.login('Admin', 'wrongPass');
    cy.wait(3000)
    LoginPage.getErrorMessage().should('have.text', 'Invalid credentials');
  });


});
