class Dashboard {

    elements = {
        menuButton: () => cy.get("#react-burger-menu-btn"),
        logoutButton: () => cy.get("#logout_sidebar_link"),
        // titre: () => cy.get('[data-test="title"]'),
        // titre1: () => cy.get(".app_logo"),

    }


    clickBoutonMenu() {
        this.elements.menuButton().click();
    }

    clickLogoutButton() {
        this.elements.logoutButton().then(($logout) => {
            if (!$logout.is(':visible')) {
                this.clickBoutonMenu();
            }
            this.elements.logoutButton().click();

        })
    }

}

export default new Dashboard;