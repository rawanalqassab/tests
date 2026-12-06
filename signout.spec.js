import { test, expect } from "@playwright/test";
// Test credentials are kept in a separate file so they aren't hardcoded in the test
import { validUser } from "./testData/users.js";

test("signing in with valid credentials and signing out returns to the logged-out home page", async ({
  page,
}) => {
  // Step 1: Open the Pinterest home page (Turkish domain)
  await page.goto("https://tr.pinterest.com/");

  // Step 2: Open the login modal from the logged-out home page
  await page.getByRole("button", { name: "Log in" }).click();

  // Make sure the login form has rendered before interacting with it
  await expect(page.getByRole("textbox", { name: /Email/i })).toBeVisible();

  // Step 3: Fill in the credentials
  await page
    .getByRole("textbox", { name: /Email/i })
    .fill(validUser.email);
  await page.getByRole("textbox", { name: /Password/i }).fill(validUser.password);

  // Submit the form. The locator is scoped to the login modal because the
  // page also has a "Log in" button in the header, which would be ambiguous
  await page
    .locator('[data-test-id="login-modal-redesign"]')
    .getByRole("button", { name: "Log in" })
    .click();

  // Step 4: Verify login succeeded. The profile link only appears for
  // authenticated users. The longer timeout allows for the redirect/load time
  const profile = page.getByRole("link", { name: /Your profile/i });
  await expect(profile).toBeVisible({ timeout: 10000 });
  await expect(profile).toContainText(validUser.profileLetter);

  // Step 5: Go to the profile page and confirm it loaded
  await profile.click();
  await expect(page.getByText(/Your saved ideas/)).toBeVisible({
    timeout: 10000,
  });

  // Step 6: Open the accounts menu, which contains the log out option
  const accountLink = page.getByRole("button", { name: /accounts/i });
  await expect(accountLink).toBeVisible({ timeout: 10000 });
  await accountLink.click();

  // Step 7: Click "Log out" once the menu has opened
  const logOutButton = page.getByText(/Log out/i);
  await expect(logOutButton).toBeVisible();
  await logOutButton.click();

  // Step 8: Verify sign-out succeeded. Seeing the "Log in" button again
  // means the user is back on the logged-out page
  await expect(page.getByRole("button", { name: "Log in" })).toBeVisible({
    timeout: 10000,
  });
});