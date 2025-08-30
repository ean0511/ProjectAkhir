import ForgetPasswordPage from './ForgetPasswordPage.js';

describe('Login Tests with POM', () => {
  beforeEach(() => {
    ForgetPasswordPage.visit();
  });

  it('testing reset password', () => {
    ForgetPasswordPage.cekInputLabel();
    cy.wait(3000)
    ForgetPasswordPage.forget_btn();
    cy.wait(3000)
    ForgetPasswordPage.cekLabelForgotPassword();
    cy.wait(3000)
    ForgetPasswordPage.klikButtonResetPassword();
    cy.wait(3000)
    ForgetPasswordPage.getUsernameInput('Endah');
    cy.wait(3000)
    ForgetPasswordPage.cekLabelButton();
    cy.wait(3000)
    ForgetPasswordPage.klikButtonResetPassword();
    cy.wait(3000)
    ForgetPasswordPage.cekUrl('/auth/sendPasswordReset');
    cy.wait(3000)
    ForgetPasswordPage.suksesResetPassword();
    cy.wait(3000)

  });

  it('testing cancel reset password', () => {
    ForgetPasswordPage.cekInputLabel();
    cy.wait(3000)
    ForgetPasswordPage.forget_btn();
    cy.wait(3000)
    ForgetPasswordPage.cekLabelForgotPassword();
    cy.wait(3000)
    ForgetPasswordPage.klikButtonResetPassword();
    cy.wait(3000)
    ForgetPasswordPage.getUsernameInput('Endah');
    cy.wait(3000)
    ForgetPasswordPage.cekLabelButton();
    cy.wait(3000)
    ForgetPasswordPage.klikButtonCancel();
    cy.wait(3000)
    ForgetPasswordPage.cekUrl('/auth/login');
    cy.wait(3000)

  });

});
