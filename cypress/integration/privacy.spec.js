/// <reference types="Cypress" />

const checkA11y = () =>
  cy.injectAxe().checkA11y(null, { includedImpacts: ['critical', 'serious'] });

describe('Privacy', () => {
  it('should ask for consent until a choice is made', () => {
    cy.visit('/');
    cy.get('#consent').should('be.visible');
    cy.get('#consent').contains('button', 'Refuse').click();
    cy.get('#consent').should('not.be.visible');
    cy.reload();
    cy.get('#consent').should('not.be.visible');
  });

  it('should let visitors change their choice', () => {
    cy.visit('/');
    cy.get('#consent').contains('button', 'Accept').click();
    cy.get('footer [data-consent-open]').click();
    cy.get('#consent').should('be.visible');
    cy.get('#consent')
      .contains('button', 'Refuse')
      .click()
      .then(() => {
        const consent = JSON.parse(localStorage.getItem('edbzn:consent'));
        expect(consent.analytics).to.equal('refused');
      });
  });

  it('should ask again after six months', () => {
    cy.visit('/', {
      onBeforeLoad: (win) => {
        const date = Date.now() - 200 * 24 * 60 * 60 * 1000;
        win.localStorage.setItem(
          'edbzn:consent',
          JSON.stringify({ analytics: 'refused', date })
        );
      },
    });
    cy.get('#consent').should('be.visible');
  });

  it('should load embeds on click only', () => {
    cy.visit('/blog/nobuild-angular/');
    cy.get('.embed').should('exist');
    cy.get('iframe').should('not.exist');
    cy.get('[data-embed-load]').click();
    cy.get('.embed iframe')
      .should('have.attr', 'src')
      .and('include', 'https://stackblitz.com/edit/');
  });

  it('should have no accessibility violations on the privacy page', () => {
    cy.visit('/privacy/', {
      onBeforeLoad: (win) => win.localStorage.setItem('theme-choice', 'dark'),
    });
    cy.get('#consent').should('be.visible');
    checkA11y();
  });
});
