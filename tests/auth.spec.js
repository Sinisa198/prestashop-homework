const { test, expect } = require('@playwright/test');

test.describe('Login and Register functionality', () => {

  test('User can register', async ({ page }) => {
    await page.goto('https://demo.prestashop.com/');
    
    // Čekaj iframe i pređi u njega
    const frame = page.frameLocator('iframe#framelive');

    // Klik na "Sign in" dugme
    await frame.locator('text=Sign in').click();

    // Klik na "Create account" ili "Register"
    await frame.locator('input[name="email_create"]').fill('testuser123@example.com');
    await frame.locator('button[name="SubmitCreate"]').click();

    // Čekaj da forma za registraciju postane vidljiva
    await expect(frame.locator('#account-creation_form')).toBeVisible();

    // Popuni osnovne podatke (ime, lozinka)
    await frame.locator('#customer_firstname').fill('Test');
    await frame.locator('#customer_lastname').fill('User');
    await frame.locator('#passwd').fill('Password123!');
    await frame.locator('#submitAccount').click();

    // Provera da je korisnik ulogovan
    await expect(frame.locator('text=My account')).toBeVisible();
  });

  test('User can login', async ({ page }) => {
    await page.goto('https://demo.prestashop.com/');
    const frame = page.frameLocator('iframe#framelive');

    // Klik na "Sign in"
    await frame.locator('text=Sign in').click();

    // Popuni login formu
    await frame.locator('#email').fill('testuser123@example.com');
    await frame.locator('#passwd').fill('Password123!');
    await frame.locator('#SubmitLogin').click();

    // Provera da je korisnik ulogovan
    await expect(frame.locator('text=My account')).toBeVisible();
  });

});
