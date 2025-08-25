class CartPage {

    elements = {
        cartIcon: () => cy.get(".shopping_cart_link"),
        continueShoppingButton: () => cy.get("#continue-shopping"),
        checkoutButton: () => cy.get("#checkout"),
        removeButton: () => cy.get('[data-test^="remove-"]'),

        cartBadge: () => cy.get(".shopping_cart_badge"),
        cartList: () => cy.get(".cart_list"),
        cartItems: () => cy.get(".cart_item"),
        cartItemName: () => cy.get(".inventory_item_name"),
        cartItemPrice: () => cy.get(".inventory_item_price"),
        cartItemQuantity: () => cy.get(".cart_quantity"),
        cartTitle: () => cy.get('[data-test="title"]'),
        cartQuantityLabel: () => cy.get('[data-test="item-quantity"]'),
        cartDescription: () => cy.get('[data-test="item-description"]')
    }

    clickCartIcon() {
        this.elements.cartIcon().click();
    }

    clickContinueShopping() {
        this.elements.continueShoppingButton().click();
    }

    clickCheckout() {
        this.elements.checkoutButton().click();
    }

    removeItemFromCart(itemName) {
        this.elements.removeButton().contains(itemName).click();
    }

    removeAllItemsFromCart() {
        this.elements.removeButton().each(($btn) => {
            cy.wrap($btn).click();
        });
    }

    //Elmt de la liste de produit
    getCartItemsCount() {
        return this.elements.cartItems().its('length');
    }

    //L'icone qui affiche le nbre de produits
    getCartBadgeNumber() {
        return this.elements.cartBadge().invoke('text');
    }

    verifyCartIsEmpty() {
        this.elements.cartItems().should('not.exist');
    }

    verifyCartContainsItem(itemName) {
        this.elements.cartItemName().should('contain', itemName);
    }

    verifyCartItemsCount(expectedCount) {
        if (expectedCount === 0) {
            this.elements.cartItems().should('not.exist');
        } else {
            this.elements.cartItems().should('have.length', expectedCount);
        }
    }

    verifyCartBadgeCount(expectedCount) {
        if (expectedCount === 0) {
            this.elements.cartBadge().should('not.exist');
        } else {
            this.elements.cartBadge().should('contain', expectedCount);
        }
    }
}

export default new CartPage;
