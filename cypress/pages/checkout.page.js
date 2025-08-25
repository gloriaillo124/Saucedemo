class CheckoutPage {

    elements = {
        // Checkout Step One - Informations personnelles
        firstNameInput: () => cy.get('[data-test="firstName"]'),
        lastNameInput: () => cy.get('[data-test="lastName"]'),
        postalCodeInput: () => cy.get('[data-test="postalCode"]'),
        continueButton: () => cy.get('[data-test="continue"]'),
        cancelButton: () => cy.get('[data-test="cancel"]'),
        errorMessage: () => cy.get('[data-test="error"]'),
        
        // Checkout Step Two - Overview
        checkoutSummary: () => cy.get('.checkout_summary_container'),
        summaryItems: () => cy.get('.cart_item'),
        summaryItemName: () => cy.get('.inventory_item_name'),
        summaryItemPrice: () => cy.get('.inventory_item_price'),
        summaryQuantity: () => cy.get('.summary_quantity'),
        summarySubtotal: () => cy.get('.summary_subtotal_label'),
        summaryTax: () => cy.get('.summary_tax_label'),
        summaryTotal: () => cy.get('.summary_total_label'),
        finishButton: () => cy.get('[data-test="finish"]'),
        
        // Checkout Complete
        completeHeader: () => cy.get('.complete-header'),
        completeText: () => cy.get('.complete-text'),
        backHomeButton: () => cy.get('[data-test="back-to-products"]'),
        
        // Communs
        pageTitle: () => cy.get('[data-test="title"]'),
        cartIcon: () => cy.get('.shopping_cart_link'),
        cartBadge: () => cy.get('.shopping_cart_badge')
    }

    // Méthodes pour Step One
    fillFirstName(firstName) {
        this.elements.firstNameInput().clear().type(firstName);
    }

    fillLastName(lastName) {
        this.elements.lastNameInput().clear().type(lastName);
    }

    fillPostalCode(postalCode) {
        this.elements.postalCodeInput().clear().type(postalCode);
    }

    fillCheckoutInformation(firstName, lastName, postalCode) {
        this.fillFirstName(firstName);
        this.fillLastName(lastName);
        this.fillPostalCode(postalCode);
    }

    clickContinue() {
        this.elements.continueButton().click();
    }

    clickCancel() {
        this.elements.cancelButton().click();
    }

    clearAllFields() {
        this.elements.firstNameInput().clear();
        this.elements.lastNameInput().clear();
        this.elements.postalCodeInput().clear();
    }

    // Méthodes pour Step Two
    clickFinish() {
        this.elements.finishButton().click();
    }

    // Méthodes pour Complete
    clickBackHome() {
        this.elements.backHomeButton().click();
    }

    // Méthodes de vérification
    verifyStepOneTitle() {
        this.elements.pageTitle().should('contain', 'Checkout: Your Information');
    }

    verifyStepTwoTitle() {
        this.elements.pageTitle().should('contain', 'Checkout: Overview');
    }

    verifyCompleteTitle() {
        this.elements.pageTitle().should('contain', 'Checkout: Complete!');
    }

    verifyErrorMessage(expectedMessage) {
        this.elements.errorMessage().should('be.visible').and('contain', expectedMessage);
    }

    verifySummaryContainsItem(itemName) {
        this.elements.summaryItemName().should('contain', itemName);
    }

    verifySummaryItemsCount(expectedCount) {
        this.elements.summaryItems().should('have.length', expectedCount);
    }

    verifyOrderComplete() {
        this.elements.completeHeader().should('contain', 'Thank you for your order!');
        this.elements.completeText().should('be.visible');
    }

    // Processus complet de checkout
    completeCheckout(firstName, lastName, postalCode) {
        this.fillCheckoutInformation(firstName, lastName, postalCode);
        this.clickContinue();
        this.clickFinish();
    }

}

export default new CheckoutPage;