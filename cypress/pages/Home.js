class Home {

    visitPage(url) {
        cy.visit(url)
    }

    typeCat(p1,p2,p3) {
        cy.get('[type="search"]').type(p1)
        cy.get('.product').each(($product) => {
            if (
                $product.text().includes(p2) ||
                $product.text().includes(p3)
            ) {
                cy.wrap($product)
                    .find('[type="button"]')
                    .click();
            }
        });
    }

    clickOnMart()
    {
        cy.get('[alt="Cart"]').click()
    }

     clickOnCheckout()
    {
        cy.contains('PROCEED TO CHECKOUT').click()
    }
}
export default Home