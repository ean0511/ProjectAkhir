class LoginPage {
    login(username, password) {
        this.cekInputLabel();
        this.inputUsername(username);
        this.inputPassword(password);
        this.login_btn();
    }

    getErrorMessage() {
        // OrangeHRM menampilkan error di elemen p.oxd-alert-content-text
        return cy.get('.oxd-alert-content-text');
    }
    visit() {
        // Buka Halaman Website Login
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    }

    cekInputLabel() {
        cy.contains('label.oxd-label', 'Username')
        cy.contains('label.oxd-label', 'Password')
    }

    inputUsername(username) {
        cy.wait(3000)
        cy.get('input[name="username"]').clear().type(username)
    }

    inputPassword(password) {
        cy.wait(3000)
        cy.get('input[name="password"]').clear().type(password)
    }

    interceptForm(method, target, name) {
        cy.wait(3000)
        cy.intercept(method, target).as(name)
    }

    resultInterceptForm(action, code) {
        cy.wait(3000)
        cy.wait(action).its('response.statusCode').should('eq', code)
    }

    login_btn() {
        cy.get('button[type="submit"]').click()
    }
}

export default new LoginPage()
