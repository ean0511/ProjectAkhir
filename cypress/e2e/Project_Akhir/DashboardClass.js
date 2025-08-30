class DashboardClass {
    visitUrl(url) {
        cy.visit(url)
        cy.wait(3000)
    }

    cekUrl(path) {
        cy.wait(3000)
        cy.url().should('include', path)
    }

    assertText(className, text) {
        cy.wait(3000)
        cy.get(className).should('have.text', text)
    }

    containsText(className, text) {
        cy.wait(3000)
        cy.contains(className, text)
    }

    setInput(selector, data) {
        cy.wait(3000)
        cy.get(selector).clear().type(data)
    }

    clickButton(type) {
        cy.wait(3000)
        cy.get(`button[type="${ type }"]`).click()
    }

    inputSelect(element) {
        cy.wait(3000)
        cy.get(element).click()
    }

    clickElement(className, text) {
        cy.wait(3000)
        cy.contains(className, text).click()
    }

    interceptForm(method, target, name) {
        cy.wait(3000)
        cy.intercept(method, target).as(name)
    }

    resultInterceptForm(action, code) {
        cy.wait(3000)
        cy.wait(action).its('response.statusCode').should('eq', code)
    }

    getUserName() {
        return cy.get('.oxd-userdropdown-name').invoke('text').then( (text) => {
            return text
        })
    }

    setInputPegawai() {
        cy.get('.oxd-userdropdown-name').invoke('text').then((username) => {
            const nama = username.trim().split(" ")[0]

            cy.get('input[placeholder="Type for hints..."]').clear().type(nama, { delay: 300 })
            cy.get('.oxd-autocomplete-dropdown').should('be.visible').find('.oxd-autocomplete-option').contains(nama).first().click({ force: true })
        })
    }

    setSelect(label, title, value) {
        cy.contains(label, title).closest('.oxd-input-group').find('.oxd-select-text-input').click()

        cy.get('.oxd-select-dropdown').should('be.visible').find('div[role="option"]').each($el => {
            const text = $el.text().trim()

            if (text.includes(value)) {
                cy.wrap($el).click({ force: true })
            }
        })
    }

    loginPage() {
        this.cekUrl('auth/login')
        this.assertText('h5.oxd-text.oxd-text--h5.orangehrm-login-title', 'Login')
        this.containsText('label.oxd-label', 'Username')
        this.setInput('input[name="username"]', 'Admin')
        this.containsText('label.oxd-label', 'Password')
        this.setInput('input[name="password"]', 'admin123')
        this.containsText('button.oxd-button.oxd-button--medium.oxd-button--main.orangehrm-login-button', 'Login')
        this.interceptForm('GET', '**/action-summary', 'actionSummary')
        this.clickButton('submit')
        this.resultInterceptForm('@actionSummary', 200)
    }

    dashboardPage() {
        this.cekUrl('/dashboard')
        this.containsText('h6.oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module', 'Dashboard')
        this.containsText('a.oxd-main-menu-item.active', 'Dashboard')
        this.containsText('a.oxd-main-menu-item', 'Directory')
        this.clickElement('a.oxd-main-menu-item', 'Directory')
    }

    direktoriPage() {
        this.cekUrl('/directory/viewDirectory')
        this.containsText('h6.oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module', 'Directory')
        this.containsText('a.oxd-main-menu-item.active', 'Directory')
        this.containsText('h5.oxd-text.oxd-text--h5.oxd-table-filter-title', 'Directory')
        this.containsText('label.oxd-label', 'Employee Name')
        this.setInputPegawai()
        this.containsText('label.oxd-label', 'Job Title')
        this.setSelect('label.oxd-label', 'Job Title', 'Automaton Tester')
        this.containsText('label.oxd-label', 'Location')
        this.setSelect('label.oxd-label', 'Location', 'Canadian Regional HQ')
        this.containsText('button.oxd-button.oxd-button--medium.oxd-button--ghost', 'Reset')
        this.containsText('button.oxd-button.oxd-button--medium.oxd-button--secondary.orangehrm-left-space', 'Search')
        this.interceptForm('GET', '**/web/index.php/api/v2/directory/employees*', 'searchEmployees')
        this.clickButton('submit')
        this.resultInterceptForm('@searchEmployees', 200)
    }
}

export default new DashboardClass();