class LoginPage {

    elements = {
        loginButton: () => cy.get("#login-button"),
        userName: () => cy.get("#user-name"),
        password: () => cy.get("#password"),
        errorMsg: () => cy.get('[data-test="error"]')
    }


    insererUsername(username) {
        this.elements.userName().type(username);
    }

    insererPassword(password) {
        this.elements.password().type(password);
    }

    clickBoutonLogin() {
        this.elements.loginButton().click();
    }

    doLogin(username, password) {
        this.insererUsername(username);
        this.insererPassword(password);
        this.clickBoutonLogin();
    }

    clearItemsInput() {
        this.elements.userName().clear();
        this.elements.password().clear();
    }

    // getErrorMsg() {
    //     this.elements.errorMsg().contains("Epic sadface: Username and password do not match any user in this service");
    // }

}

export default new LoginPage();