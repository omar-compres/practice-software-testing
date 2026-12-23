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
test("TC-001 - Sort control includes Price Low to High and High to Low options", {
  tag: ["@ticket-AIQA-146"],
  annotation: { type: "test_management_id", description: "AIQA-TC-43" },
}, async ({ page, request }) => {
  const home = new HomePage(page);
  await expect(home.sortCombobox).toContainText("Price (Low - High)");
  await expect(home.sortCombobox).toContainText("Price (High - Low)");
  await expect(home.sortCombobox).toContainText("Price (Low - High)");
});

test("TC-002 - Choosing Price Low to High lists visible prices in ascending order", {
  tag: ["@ticket-AIQA-146"],
  annotation: { type: "test_management_id", description: "AIQA-TC-44" },
}, async ({ page, request }) => {
  const home = new HomePage(page);
  let beforeResults = "";
  beforeResults = await home.resultsSignature();
  await home.sortCombobox.selectOption({ label: "Price (Low - High)" });
  await home.waitForResultsChange(beforeResults);
  await home.expectResultsSorted(beforeResults, "price", "ascending");
});

test("TC-003 - Choosing Price High to Low lists visible prices in descending order", {
  tag: ["@ticket-AIQA-146"],
  annotation: { type: "test_management_id", description: "AIQA-TC-45" },
}, async ({ page, request }) => {
  const home = new HomePage(page);
  let beforeResults = "";
  beforeResults = await home.resultsSignature();
  await home.sortCombobox.selectOption({ label: "Price (High - Low)" });
  await home.waitForResultsChange(beforeResults);
  await home.expectResultsSorted(beforeResults, "price", "descending");
});
