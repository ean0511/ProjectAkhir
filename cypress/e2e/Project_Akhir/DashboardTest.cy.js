import DashboardClass from "./DashboardClass";

describe('Testing Orange HRM', () => {
    beforeEach(() => {
        DashboardClass.visitUrl('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        DashboardClass.loginPage()
    })

    it('Dashboard', () => {
        DashboardClass.dashboardPage()

        DashboardClass.direktoriPage()
    })
})