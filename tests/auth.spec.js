const { test, expect } = require('@playwright/test');

test.describe('Login and Register functionality', () => {

  test('User can register', async ({ page }) => {
    await page.goto('https://demo.prestashop.com/');
    
    const frame = page.frameLocator('iframe#framelive');

    await frame.locator('text=Sign in').click();

    await frame.locator('input[name="email_create"]').fill('testuser123@example.com');
    await frame.locator('button[name="SubmitCreate"]').click();

    await expect(frame.locator('#account-creation_form')).toBeVisible();

    await frame.locator('#customer_firstname').fill('Test');
    await frame.locator('#customer_lastname').fill('User');
    await frame.locator('#passwd').fill('Password123!');
    await frame.locator('#submitAccount').click();

    await expect(frame.locator('text=My account')).toBeVisible();
  });

  test('User can login', async ({ page }) => {
    await page.goto('https://demo.prestashop.com/');
    const frame = page.frameLocator('iframe#framelive');

    await frame.locator('text=Sign in').click();

    await frame.locator('#email').fill('testuser123@example.com');
    await frame.locator('#passwd').fill('Password123!');
    await frame.locator('#SubmitLogin').click();

    await expect(frame.locator('text=My account')).toBeVisible();
  });

});
