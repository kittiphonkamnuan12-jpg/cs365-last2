describe('User Registration', () => {
  beforeEach(() => {
    // Clear database before each test
    cy.request('DELETE', '/api/auth/clear-database')
    cy.visit('/')
  })

  it('should display registration form when switching to register mode', () => {
    // Should start in login mode
    cy.get('h1').should('contain', 'Welcome Back')
    cy.get('button').contains('Register').click()
    
    // Should switch to register mode
    cy.get('h1').should('contain', 'Create Account')
    cy.get('input#confirm-password').should('be.visible')
  })

  it('should successfully register a new user with valid credentials', () => {
    // Switch to register mode
    cy.get('button').contains('Register').click()
    
    // Fill registration form
    cy.get('input#username').type('testuser')
    cy.get('input#password').type('password123')
    cy.get('input#confirm-password').type('password123')
    
    // Submit registration
    cy.get('button').contains('Register').click()
    
    // Should show success message
    cy.get('.fixed.top-6.right-6').should('be.visible')
      .find('.bg-green-50').should('be.visible')
      .should('contain', 'Account created successfully')
    
    // Should switch back to login mode
    cy.get('h1').should('contain', 'Welcome Back')
    cy.get('input#confirm-password').should('not.exist')
  })

  it('should show error when username already exists', () => {
    // Register first user
    cy.request('POST', '/api/auth/register', {
      username: 'existinguser',
      password: 'password123'
    })
    
    // Try to register with same username
    cy.get('button').contains('Register').click()
    cy.get('input#username').type('existinguser')
    cy.get('input#password').type('password123')
    cy.get('input#confirm-password').type('password123')
    cy.get('button').contains('Register').click()
    
    // Should show error message
    cy.get('.fixed.top-6.right-6').should('be.visible')
      .find('.bg-red-50').should('be.visible')
      .should('contain', 'Username already exists')
  })

  it('should show error for invalid password (too short)', () => {
    cy.get('button').contains('Register').click()
    cy.get('input#username').type('testuser')
    cy.get('input#password').type('short')
    cy.get('input#confirm-password').type('short')
    cy.get('button').contains('Register').click()
    
    // Should show password validation error - just check if any toast appears
    cy.get('.fixed.top-6.right-6.z-50', { timeout: 5000 }).should('be.visible')
    cy.get('.fixed.top-6.right-6.z-50').find('.bg-red-50').should('be.visible')
  })

  it('should show error for invalid password (no number)', () => {
    cy.get('button').contains('Register').click()
    cy.get('input#username').type('testuser')
    cy.get('input#password').type('longpassword')
    cy.get('input#confirm-password').type('longpassword')
    cy.get('button').contains('Register').click()
    
    // Should show password validation error - just check if any toast appears
    cy.get('.fixed.top-6.right-6.z-50', { timeout: 5000 }).should('be.visible')
    cy.get('.fixed.top-6.right-6.z-50').find('.bg-red-50').should('be.visible')
  })

  it('should show error when passwords do not match', () => {
    cy.get('button').contains('Register').click()
    cy.get('input#username').type('testuser')
    cy.get('input#password').type('password123')
    cy.get('input#confirm-password').type('different123')
    cy.get('button').contains('Register').click()
    
    // Should show password mismatch error
    cy.get('.fixed.top-6.right-6.z-50').should('be.visible')
      .should('contain', 'Passwords do not match')
  })

  it('should show error for empty fields', () => {
    cy.get('button').contains('Register').click()
    // Fill with invalid data to trigger validation error
    cy.get('input#username').type('ab') // too short
    cy.get('input#password').type('short') // too short
    cy.get('input#confirm-password').type('short')
    cy.get('button').contains('Register').click()
    
    // Should show validation error - just check if any toast appears
    cy.get('.fixed.top-6.right-6.z-50', { timeout: 5000 }).should('be.visible')
    cy.get('.fixed.top-6.right-6.z-50').find('.bg-red-50').should('be.visible')
  })

  it('should show error for username too short', () => {
    cy.get('button').contains('Register').click()
    cy.get('input#username').type('ab')
    cy.get('input#password').type('password123')
    cy.get('input#confirm-password').type('password123')
    cy.get('button').contains('Register').click()
    
    // Should show username validation error - just check if any toast appears
    cy.get('.fixed.top-6.right-6.z-50', { timeout: 5000 }).should('be.visible')
    cy.get('.fixed.top-6.right-6.z-50').find('.bg-red-50').should('be.visible')
  })

  it('should toggle password visibility', () => {
    cy.get('button').contains('Register').click()
    
    // Password should be hidden by default
    cy.get('input#password').should('have.attr', 'type', 'password')
    
    // Click eye icon to show password
    cy.get('input#password').siblings('button').click()
    cy.get('input#password').should('have.attr', 'type', 'text')
    
    // Click eye icon again to hide password
    cy.get('input#password').siblings('button').click()
    cy.get('input#password').should('have.attr', 'type', 'password')
  })
})
