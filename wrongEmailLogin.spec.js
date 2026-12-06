import { test, expect } from "@playwright/test";
// Test data for an invalid email (and its password) is kept in a separate file
import { invalidUser } from "./testData/users.js";

test("signing in with invalid credentials shows an error message", async ({
  page,
}) => {
  // Step 1: Open the Pinterest home page (Turkish domain)
  await page.goto("https://tr.pinterest.com/");

  // Step 2: Open the login modal from the logged-out home page
  await page.getByRole("button", { name: "Log in" }).click();

  await expect(page.getByRole("textbox", { name: /Email/i })).toBeVisible();

  // Step 3: Fill in the email and password fields with invalid credentials (invalid email)
  await page
    .getByRole("textbox", { name: /Email/i })
    .fill(invalidUser.email);
  await page
    .getByRole("textbox", { name: /Password/i })
    .fill(invalidUser.password);

  // Step 4: Submit the form
  await page
    .locator('[data-test-id="login-modal-redesign"]')
    .getByRole("button", { name: "Log in" })
    .click();

  // Step 5: Verify the login was rejected. Pinterest shows an error inside the
  // modal saying the email doesn't look valid. The longer timeout
  // allows for the server's response
  await expect(
    page
      .locator('[data-test-id="login-modal-redesign"]')
      .getByText(/That doesn't look like a valid email/i),
  ).toBeVisible({ timeout: 10000 });
});
