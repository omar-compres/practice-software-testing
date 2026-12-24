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
test("TC-001 - Verify the home catalog shows more than one page", {
  tag: ["@smoke", "@regression", "@ticket-AIQA-151"],
  annotation: { type: "test_management_id", description: "AIQA-TC-86" },
}, async ({ page, request }) => {
  const home = new HomePage(page);
  await expect(home.page2Button).toBeVisible();
});

test("TC-002 - Validate opening page 2 displays product names from page 2 products", {
  tag: ["@smoke", "@regression", "@ticket-AIQA-151"],
  annotation: { type: "test_management_id", description: "AIQA-TC-87" },
}, async ({ page, request }) => {
  const home = new HomePage(page);
  let beforeResults = "";
  beforeResults = await home.resultsSignature();
  await home.page2Button.click();
  await home.waitForResultsChange(beforeResults);
  await expect(home.sledgehammerHeading).toBeVisible();
  await expect(home.courtHammerHeading).toBeVisible();
  await expect(home.clawHammerWithFiberglassHandleHeading).toBeVisible();
});

test("TC-003 - Check product names on page 2 differ from page 1 names", {
  tag: ["@smoke", "@regression", "@ticket-AIQA-151"],
  annotation: { type: "test_management_id", description: "AIQA-TC-88" },
}, async ({ page, request }) => {
  const home = new HomePage(page);
  let beforeResults = "";
  await expect(home.combinationPliersHeading).toBeVisible();
  beforeResults = await home.resultsSignature();
  await home.page2Button.click();
  await home.waitForResultsChange(beforeResults);
  await expect(home.text("Combination Pliers")).toHaveCount(0);
  await home.expectResultsChanged(beforeResults);
});
