/// <reference types="cypress" />

import LoginPage from "../../pages/login.page.js"
import Dashboard from "../../pages/dashboard.page.js"

describe("Test de la fonctionnalité du dashboard", () => {
    before(() => {
        cy.fixture("login_credentials").then(function (login_credentials) {
            this.valid_credential = login_credentials.valid
        })
    })

    beforeEach(function () {
        const user = this.valid_credential[0]
        // cy.session(user.username, () => {
        cy.visit("https://www.saucedemo.com/")
        LoginPage.doLogin(user.username, user.password)
        cy.url().should("eq", "https://www.saucedemo.com/inventory.html")
        // })
        // cy.visit("https://www.saucedemo.com/inventory.html")

    })

    context("Navigation du dashboard", () => {

        it("afficher le menu burger", () => {
            Dashboard.elements.menuButton().should("be.visible")
        })

        it("ouvrir le menu en cliquant sur le bouton menu", () => {
            Dashboard.clickBoutonMenu()
            Dashboard.elements.logoutButton().should("be.visible")
        })

        it("permettre de se déconnecter", () => {
            Dashboard.clickLogoutButton()
            cy.url().should("eq", "https://www.saucedemo.com/")
            LoginPage.elements.loginButton().should("be.visible")
        })
    })

    context("Vérification des éléments du dashboard", () => {
        it("être sur la page d'inventaire après connexion", () => {
            cy.url().should("eq", "https://www.saucedemo.com/inventory.html")
        })

        it("afficher le bouton menu", () => {
            Dashboard.elements.menuButton().should("be.visible")
        })
    })


})
