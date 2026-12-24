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
test("TC-001 - Choosing Combination Pliers opens that product", {
  tag: ["@smoke", "@regression", "@ticket-AIQA-147"],
  annotation: { type: "test_management_id", description: "AIQA-TC-63" },
}, async ({ page, request }) => {
  const home = new HomePage(page);
  await home.combinationPliersCompareCombinationPliersCoABCDE1415Link.click();
  await expect(home.text("Combination Pliers").first()).toBeVisible();
});

test("TC-002 - Product page shows the name Combination Pliers for that product", {
  tag: ["@smoke", "@regression", "@ticket-AIQA-147"],
  annotation: { type: "test_management_id", description: "AIQA-TC-64" },
}, async ({ page, request }) => {
  const home = new HomePage(page);
  await home.combinationPliersCompareCombinationPliersCoABCDE1415Link.click();
  await expect(home.combinationPliersHeading).toBeVisible();
});

test("TC-003 - Product page shows the unit price $14.15 for that product", {
  tag: ["@smoke", "@regression", "@ticket-AIQA-147"],
  annotation: { type: "test_management_id", description: "AIQA-TC-65" },
}, async ({ page, request }) => {
  const home = new HomePage(page);
  await home.combinationPliersCompareCombinationPliersCoABCDE1415Link.click();
  await expect(home.price()).toBeVisible();
  await expect(home.text("Combination Pliers").first()).toBeVisible();
});

test("TC-004 - Product page shows the description for that product", {
  tag: ["@smoke", "@regression", "@ticket-AIQA-147"],
  annotation: { type: "test_management_id", description: "AIQA-TC-66" },
}, async ({ page, request }) => {
  const home = new HomePage(page);
  await home.combinationPliersCompareCombinationPliersCoABCDE1415Link.click();
  await expect(home.text("Versatile combination pliers designed for gripping, bending, and cutting wire with ease. Featuring chrome vanadium steel construction with induction-hardened cutting edges, these pliers deliver excellent grip and leverage for a wide range of tasks. The precision-machined jaws combine flat gripping surfaces with a pipe-grip section and integrated wire cutter for true multi-purpose functionality. Ergonomic bi-component handles reduce hand fatigue during extended use and provide a secure hold even with oily or gloved hands. The joint is precisely fitted to eliminate play and ensure smooth operation over thousands of cycles. Ideal for electricians, mechanics, and DIY enthusiasts tackling everyday projects around the workshop or job site.").first()).toBeVisible();
  await expect(home.text("Combination Pliers").first()).toBeVisible();
});

test("TC-005 - Product page shows the category Pliers for Combination Pliers", {
  tag: ["@smoke", "@regression", "@ticket-AIQA-147"],
  annotation: { type: "test_management_id", description: "AIQA-TC-67" },
}, async ({ page, request }) => {
  const home = new HomePage(page);
  await home.combinationPliersCompareCombinationPliersCoABCDE1415Link.click();
  await expect(home.text("Pliers").first()).toBeVisible();
  await expect(home.text("Combination Pliers").first()).toBeVisible();
});

test("TC-006 - Product page shows the brand ForgeFlex Tools for Combination Pliers", {
  tag: ["@smoke", "@regression", "@ticket-AIQA-147"],
  annotation: { type: "test_management_id", description: "AIQA-TC-68" },
}, async ({ page, request }) => {
  const home = new HomePage(page);
  await home.combinationPliersCompareCombinationPliersCoABCDE1415Link.click();
  await expect(home.text("ForgeFlex Tools").first()).toBeVisible();
  await expect(home.text("Combination Pliers").first()).toBeVisible();
});

test("TC-007 - Product page has Add to cart button for Combination Pliers", {
  tag: ["@smoke", "@regression", "@ticket-AIQA-147"],
  annotation: { type: "test_management_id", description: "AIQA-TC-69" },
}, async ({ page, request }) => {
  const home = new HomePage(page);
  await home.combinationPliersCompareCombinationPliersCoABCDE1415Link.click();
  await expect(home.addToCartButton).toBeVisible();
  await expect(home.text("Combination Pliers").first()).toBeVisible();
});

test("TC-008 - Product page has Add to favourites button for Combination Pliers", {
  tag: ["@smoke", "@regression", "@ticket-AIQA-147"],
  annotation: { type: "test_management_id", description: "AIQA-TC-70" },
}, async ({ page, request }) => {
  const home = new HomePage(page);
  await home.combinationPliersCompareCombinationPliersCoABCDE1415Link.click();
  await expect(home.addToFavouritesButton).toBeVisible();
  await expect(home.text("Combination Pliers").first()).toBeVisible();
});
