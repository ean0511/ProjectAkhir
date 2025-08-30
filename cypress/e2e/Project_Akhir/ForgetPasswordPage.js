class ForgetPasswordPage {

    visit() {
        // Buka Halaman Website Login
        cy.visit('https://opensource-demo.orangehrmlive.com/')
    }

    cekInputLabel() {
        cy.contains('h5', 'Login')
        cy.contains('label.oxd-label', 'Username')
        cy.contains('label.oxd-label', 'Password')
        cy.contains('button.oxd-button.oxd-button--medium.oxd-button--main.orangehrm-login-button', 'Login')
        cy.contains('p.oxd-text.oxd-text--p.orangehrm-login-forgot-header', 'Forgot your password?')
    }

    forget_btn() {
        cy.get('p.oxd-text.oxd-text--p.orangehrm-login-forgot-header').click()
        cy.wait(1000)
        cy.url().should('include', 'auth/requestPasswordResetCode')
    }

    cekLabelForgotPassword() {
        cy.contains('h6', 'Reset Password')
        cy.contains('p.oxd-text .oxd-text--p', 'Please enter your username to identify your account to reset your password')
        cy.contains('label.oxd-label', 'Username')
    }

    getUsernameInput(username) {
        return cy.get('input[name="username"]').clear().type(username)
    }

    errorUserName() {
        cy.contains('span.oxd-text.oxd-text--span.oxd-input-field-error-message.oxd-input-group__message', 'Required')
    }

    cekLabelButton() {
        cy.contains('button.oxd-button.oxd-button--large.oxd-button--ghost.orangehrm-forgot-password-button.orangehrm-forgot-password-button--cancel', 'Cancel')
        cy.contains('button.oxd-button.oxd-button--large.oxd-button--secondary.orangehrm-forgot-password-button.orangehrm-forgot-password-button--reset', 'Reset Password')
    }

    klikButtonResetPassword() {
        cy.get('button[type="submit"]').click()
    }

    cekUrl(url) {
        cy.wait(1000)
        cy.url().should('include', url)
    }

    klikButtonCancel() {
        cy.get('button[type="button"]').click()
    }

    suksesResetPassword() {
       cy.contains('h6.oxd-text.oxd-text--h6.orangehrm-forgot-password-title', 'Reset Password link sent successfully')
       cy.contains('p.oxd-text.oxd-text--p', 'A reset password link has been sent to you via email.')
       cy.contains('p.oxd-text.oxd-text--p', 'You can follow that link and select a new password.')
       cy.contains('p.oxd-text.oxd-text--p.orangehrm-sub-title', 'Note:')
       cy.contains('p.oxd-text.oxd-text--p', 'If the email does not arrive, please contact your OrangeHRM Administrator.')
    }
}

export default new ForgetPasswordPage()
