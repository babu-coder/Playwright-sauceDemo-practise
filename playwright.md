# List all tests Playwright can find
npx playwright test --list

# Show Playwright configuration
npx playwright show-config

# Run with more verbose output
npx playwright test --debug

# Run tests in headed mode 
npx playwright test --headed

# Run specific test
npx playwright test -g "Complete end-to-end purchase flow"

# Run with UI mode 
npx playwright test --ui

# Run in debug mode 
npx playwright test --debug

# Run on specific browser
npx playwright test --project=chromium

# View HTML report
npx playwright show-report

# Initialize a new Node.js project 
npm init -y

# Install Playwright
npm init playwright@latest

# OR if you prefer to install manually:
npm install -D @playwright/test

# Install browsers
npx playwright install

# Test case
 1. Complete end-to-end purchase flow
 2. Form validation (missing fields)
 3. Checkout cancellation
 4. Add/remove items from cart
 5. User logout
 6. Invalid login credentials
 7. Navigation flows

 Complete end-to-end purchase flow 
1. SauceDemo E2E Tests with Page Object Model 
2. Verify checkout form validation - missing first name     
3. Verify checkout form validation - missing last name      
4. Verify checkout form validation - missing postal code   
5. Cancel checkout from step one and return to cart        
6. Cancel checkout from step two and return to products    
7. Add and remove items from cart 
8. Verify logout functionality 
9. Verify invalid login credentials 
10. Return to products from checkout complete page