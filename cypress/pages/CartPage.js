class CartPage {
    assertion() {

        //right product are added or not
        cy.get('.product-name').each(($product) => {
            const productText = $product.text();

            expect(
                productText ==='Almonds - 1/4 Kg'||productText === 'Walnuts - 1/4 Kg'
            ).to.be.true;
        });
        
        //total product price are matches with addition
        let sum = 0;
        cy.get('table tbody tr').each(($row) => {
            cy.wrap($row).find('td:last-child').then(($cell) => {
                //cy.log($cell.text());
                sum += Number($cell.text().trim());
            });
        }).then(() => {
            cy.log(`Total sum is: ${sum}`);
            cy.get('.totAmt')
                .invoke('text')
                .then((totalText) => {
                    const uiTotal = Number(totalText.trim());
                    expect(uiTotal).to.equal(sum);
                });
        });



    }

    clickOnPlaceOrder()
    {
        cy.contains('Place Order').click()
    }

}
export default CartPage