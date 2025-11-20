const { test, expect } = require("@playwright/test");

function randomEmail() {
  return `test${Date.now()}@example.com`;
}

async function registerNewUser(frame) {
  const emailValue = randomEmail();
  const passwordValue = "Test12345!!(";
  await frame.locator("text=Create account").click();
  await frame.locator("#field-firstname").fill("Sasa");
  await frame.locator("#field-lastname").fill("Test");
  await frame.locator("#field-email").fill(emailValue);
  await frame.locator("#field-password").fill(passwordValue);
  await frame.locator('[name="psgdpr"]').click();
  await frame.locator('[name="customer_privacy"]').click();
  await frame.locator('[data-link-action="save-customer"]').click();

  return [emailValue, passwordValue];
}

test.describe("PrestaShop Demo Auth Tests", () => {
  let page;
  let frame;
  let email;
  let password;

  test.beforeAll("Go to website", async ({ browser }) => {
    page = await browser.newPage();
    await page.goto("https://demo.prestashop.com");
    frame = page.frameLocator("#framelive");
  });

  test("Register new user with random email", async () => {
    [email, password] = await registerNewUser(frame);
    const logoutEl = frame.locator(".logout.hidden-sm-down");
    await expect(logoutEl).toBeVisible({ time: 5000 })
    await logoutEl.click();

    console.log(`Registration successful with email: ${email}`);
  });

  test("Login with test credentials", async () => {
    await frame.locator("text=Sign in").first().click();
    await frame.locator("#field-email").fill(email);
    await frame.locator("#field-password").fill(password);
    await frame.locator("#submit-login").click();

    const logoutEl = frame.locator(".logout.hidden-sm-down");
    await expect(logoutEl).toBeVisible({ time: 5000 })
    await logoutEl.click();
    console.log("Login successful.");
  });
});
