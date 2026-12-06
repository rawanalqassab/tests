import { test, expect } from "@playwright/test";
// Test data for a user who has no Pinterest account is kept in a separate file
import { unregisteredUser } from "./testData/users.js";

test("signing in with unregistered credentials shows error message", async ({
  page,
}) => {
  // Step 1: Open the Pinterest home page (Turkish domain)
  await page.goto("https://tr.pinterest.com/");

  // Step 2: Open the login modal from the logged-out home page
  await page.getByRole("button", { name: "Log in" }).click();

  // Make sure the login form has rendered before interacting with it
  await expect(page.getByRole("textbox", { name: /Email/i })).toBeVisible();

  // Step 3: Fill in the email and password fields with unregistered credentials
  await page
    .getByRole("textbox", { name: /Email/i })
    .fill(unregisteredUser.email);
  await page
    .getByRole("textbox", { name: /Password/i })
    .fill(unregisteredUser.password);

  // Step 4: Submit the form
  await page
    .locator('[data-test-id="login-modal-redesign"]')
    .getByRole("button", { name: "Log in" })
    .click();

  // Step 5: Verify the login was rejected. Pinterest shows an error inside the
  // modal saying the email doesn't belong to an account. The longer timeout
  // allows for the server's response
  await expect(
    page
      .locator('[data-test-id="login-modal-redesign"]')
      .getByText(/The email you entered doesn't belong to an account/i),
  ).toBeVisible({ timeout: 10000 });
});
