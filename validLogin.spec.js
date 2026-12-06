import { test, expect } from "@playwright/test";
// Test credentials for an existing, registered account are kept in a separate file
import { validUser } from "./testData/users.js";

test("signing in with valid credentials redirects to the home page", async ({
  page,
}) => {
  // Step 1: Open the Pinterest home page (Turkish domain)
  await page.goto("https://tr.pinterest.com/");

  // Step 2: Open the login modal from the logged-out home page
  await page.getByRole("button", { name: "Log in" }).click();

  // Make sure the login form has rendered
  await expect(page.getByRole("textbox", { name: /Email/i })).toBeVisible();

  // Step 3: Fill in the email and password fields with valid credentials
  await page.getByRole("textbox", { name: /Email/i }).fill(validUser.email);
  await page
    .getByRole("textbox", { name: /Password/i })
    .fill(validUser.password);

  // Step 4: Submit the form
  await page
    .locator('[data-test-id="login-modal-redesign"]')
    .getByRole("button", { name: "Log in" })
    .click();

  // Step 5: Verify login succeeded. The profile link only appears for
  // authenticated users
  const profile = page.getByRole("link", { name: /Your profile/i });
  await expect(profile).toBeVisible({ timeout: 30000 });
  await expect(profile).toContainText(validUser.profileLetter);

  // Pause briefly to let the page finish loading before interacting
  await page.waitForTimeout(3000);

  // Step 6: Hover over the profile link and verify its tooltip appears
  await profile.hover();
  await expect(
    page.getByRole("tooltip").getByText("Your profile"),
  ).toBeVisible();

  // Step 7: Click the profile link to open the user's profile page and
  // confirm it loaded by checking for the "Your saved ideas" section
  await profile.click();
  await expect(page.getByText(/Your saved ideas/)).toBeVisible({
    timeout: 10000,
  });
});
