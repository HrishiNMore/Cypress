import Home from '../pages/Home';
import CartPage from '../pages/CartPage';
import Final from '../pages/Final';

describe('SauceDemo POM Test', () => {

  let userData;
  const home = new Home();
  const cartPage = new CartPage();
  const final = new Final();

  before(() => {
    cy.fixture('example').then((data) => {
      userData = data;
    });
  });

  it('PROJ-T123 Login works1', () => {
    home.visitPage(userData.url);
    home.typeCat(userData.hp1,userData.hp2,userData.hp3);
    home.clickOnMart();
    home.clickOnCheckout();
    cy.wait(2000);
    
    cartPage.assertion();
    cartPage.clickOnPlaceOrder();

    final.proceedPro();
    cy.wait(9000);
    
  });

  it('PROJ-T123 Login works2', () => {
     home.visitPage(userData.url);
     //cy.contains('Top Deals').click();
     cy.contains('Top Deals').invoke('removeAttr', 'target').click();
     cy.get('table tbody tr').each(($row) => {
            cy.wrap($row).find('td:first-child').then(($cell) => {
                cy.log($cell.text());
                
            });
          });

     

    //  cy.get('#search-field').type("whwt");

  });

});
