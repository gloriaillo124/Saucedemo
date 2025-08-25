/// <reference types="cypress" />

import LoginPage from "../../pages/login.page.js"
import CartPage from "../../pages/cart.page.js"

describe("Test de la fonctionnalité du panier", () => {
    before(() => {
        cy.fixture("login_credentials").then(function (login_credentials) {
            this.valid_credential = login_credentials.valid
        })
    })

    beforeEach(function () {
        const user = this.valid_credential[0]
            cy.visit("https://www.saucedemo.com/")
            LoginPage.doLogin(user.username, user.password)
            cy.url().should("eq", "https://www.saucedemo.com/inventory.html")
    })

    context("Navigation vers le panier", () => {
        it("Afficher l'icône du panier", () => {
            CartPage.elements.cartIcon().should("be.visible")
        })

        it("Naviguer vers la page du panier", () => {
            CartPage.clickCartIcon()
            cy.url().should("eq", "https://www.saucedemo.com/cart.html")
            CartPage.elements.cartTitle().should("contain", "Your Cart")
        })

        it("Afficher le bouton 'Continue Shopping'", () => {
            CartPage.clickCartIcon()
            CartPage.elements.continueShoppingButton().should("be.visible")
        })

        it("Retourner à la page d'inventaire", () => {
            CartPage.clickCartIcon()
            CartPage.clickContinueShopping()
            cy.url().should("eq", "https://www.saucedemo.com/inventory.html")
        })
    })

    context("Panier vide", () => {
        it("Afficher un panier vide initialement", () => {
            CartPage.clickCartIcon()
            CartPage.verifyCartIsEmpty()
            CartPage.elements.cartBadge().should("not.exist")
        })

        it("Afficher le bouton checkout même avec un panier vide", () => {
            CartPage.clickCartIcon()
            CartPage.elements.checkoutButton().should("be.visible")
        })
    })

    context("Ajout d'articles au panier", () => {
        it("Ajouter un article au panier", () => {
            // Ajouter un article depuis la page d'inventaire
            cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
            
            // Vérifier que le badge du panier affiche 1
            CartPage.verifyCartBadgeCount(1)
            
            // Aller au panier et vérifier l'article
            CartPage.clickCartIcon()
            CartPage.verifyCartItemsCount(1)
            CartPage.verifyCartContainsItem("Sauce Labs Backpack")
        })

        it("Ajouter plusieurs articles au panier", () => {
            // Ajout de plusieurs articles
            cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
            cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()
            cy.get('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click()
            
            // Vérifier le badge
            CartPage.verifyCartBadgeCount(3)
            
            // Vérifier dans le panier
            CartPage.clickCartIcon()
            CartPage.verifyCartItemsCount(3)
        })
    })

    context("Suppression d'articles du panier", () => {
        beforeEach(() => {
            // Ajouter des articles avant chaque test
            cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
            cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()
            CartPage.clickCartIcon()
        })

        it("Supprimer un article du panier", () => {
            CartPage.verifyCartItemsCount(2)
            
            // Supprimer un article
            cy.get('[data-test="remove-sauce-labs-backpack"]').click()
            
            // Vérifier que l'article a été supprimé
            CartPage.verifyCartItemsCount(1)
            CartPage.elements.cartItemName().should("not.contain", "Sauce Labs Backpack")
        })

        it("Supprimer tous les articles du panier", () => {
            CartPage.verifyCartItemsCount(2)
            
            // Supprimer tous les articles
            CartPage.removeAllItemsFromCart()
            
            // Vérifier que le panier est vide
            CartPage.verifyCartIsEmpty()
            CartPage.elements.cartBadge().should("not.exist")
        })
    })

    context("Processus de checkout", () => {
        it("Procéder au checkout avec des articles", () => {
            // Ajouter un article
            cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
            
            // Aller au panier
            CartPage.clickCartIcon()
            CartPage.verifyCartItemsCount(1)
            
            // Procéder au checkout
            CartPage.clickCheckout()
            cy.url().should("eq", "https://www.saucedemo.com/checkout-step-one.html")
        })

        it("Procéder au checkout même avec un panier vide", () => {
            CartPage.clickCartIcon()
            CartPage.verifyCartIsEmpty()
            
            CartPage.clickCheckout()
            cy.url().should("eq", "https://www.saucedemo.com/checkout-step-one.html")
        })
    })

   
})