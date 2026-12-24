import { expect, test } from "@playwright/test";
import { HomePage } from "../pages/home.page";

const storageState = process.env.STORAGE_STATE_PATH;
if (!storageState) throw new Error("STORAGE_STATE_PATH is required.");
test.use({ storageState });

test.beforeEach(async ({ page }) => {
  const home = new HomePage(page);
  await home.open("/");
});

test.afterEach(async ({ page }) => {
  const home = new HomePage(page);
  await home.open("/");
});
test("TC-001 - Verify Long Nose Pliers shows Out of stock text in catalog listing", {
  tag: ["@smoke", "@regression", "@ticket-AIQA-148"],
  annotation: { type: "test_management_id", description: "AIQA-TC-71" },
}, async ({ page, request }) => {
  const home = new HomePage(page);
  await expect(home.text("Long Nose Pliers")).toBeVisible();
  await expect(home.text("Out of stock")).toBeVisible();
});

test("TC-002 - Open Long Nose Pliers product page and verify Out of stock label presence", {
  tag: ["@smoke", "@regression", "@ticket-AIQA-148"],
  annotation: { type: "test_management_id", description: "AIQA-TC-72" },
}, async ({ page, request }) => {
  const home = new HomePage(page);
  await home.text("Long Nose Pliers").click();
  await expect(home.text("Long Nose Pliers")).toBeVisible();
  await expect(home.text("Out of stock")).toBeVisible();
});

test("TC-003 - Check quantity spinbutton is disabled for out of stock Long Nose Pliers product", {
  tag: ["@smoke", "@regression", "@ticket-AIQA-148"],
  annotation: { type: "test_management_id", description: "AIQA-TC-73" },
}, async ({ page, request }) => {
  const home = new HomePage(page);
  await home.text("Long Nose Pliers").click();
  await expect(home.quantitySpinbutton).toBeDisabled();
  await expect(home.text("Out of stock")).toBeVisible();
});
