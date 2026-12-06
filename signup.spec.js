import { test, expect } from "@playwright/test";
// Test data for a brand new user (email, password, birthday) is kept in a separate file
import { newUser } from "./testData/users.js";

/**
 * DISCLAIMER:
 * This test requires a NEW, UNREGISTERED email address in `newUser.email`
 * (see ./testData/users.js). Pinterest rejects sign-up attempts with an email
 * that already has an account, so the test will fail if the email has been
 * used before, including by a previous run of this same test.
 * Update `newUser.email` with a fresh address before each run.
 */

test("signing up with valid credentials shows the welcome popup", async ({
  page,
}) => {
  // Step 1: Open the Pinterest home page (Turkish domain)
  await page.goto("https://tr.pinterest.com/");

  // Step 2: Open the sign-up modal from the logged-out home page
  await page.getByRole("button", { name: "Sign up" }).click();

  // Make sure the sign-up form has rendered before interacting with it.
  // Note: this checks the email field by its placeholder text
  await expect(page.getByPlaceholder(/Enter your email/i)).toBeVisible();

  // Step 3: Fill in the sign-up form with the new user's details
  await page.getByRole("textbox", { name: /Email/i }).fill(newUser.email);
  await page.getByRole("textbox", { name: /Password/i }).fill(newUser.password);
  await page.getByLabel(/Birthday/i).fill(newUser.birthday);

  // Step 4: Submit the form to move to the next step of account creation
  await page
    .getByRole("button", { name: "Continue creating your Pinterest account" })
    .click();

  // TODO:Pinterest sends an OTP code to the user's email at this point.
  // That verification step is intentionally skipped for this test

  // Step 5: Verify signup succeeded by checking for the "Nice to meet you"
  // popup. The longer timeout allows for the account creation request
  await expect(page.getByText(/Nice to meet you/)).toBeVisible({
    timeout: 10000,
  });
});
