import { expect, test } from "@playwright/test";
import { HomePage } from "../pages/home.page";

const storageState = process.env.STORAGE_STATE_PATH;
if (!storageState) throw new Error("STORAGE_STATE_PATH is required.");
test.use({ storageState });

test.beforeEach(async ({ page }) => {
  const home = new HomePage(page);
  await home.open("/");
});
test("TC-001 - Verify presence of Show only eco-friendly products checkbox", {
  tag: ["@smoke", "@regression", "@ticket-AIQA-150"],
  annotation: { type: "test_management_id", description: "AIQA-TC-77" },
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

test("TC-002 - Check eco-friendly products filter and list only those with ECO badge", {
  tag: ["@smoke", "@regression", "@ticket-AIQA-150"],
  annotation: { type: "test_management_id", description: "AIQA-TC-78" },
}, async ({ page, request }) => {
  const home = new HomePage(page);
  let beforeResults = "";
  beforeResults = await home.resultsSignature();
  await home.showOnlyEcoFriendlyProductsCheckbox.check();
  await home.waitForResultsChange(beforeResults);
  await expect(home.text("Combination Pliers")).toHaveCount(0);
  await expect(home.text("$14.15")).toHaveCount(0);
  await home.expectResultsChanged(beforeResults);
  if (await home.showOnlyEcoFriendlyProductsCheckbox.isChecked()) {
    beforeResults = await home.resultsSignature();
    await home.showOnlyEcoFriendlyProductsCheckbox.uncheck();
    await home.waitForResultsChange(beforeResults);
  }
});

test("TC-003 - Clear eco-friendly filter and restore non-eco-friendly products list", {
  tag: ["@smoke", "@regression", "@ticket-AIQA-150"],
  annotation: { type: "test_management_id", description: "AIQA-TC-79" },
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
  await expect(home.text("Combination Pliers")).toBeVisible();
  await home.expectResultsChanged(beforeResults);
  if (await home.showOnlyEcoFriendlyProductsCheckbox.isChecked()) {
    beforeResults = await home.resultsSignature();
    await home.showOnlyEcoFriendlyProductsCheckbox.uncheck();
    await home.waitForResultsChange(beforeResults);
  }
});
