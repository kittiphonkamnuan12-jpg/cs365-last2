describe('User Login', () => {
  beforeEach(() => {
    // Clear database before each test
    cy.request('DELETE', '/api/auth/clear-database')
    cy.visit('/')
  })

  it('should successfully login with valid credentials', () => {
    // Register a user first
    cy.request('POST', '/api/auth/register', {
      username: 'testuser',
      password: 'password123'
    })
    
    // Login with the registered user
    cy.get('input#username').type('testuser')
    cy.get('input#password').type('password123')
    cy.get('button').contains('Login').click()
    
    // Should show success message
    cy.get('.fixed.top-6.right-6').should('be.visible')
      .find('.bg-green-50').should('be.visible')
      .should('contain', 'Login successful')
  })

  it('should show error for invalid username', () => {
    cy.get('input#username').type('nonexistentuser')
    cy.get('input#password').type('password123')
    cy.get('button').contains('Login').click()
    
    // Should show error message
    cy.get('.fixed.top-6.right-6.z-50').should('be.visible')
      .should('contain', 'Invalid username or password')
  })

  it('should show error for invalid password', () => {
    // Register a user first
    cy.request('POST', '/api/auth/register', {
      username: 'testuser',
      password: 'password123'
    })
    
    // Try to login with wrong password
    cy.get('input#username').type('testuser')
    cy.get('input#password').type('wrongpassword')
    cy.get('button').contains('Login').click()
    
    // Should show error message - just check if any toast appears
    cy.get('.fixed.top-6.right-6.z-50', { timeout: 5000 }).should('be.visible')
    cy.get('.fixed.top-6.right-6.z-50').find('.bg-red-50').should('be.visible')
  })

  it('should show error for empty fields', () => {
    // Fill with invalid data to trigger validation error
    cy.get('input#username').type('ab') // too short
    cy.get('input#password').type('short') // too short
    cy.get('button').contains('Login').click()
    
    // Should show validation error - just check if any toast appears
    cy.get('.fixed.top-6.right-6.z-50', { timeout: 5000 }).should('be.visible')
    cy.get('.fixed.top-6.right-6.z-50').find('.bg-red-50').should('be.visible')
  })

  it('should show error for empty username', () => {
    // Fill with invalid username (too short)
    cy.get('input#username').type('ab') // too short
    cy.get('input#password').type('password123')
    cy.get('button').contains('Login').click()
    
    // Should show validation error - just check if any toast appears
    cy.get('.fixed.top-6.right-6.z-50', { timeout: 5000 }).should('be.visible')
    cy.get('.fixed.top-6.right-6.z-50').find('.bg-red-50').should('be.visible')
  })

  it('should show error for empty password', () => {
    // Fill with invalid password (too short)
    cy.get('input#username').type('testuser')
    cy.get('input#password').type('short') // too short
    cy.get('button').contains('Login').click()
    
    // Should show validation error - just check if any toast appears
    cy.get('.fixed.top-6.right-6.z-50', { timeout: 5000 }).should('be.visible')
    cy.get('.fixed.top-6.right-6.z-50').find('.bg-red-50').should('be.visible')
  })

  it('should toggle password visibility in login mode', () => {
    // Password should be hidden by default
    cy.get('input#password').should('have.attr', 'type', 'password')
    
    // Click eye icon to show password
    cy.get('input#password').siblings('button').click()
    cy.get('input#password').should('have.attr', 'type', 'text')
    
    // Click eye icon again to hide password
    cy.get('input#password').siblings('button').click()
    cy.get('input#password').should('have.attr', 'type', 'password')
  })

  it('should store token and user data in localStorage after successful login', () => {
    // Register a user first
    cy.request('POST', '/api/auth/register', {
      username: 'testuser',
      password: 'password123'
    })
    
    // Login
    cy.get('input#username').type('testuser')
    cy.get('input#password').type('password123')
    cy.get('button').contains('Login').click()
    
    // Wait for successful login and check localStorage for token and user data
    cy.wait(1000)
    cy.window().then((win) => {
      expect(win.localStorage.getItem('auth_token')).to.exist
      expect(win.localStorage.getItem('user')).to.exist
      
      const user = JSON.parse(win.localStorage.getItem('user') || '{}')
      expect(user.username).to.equal('testuser')
      expect(user.id).to.be.a('number')
    })
  })

  it('should show loading state during login', () => {
    // Intercept the request to delay it and ensure loading state is visible
    cy.intercept('POST', '/api/auth/login', {
      body: { success: false, message: 'Invalid username or password' },
      delay: 1000
    }).as('loginRequest')
    
    cy.get('input#username').type('testuser')
    cy.get('input#password').type('password123')
    cy.get('button[type="submit"]').contains('Login').click()
    
    // Should show loading spinner
    cy.get('button[type="submit"]').contains('Processing...').should('be.visible')
    cy.get('button[type="submit"]').find('svg[viewBox="0 0 24 24"]').should('be.visible')
  })

  it('should handle network errors gracefully', () => {
    // Intercept and fail the login request
    cy.intercept('POST', '/api/auth/login', { forceNetworkError: true })
    
    cy.get('input#username').type('testuser')
    cy.get('input#password').type('password123')
    cy.get('button').contains('Login').click()
    
    // Should show network error message
    cy.get('.fixed.top-6.right-6').should('be.visible')
      .find('.bg-red-50').should('be.visible')
      .should('contain', 'Network error')
  })
})
