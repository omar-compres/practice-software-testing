import { expect, test } from "@playwright/test";
import { HomePage } from "../pages/home.page";

const storageState = process.env.STORAGE_STATE_PATH;
if (!storageState) throw new Error("STORAGE_STATE_PATH is required.");
test.use({ storageState });

test.beforeEach(async ({ page }) => {
  const home = new HomePage(page);
  await home.open("/");
});
test("TC-001 - Show only eco-friendly products checkbox is present in the catalog filters", {
  tag: ["@smoke", "@regression", "@ticket-AIQA-150"],
  annotation: { type: "test_management_id", description: "AIQA-TC-80" },
}, async ({ page, request }) => {
  const home = new HomePage(page);
  let beforeResults = "";
  await expect(home.showOnlyEcoFriendlyProductsCheckbox).toBeVisible();
  if (await home.showOnlyEcoFriendlyProductsCheckbox.isChecked()) {
    beforeResults = await home.resultsSignature();
    await home.showOnlyEcoFriendlyProductsCheckbox.uncheck();
    await home.waitForResultsChange(beforeResults);
  }
});

test("TC-002 - Checking the eco-friendly checkbox filters products to only those displaying the ECO badge", {
  tag: ["@smoke", "@regression", "@ticket-AIQA-150"],
  annotation: { type: "test_management_id", description: "AIQA-TC-81" },
}, async ({ page, request }) => {
  const home = new HomePage(page);
  let beforeResults = "";
  beforeResults = await home.resultsSignature();
  await home.showOnlyEcoFriendlyProductsCheckbox.check();
  await home.waitForResultsChange(beforeResults);
  await expect(home.text("Bolt Cutters")).toHaveCount(0);
  await expect(home.text("$48.41")).toHaveCount(0);
  await home.expectResultsChanged(beforeResults);
  if (await home.showOnlyEcoFriendlyProductsCheckbox.isChecked()) {
    beforeResults = await home.resultsSignature();
    await home.showOnlyEcoFriendlyProductsCheckbox.uncheck();
    await home.waitForResultsChange(beforeResults);
  }
});

test("TC-003 - Clearing the eco-friendly checkbox restores products without the ECO badge", {
  tag: ["@smoke", "@regression", "@ticket-AIQA-150"],
  annotation: { type: "test_management_id", description: "AIQA-TC-82" },
}, async ({ page, request }) => {
  const home = new HomePage(page);
  let beforeResults = "";
  beforeResults = await home.resultsSignature();
  await home.showOnlyEcoFriendlyProductsCheckbox.check();
  await home.waitForResultsChange(beforeResults);
  if (await home.showOnlyEcoFriendlyProductsCheckbox.isChecked()) {
    beforeResults = await home.resultsSignature();
    await home.showOnlyEcoFriendlyProductsCheckbox.uncheck();
    await home.waitForResultsChange(beforeResults);
  }
  await expect(home.text("Bolt Cutters")).toBeVisible();
  await expect(home.priceFor("Bolt Cutters")).toBeVisible();
  await home.expectResultsChanged(beforeResults);
  if (await home.showOnlyEcoFriendlyProductsCheckbox.isChecked()) {
    beforeResults = await home.resultsSignature();
    await home.showOnlyEcoFriendlyProductsCheckbox.uncheck();
    await home.waitForResultsChange(beforeResults);
  }
});
