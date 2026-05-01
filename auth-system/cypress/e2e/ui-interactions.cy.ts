describe('UI Interactions', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('should display glassmorphic design elements', () => {
    // Check for glassmorphic card
    cy.get('.relative.rounded-3xl').should('be.visible')
    
    // Check for animated background (canvas is behind form)
    cy.get('canvas').should('exist')
    
    // Check for gradient background
    cy.get('main').should('have.css', 'background').and('include', 'linear-gradient')
  })

  it('should toggle between login and register modes', () => {
    // Should start in login mode
    cy.get('h1').should('contain', 'Welcome Back')
    cy.get('input#confirm-password').should('not.exist')
    
    // Switch to register mode
    cy.get('button').contains('Register').click()
    cy.get('h1').should('contain', 'Create Account')
    cy.get('input#confirm-password').should('be.visible')
    
    // Switch back to login mode
    cy.get('button').contains('Login').click()
    cy.get('h1').should('contain', 'Welcome Back')
    cy.get('input#confirm-password').should('not.exist')
  })

  it('should show password validation hints', () => {
    cy.get('button').contains('Register').click()
    
    // Password hint should be visible
    cy.get('p').should('contain', 'Must be at least 8 characters and contain 1 number')
    
    // Type invalid password
    cy.get('input#password').type('short')
    cy.get('input#password').blur()
    
    // Hint should turn red
    cy.get('p').should('have.class', 'text-red-400')
    
    // Type valid password
    cy.get('input#password').clear().type('password123')
    cy.get('input#password').blur()
    
    // Hint should return to normal color
    cy.get('p').should('not.have.class', 'text-red-400')
  })

  it('should show form validation errors in real-time', () => {
    cy.get('button').contains('Register').click()
  
    // Type short username
    cy.get('input#username').type('ab')
    cy.get('input#username').blur()
  
    // Should show validation error
    cy.get('input#username').should('have.class', 'border-red-500/50')
  
    // Type valid username
    cy.get('input#username').clear().type('validuser')
    cy.get('input#username').blur()
  
    // Should remove validation error
    cy.get('input#username').should('not.have.class', 'border-red-500/50')
  })

  it('should display toast notifications with proper styling', () => {
    // Trigger an error to show toast
    cy.get('input#username').type('testuser')
    cy.get('input#password').type('wrongpassword')
    cy.get('button').contains('Login').click()
    
    // Wait for toast to appear and check it's visible
    cy.get('.fixed.top-6.right-6.z-50', { timeout: 10000 }).should('be.visible')
    cy.get('.fixed.top-6.right-6.z-50').find('.relative.flex.items-center.gap-3').should('be.visible')
    cy.get('.fixed.top-6.right-6.z-50').find('.rounded-2xl').should('be.visible')
    cy.get('.fixed.top-6.right-6.z-50').find('.bg-red-50').should('be.visible')
    cy.get('.fixed.top-6.right-6.z-50').find('button').find('svg').should('be.visible')
  })

  it('should have responsive design elements', () => {
    // Test mobile viewport
    cy.viewport(375, 667)
    cy.get('.relative.w-full.max-w-md').should('be.visible')
    cy.get('main').should('be.visible')
    
    // Test desktop viewport
    cy.viewport(1920, 1080)
    cy.get('.relative.w-full.max-w-md').should('be.visible')
    cy.get('main').should('be.visible')
  })

  it('should show loading states during form submission', () => {
    cy.get('input#username').type('testuser')
    cy.get('input#password').type('password123')
    
    // Intercept the request to delay it and ensure loading state is visible
    cy.intercept('POST', '/api/auth/login', {
      body: { success: false, message: 'Invalid username or password' },
      delay: 1000
    }).as('loginRequest')
    
    cy.get('button[type="submit"]').contains('Login').click()
  
    // Check for loading state
    cy.get('button[type="submit"]').contains('Processing...').should('be.visible')
    cy.get('button[type="submit"]').find('svg').should('be.visible')
    cy.get('button[type="submit"]').should('be.disabled')
  })

  it('should have proper accessibility attributes', () => {
    // Check for proper labels
    cy.get('label[for="username"]').should('be.visible')
    cy.get('label[for="password"]').should('be.visible')
    
    // Check for proper input types
    cy.get('input#username').should('have.attr', 'type', 'text')
    cy.get('input#password').should('have.attr', 'type', 'password')
    
    // Check for required attributes
    cy.get('input#username').should('have.attr', 'required')
    cy.get('input#password').should('have.attr', 'required')
  })

  it('should handle form submission with keyboard', () => {
    cy.get('input#username').type('testuser')
    cy.get('input#password').type('password123')
    
    // Submit with Enter key
    cy.get('input#password').type('{enter}')
    
    // Should trigger form submission
    cy.get('.fixed.top-6.right-6').should('be.visible')
  })

  it('should display footer links correctly', () => {
    // Check login mode footer
    cy.get('p').should('contain', "Don't have an account?")
    cy.get('button').should('contain', 'Sign up')
    
    // Switch to register mode
    cy.get('button').contains('Register').click()
    
    // Check register mode footer
    cy.get('p').should('contain', 'Already have an account?')
    cy.get('button').should('contain', 'Sign in')
  })

  it('should have proper hover states and transitions', () => {
    // Check button hover states
    cy.get('button').contains('Login').should('have.css', 'transition')
    
    // Check input hover states
    cy.get('input#username').should('have.css', 'transition')
    
    // Check link hover states
    cy.get('button').contains('Sign up').should('have.css', 'transition')
  })
})
