describe('Mindomo Templates flow', () => {
  it('allows a user to search and open a template', () => {
    cy.visit('https://www.mindomo.com/templates')

    cy.get('input[placeholder*="Search"]')
      .filter(':visible')
      .first()
      .type('project{enter}')

    cy.url().should('include', 'search?q=project')

    cy.contains('a', /Modello di progetto|table|Lesson Planner/i)
      .should('be.visible')
      .first()
      .click()

    cy.url().should('include', '/templates/')
  })
})


//Test to explain