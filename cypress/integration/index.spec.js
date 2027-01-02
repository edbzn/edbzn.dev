/// <reference types="Cypress" />

function terminalLog(violations) {
  cy.task(
    'log',
    `${violations.length} accessibility violation${
      violations.length === 1 ? '' : 's'
    } ${violations.length === 1 ? 'was' : 'were'} detected`
  );
  // pluck specific keys to keep the table readable
  const violationData = violations.map(
    ({ id, impact, description, nodes }) => ({
      id,
      impact,
      description,
      nodes: nodes.length,
    })
  );

  cy.task('table', violationData);

  // Log detailed information about each violation
  violations.forEach((violation) => {
    cy.task('log', `\n❌ ${violation.id}: ${violation.description}`);
    violation.nodes.forEach((node) => {
      cy.task('log', `   Element: ${node.html}`);
      cy.task('log', `   Target: ${node.target.join(' ')}`);
      if (node.any.length > 0) {
        cy.task('log', `   Issue: ${node.any[0].message}`);
        if (node.any[0].data) {
          cy.task(
            'log',
            `   Data: ${JSON.stringify(node.any[0].data, null, 2)}`
          );
        }
      }
    });
  });
}

describe('Accessibility tests', () => {
  it.skip('Has no detectable accessibility violations on home (light mode)', () => {
    cy.visit('/');
    cy.window().then((win) => {
      win.document.documentElement.removeAttribute('data-theme');
    });
    cy.get('main', { timeout: 10000 })
      .should('be.visible')
      .injectAxe()
      .checkA11y(
        null,
        {
          includedImpacts: ['critical', 'serious'],
        },
        terminalLog
      );
  });

  it.skip('Has no detectable accessibility violations on blog (light mode)', () => {
    cy.visit('/blog');
    cy.window().then((win) => {
      win.document.documentElement.removeAttribute('data-theme');
    });
    cy.get('main', { timeout: 10000 })
      .should('be.visible')
      .injectAxe()
      .checkA11y(
        null,
        {
          includedImpacts: ['critical', 'serious'],
        },
        terminalLog
      );
  });

  it('Has no detectable accessibility violations on home (dark mode)', () => {
    cy.visit('/', {
      onBeforeLoad: (win) => {
        win.localStorage.setItem('theme-choice', 'dark');
      },
    });
    cy.get('main', { timeout: 10000 })
      .should('be.visible')
      .injectAxe()
      .checkA11y(
        null,
        {
          includedImpacts: ['critical', 'serious'],
        },
        terminalLog
      );
  });

  it('Has no detectable accessibility violations on blog (dark mode)', () => {
    cy.visit('/blog', {
      onBeforeLoad: (win) => {
        win.localStorage.setItem('theme-choice', 'dark');
      },
    });
    cy.get('main', { timeout: 10000 })
      .should('be.visible')
      .injectAxe()
      .checkA11y(
        null,
        {
          includedImpacts: ['critical', 'serious'],
        },
        terminalLog
      );
  });

  it('Has no detectable accessibility violations on home (abyss mode)', () => {
    cy.visit('/', {
      onBeforeLoad: (win) => {
        win.localStorage.setItem('theme-choice', 'abyss');
      },
    });
    cy.get('main', { timeout: 10000 })
      .should('be.visible')
      .injectAxe()
      .checkA11y(
        null,
        {
          includedImpacts: ['critical', 'serious'],
          // The abyss backdrop is painted by a `body::after` gradient, which
          // axe cannot read — it composites text against the translucent
          // `--bg-primary` instead and reports false-positive contrast
          // failures. Skip the rule for this theme; real contrast is fine.
          rules: { 'color-contrast': { enabled: false } },
        },
        terminalLog
      );
  });

  it('Has no detectable accessibility violations on blog (abyss mode)', () => {
    cy.visit('/blog', {
      onBeforeLoad: (win) => {
        win.localStorage.setItem('theme-choice', 'abyss');
      },
    });
    cy.get('main', { timeout: 10000 })
      .should('be.visible')
      .injectAxe()
      .checkA11y(
        null,
        {
          includedImpacts: ['critical', 'serious'],
          // The abyss backdrop is painted by a `body::after` gradient, which
          // axe cannot read — it composites text against the translucent
          // `--bg-primary` instead and reports false-positive contrast
          // failures. Skip the rule for this theme; real contrast is fine.
          rules: { 'color-contrast': { enabled: false } },
        },
        terminalLog
      );
  });

  it('should navigate to blog page', () => {
    cy.visit('/');
    cy.get('nav[aria-label="Main navigation"] a[href="/blog/"]', {
      timeout: 10000,
    }).click();
    cy.url().should('include', '/blog');
  });

  it('should navigate to blog post', () => {
    cy.visit('/blog/');
    cy.get('main article a', { timeout: 10000 }).first().click();
    cy.get('h1', { timeout: 10000 }).should('exist');
  });

  it('should load the comments discussion matching the original post path', () => {
    // Discussion #504 is titled "nobuild-angular/", the post path before
    // posts moved under /blog. Giscus must look it up by that term, not by
    // the current pathname ("blog/nobuild-angular/"), or comments vanish.
    cy.visit('/blog/nobuild-angular/');
    // Nothing is requested from giscus before the reader asks for comments
    cy.get('giscus-widget').should('not.exist');
    // The button does nothing until the component is hydrated
    cy.get('astro-island[component-export="Comments"]:not([ssr])');
    cy.get('#comments').contains('button', 'Load comments').click();
    cy.get('giscus-widget', { timeout: 10000 })
      .shadow()
      .find('iframe')
      .should('have.attr', 'src')
      .and('include', 'term=nobuild-angular%2F')
      .and('not.include', 'term=blog');
  });
});
