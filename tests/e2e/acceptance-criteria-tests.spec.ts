import { expect, test } from "@playwright/test";
import { HomePage } from "../pages/home.page";
import { RentalsPage } from "../pages/rentals.page";

const storageState = process.env.STORAGE_STATE_PATH;
if (!storageState) throw new Error("STORAGE_STATE_PATH is required.");
test.use({ storageState });

test.afterEach(async ({ page }) => {
  const home = new HomePage(page);
  await home.open("/");
});
test("TC-001 - Verify Categories menu includes Rentals", {
  tag: ["@smoke", "@regression", "@ticket-AIQA-149"],
  annotation: { type: "test_management_id", description: "AIQA-TC-74" },
}, async ({ page, request }) => {
  const home = new HomePage(page);
  await home.open("/");
  await expect(home.categoriesButton).toBeVisible();
  await home.categoriesButton.click();
  await expect(home.text("Rentals").first()).toBeVisible();
});

test("TC-002 - Verify selecting Rentals shows the heading Rentals", {
  tag: ["@smoke", "@regression", "@ticket-AIQA-149"],
  annotation: { type: "test_management_id", description: "AIQA-TC-75" },
}, async ({ page, request }) => {
  const home = new HomePage(page);
  await home.open("/");
  await home.categoriesButton.click();
  await home.text("Rentals").click();
  await expect(home.rentalsHeading).toBeVisible();
});

test("TC-003 - Verify rentals page displays at least one rental product by name", {
  tag: ["@smoke", "@regression", "@ticket-AIQA-149"],
  annotation: { type: "test_management_id", description: "AIQA-TC-76" },
}, async ({ page, request }) => {
  const rentals = new RentalsPage(page);
  await rentals.open("/rentals");
  await expect(rentals.rentalsHeading).toBeVisible();
  await expect(rentals.bulldozerHeading).toBeVisible();
});
