/// <reference types="cypress" />

declare global {
  namespace Cypress {
    interface Chainable {
      register(username: string, password: string): Chainable<void>
      login(username: string, password: string): Chainable<void>
      clearDatabase(): Chainable<void>
      waitForToast(type: 'success' | 'error'): Chainable<void>
    }
  }
}

// Custom command for user registration
Cypress.Commands.add('register', (username: string, password: string) => {
  cy.get('input#username').clear().type(username)
  cy.get('input#password').clear().type(password)
  cy.get('input#confirm-password').should('be.visible').clear().type(password)
  cy.get('button').contains('Register').click()
})

// Custom command for user login
Cypress.Commands.add('login', (username: string, password: string) => {
  cy.get('input#username').clear().type(username)
  cy.get('input#password').clear().type(password)
  cy.get('button').contains('Login').click()
})

// Custom command to clear database (via API)
Cypress.Commands.add('clearDatabase', () => {
  cy.request('DELETE', '/api/auth/clear-database').its('status').should('equal', 200)
})

// Custom command to wait for toast notification
Cypress.Commands.add('waitForToast', (type: 'success' | 'error') => {
  cy.get('.fixed.top-6.right-6').should('be.visible')
    .find(`.${type === 'success' ? 'bg-green-50' : 'bg-red-50'}`)
    .should('be.visible')
})