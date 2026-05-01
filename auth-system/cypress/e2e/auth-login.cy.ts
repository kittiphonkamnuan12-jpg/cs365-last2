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
    
    // Should show error message
    cy.get('.fixed.top-6.right-6.z-50').should('be.visible')
      .should('contain', 'Invalid username or password')
  })

  it('should show error for empty fields', () => {
    cy.get('button').contains('Login').click()
    
    // Should show validation error
    cy.get('.fixed.top-6.right-6').should('be.visible')
      .find('.bg-red-50').should('be.visible')
      .should('contain', 'Please fill in all fields correctly')
  })

  it('should show error for empty username', () => {
    cy.get('input#password').type('password123')
    cy.get('button').contains('Login').click()
    
    // Should show validation error
    cy.get('.fixed.top-6.right-6').should('be.visible')
      .find('.bg-red-50').should('be.visible')
      .should('contain', 'Please fill in all fields correctly')
  })

  it('should show error for empty password', () => {
    cy.get('input#username').type('testuser')
    cy.get('button').contains('Login').click()
    
    // Should show validation error
    cy.get('.fixed.top-6.right-6').should('be.visible')
      .find('.bg-red-50').should('be.visible')
      .should('contain', 'Please fill in all fields correctly')
  })

  it('should toggle password visibility in login mode', () => {
    const passwordInput = cy.get('input#password')
    const eyeIcon = cy.get('button').contains('Login').siblings().find('svg').first()
    
    // Password should be hidden by default
    passwordInput.should('have.attr', 'type', 'password')
    
    // Click eye icon to show password
    eyeIcon.click()
    passwordInput.should('have.attr', 'type', 'text')
    
    // Click eye icon again to hide password
    eyeIcon.click()
    passwordInput.should('have.attr', 'type', 'password')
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
    
    // Check localStorage for token and user data
    cy.window().then((win) => {
      expect(win.localStorage.getItem('auth_token')).to.exist
      expect(win.localStorage.getItem('user')).to.exist
      
      const user = JSON.parse(win.localStorage.getItem('user') || '{}')
      expect(user.username).to.equal('testuser')
      expect(user.id).to.be.a('number')
    })
  })

  it('should show loading state during login', () => {
    cy.get('input#username').type('testuser')
    cy.get('input#password').type('password123')
    cy.get('button').contains('Login').click()
    
    // Should show loading spinner
    cy.get('button').contains('Processing...').should('be.visible')
    cy.get('button').find('svg[viewBox="0 0 24 24"]').should('be.visible')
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
