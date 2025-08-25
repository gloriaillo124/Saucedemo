/// <reference types="cypress" />
import LoginPage from "../../pages/login.page.js"
import CartPage from "../../pages/cart.page.js"
import CheckoutPage from "../../pages/checkout.page.js"

describe("Test de la fonctionnalité de checkout", () => {
    before(() => {
        cy.fixture("login_credentials").then(function (login_credentials) {
            this.valid_credential = login_credentials.valid
        })
    })

    beforeEach(function () {
        // Connexion avant chaque test avec le premier utilisateur valide
        const user = this.valid_credential[0]
        cy.visit("https://www.saucedemo.com/")
        LoginPage.doLogin(user.username, user.password)
        cy.url().should("eq", "https://www.saucedemo.com/inventory.html")

        // Ajouter un article au panier et naviguer vers checkout
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
        CartPage.clickCartIcon()
        CartPage.clickCheckout()
    })

    context("Checkout Step One - Informations personnelles",{tags : ['@regression','@checkoutStepOne']}, () => {
        it("afficher la page d'informations personnelles", () => {
            CheckoutPage.verifyStepOneTitle()
            CheckoutPage.elements.firstNameInput().should("be.visible")
            CheckoutPage.elements.lastNameInput().should("be.visible")
            CheckoutPage.elements.postalCodeInput().should("be.visible")
            CheckoutPage.elements.continueButton().should("be.visible")
            CheckoutPage.elements.cancelButton().should("be.visible")
        })

        it("pouvoir remplir les informations personnelles", () => {
            CheckoutPage.fillFirstName("Oumar")
            CheckoutPage.fillLastName("Adams")
            CheckoutPage.fillPostalCode("12345")

            CheckoutPage.elements.firstNameInput().should("have.value", "Oumar")
            CheckoutPage.elements.lastNameInput().should("have.value", "Adams")
            CheckoutPage.elements.postalCodeInput().should("have.value", "12345")
        })

        it("pouvoir continuer avec des informations valides", () => {
            CheckoutPage.fillCheckoutInformation("Oumar", "Adams", "12345")
            CheckoutPage.clickContinue()

            cy.url().should("eq", "https://www.saucedemo.com/checkout-step-two.html")
            CheckoutPage.verifyStepTwoTitle()
        })

        it("pouvoir annuler et retourner au panier", () => {
            CheckoutPage.clickCancel()
            cy.url().should("eq", "https://www.saucedemo.com/cart.html")
        })
    })

    context("Validation des champs obligatoires",{tags : ['@regression','@checkout']},() => {
        it("afficher une erreur si le prénom est manquant", () => {
            CheckoutPage.fillLastName("Adams")
            CheckoutPage.fillPostalCode("12345")
            CheckoutPage.clickContinue()

            CheckoutPage.verifyErrorMessage("Error: First Name is required")
        })

        it("afficher une erreur si le nom est manquant", () => {
            CheckoutPage.fillFirstName("Oumar")
            CheckoutPage.fillPostalCode("12345")
            CheckoutPage.clickContinue()

            CheckoutPage.verifyErrorMessage("Error: Last Name is required")
        })

        it("afficher une erreur si le code postal est manquant", () => {
            CheckoutPage.fillFirstName("Oumar")
            CheckoutPage.fillLastName("Adams")
            CheckoutPage.clickContinue()

            CheckoutPage.verifyErrorMessage("Error: Postal Code is required")
        })

        it("afficher une erreur si tous les champs sont vides", () => {
            CheckoutPage.clickContinue()
            CheckoutPage.verifyErrorMessage("Error: First Name is required")
        })
    })

    context("Checkout Step Two - Overview", () => {
        beforeEach(() => {
            // Remplir les informations et continuer
            CheckoutPage.fillCheckoutInformation("Oumar", "Adams", "12345")
            CheckoutPage.clickContinue()
        })

        it("afficher la page de résumé de commande", () => {
            CheckoutPage.verifyStepTwoTitle()
            CheckoutPage.elements.checkoutSummary().should("be.visible")
            CheckoutPage.elements.finishButton().should("be.visible")
            CheckoutPage.elements.cancelButton().should("be.visible")
        })

        it("afficher les articles dans le résumé", () => {
            CheckoutPage.verifySummaryItemsCount(1)
            CheckoutPage.verifySummaryContainsItem("Sauce Labs Backpack")
        })

        it("afficher les informations de prix", () => {
            CheckoutPage.elements.summarySubtotal().should("be.visible")
            CheckoutPage.elements.summaryTax().should("be.visible")
            CheckoutPage.elements.summaryTotal().should("be.visible")
        })

        it("pouvoir finaliser la commande", () => {
            CheckoutPage.clickFinish()
            cy.url().should("eq", "https://www.saucedemo.com/checkout-complete.html")
            CheckoutPage.verifyCompleteTitle()
        })

        it("pouvoir annuler et retourner au panier", () => {
            CheckoutPage.clickCancel()
            cy.url().should("eq", "https://www.saucedemo.com/cart.html")
        })
    })

    context("Checkout Complete", () => {
        beforeEach(() => {
            // Compléter tout le processus de checkout
            CheckoutPage.completeCheckout("Oumar", "Adams", "12345")
        })

        it("afficher la page de confirmation", () => {
            CheckoutPage.verifyCompleteTitle()
            CheckoutPage.verifyOrderComplete()
            CheckoutPage.elements.backHomeButton().should("be.visible")
        })

        it("pouvoir retourner à la page d'accueil", () => {
            CheckoutPage.clickBackHome()
            cy.url().should("eq", "https://www.saucedemo.com/inventory.html")
        })

        it("vider le panier après la commande", () => {
            CheckoutPage.elements.cartBadge().should("not.exist")
        })
    })

    context("Processus complet de checkout", () => {
        it("pouvoir compléter tout le processus avec plusieurs articles", () => {
            // Ajouter des articles supplémentaires
            cy.visit("https://www.saucedemo.com/inventory.html")
            cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()
            cy.get('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click()

            // Aller au panier et checkout
            CartPage.clickCartIcon()
            CartPage.clickCheckout()

            // Compléter le processus
            CheckoutPage.completeCheckout("Jane", "Smith", "54321")

            // Vérifier la completion
            CheckoutPage.verifyOrderComplete()
            CheckoutPage.elements.cartBadge().should("not.exist")
        })

        it("pouvoir compléter le checkout avec des données différentes", () => {
            const testData = [
                { firstName: "Momo", lastName: "Henni", postalCode: "11111" },
                { firstName: "Nanga", lastName: "Boko", postalCode: "22222" },
                { firstName: "Big", lastName: "Kaya", postalCode: "33333" }
            ]

            testData.forEach(data => {
                cy.visit("https://www.saucedemo.com/inventory.html")
                cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
                CartPage.clickCartIcon()
                CartPage.clickCheckout()

                CheckoutPage.completeCheckout(data.firstName, data.lastName, data.postalCode)
                CheckoutPage.verifyOrderComplete()

                CheckoutPage.clickBackHome()
            })
        })
    })

    context("Test avec différents utilisateurs", () => {
        it("fonctionner pour tous les utilisateurs valides", function () {
            this.valid_credential.forEach(user => {
                cy.visit("https://www.saucedemo.com/")
                LoginPage.doLogin(user.username, user.password)
                cy.url().should("eq", "https://www.saucedemo.com/inventory.html")

                // Ajouter un article et faire le checkout
                cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
                CartPage.clickCartIcon()
                CartPage.clickCheckout()

                // Compléter le processus
                CheckoutPage.completeCheckout("Test", "User", "12345")
                CheckoutPage.verifyOrderComplete()

                CheckoutPage.clickBackHome()
                cy.url().should("eq", "https://www.saucedemo.com/inventory.html")
            })
        })
    })
})