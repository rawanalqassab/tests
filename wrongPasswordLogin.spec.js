import { test, expect } from "@playwright/test";
// Test data for a registered email paired with an incorrect password is kept in a separate file
import { invalidUserPassword } from "./testData/users.js";

test("signing in with wrong password shows error message", async ({ page }) => {
  // Step 1: Open the Pinterest home page (Turkish domain)
  await page.goto("https://tr.pinterest.com/");

  // Step 2: Open the login modal from the logged-out home page
  await page.getByRole("button", { name: "Log in" }).click();

  // Make sure the login form has rendered before interacting with it
  await expect(page.getByRole("textbox", { name: /Email/i })).toBeVisible();

  // Step 3: Fill in a registered email together with a wrong password
  await page
    .getByRole("textbox", { name: /Email/i })
    .fill(invalidUserPassword.email);
  await page
    .getByRole("textbox", { name: /Password/i })
    .fill(invalidUserPassword.password);

  // Step 4: Submit the form
  await page
    .locator('[data-test-id="login-modal-redesign"]')
    .getByRole("button", { name: "Log in" })
    .click();

  // Step 5: Verify the login was rejected. Pinterest shows an "Incorrect
  // password" error when the email exists but the password is wrong.
  await expect(page.getByText("Incorrect password. Try again.")).toBeVisible({
    timeout: 5000,
  });
});
