/// <reference types="cypress" />

import LoginPage from "../../pages/login.page.js"

describe("Test de la fonctionnalité du login", function () {

    before(function () {
       cy.fixture("login_credentials").then(function (login_credentials) {
            this.valid_credential = login_credentials.valid
        })
    })

    afterEach(function () {
        const testName = this.currentTest.title
        cy.screenshot(`capture-${testName}`, { capture: 'runner' })
    })

    context("valid credentials", function () {
        it("Login with valid", { tags: '@smoke'}, function () {
            const user = this.valid_credential[0]
                    // 
                    cy.visit("https://www.saucedemo.com/")
                    LoginPage.doLogin(user.username, user.password)
                    cy.url().should("eq", "https://www.saucedemo.com/inventory.html")
                    
        })
    })

    // context("invalid credentials", function () {
    //     it("Login with invalid", { tags: '@smoke'},function () {
    //         this.invalid_credential.forEach(user => {
    //             cy.session(user.username, () => {
    //                 cy.visit("https://www.saucedemo.com/")
    //                 LoginPage.doLogin(user.username, user.password)
    //                 LoginPage.elements.errorMsg().should("be.visible")
    //             })
    //         })
    //     })
    // })
})
