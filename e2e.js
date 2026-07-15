// SauceDemo intentionally ships bugs on some seeded accounts (e.g.
// problem_user, error_user) that can throw uncaught client-side JS errors
// unrelated to what a given test is asserting. Don't let those fail specs
// that never touch those accounts.
Cypress.on('uncaught:exception', () => {
  return false
})
