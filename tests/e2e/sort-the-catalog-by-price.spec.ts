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
test("TC-001 - The sort control includes Price (Low - High) as an option", {
  tag: ["@smoke", "@regression", "@ticket-AIQA-146"],
  annotation: { type: "test_management_id", description: "AIQA-TC-46" },
}, async ({ page, request }) => {
  const home = new HomePage(page);
  await expect(home.sortCombobox).toContainText("Price (Low - High)");
  await expect(home.sortCombobox).toContainText("Price (Low - High)");
});

test("TC-002 - The sort control includes Price (High - Low) as an option", {
  tag: ["@smoke", "@regression", "@ticket-AIQA-146"],
  annotation: { type: "test_management_id", description: "AIQA-TC-47" },
}, async ({ page, request }) => {
  const home = new HomePage(page);
  await expect(home.sortCombobox).toContainText("Price (High - Low)");
  await expect(home.sortCombobox).toContainText("Price (High - Low)");
});

test("TC-003 - Choosing Price (Low - High) lists the visible prices in ascending order", {
  tag: ["@smoke", "@regression", "@ticket-AIQA-146"],
  annotation: { type: "test_management_id", description: "AIQA-TC-48" },
}, async ({ page, request }) => {
  const home = new HomePage(page);
  let beforeResults = "";
  beforeResults = await home.resultsSignature();
  await home.sortCombobox.selectOption({ label: "Price (Low - High)" });
  await home.waitForResultsChange(beforeResults);
  await home.expectResultsSorted(beforeResults, "price", "ascending");
});

test("TC-004 - Choosing Price (High - Low) lists the visible prices in descending order", {
  tag: ["@smoke", "@regression", "@ticket-AIQA-146"],
  annotation: { type: "test_management_id", description: "AIQA-TC-49" },
}, async ({ page, request }) => {
  const home = new HomePage(page);
  let beforeResults = "";
  beforeResults = await home.resultsSignature();
  await home.sortCombobox.selectOption({ label: "Price (High - Low)" });
  await home.waitForResultsChange(beforeResults);
  await home.expectResultsSorted(beforeResults, "price", "descending");
});
