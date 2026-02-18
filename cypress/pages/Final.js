class Final {

    proceedPro() {
        // Select by value

        cy.get('select').select('Algeria');
        // cy.wait(2000);
        cy.get('select').should('have.value', 'Algeria');
        cy.get('[type="checkbox"]').check({ force: true });
        cy.contains('Proceed').click()

        cy.get('a').eq(1)
            .invoke('text')
            .then((totalText) => {
                const uiTotal = totalText.trim();
                cy.log(`Total sum is: ${uiTotal}`);
            });

        cy.get('a').contains('Home').should('be.visible');
    }


}

export default Final