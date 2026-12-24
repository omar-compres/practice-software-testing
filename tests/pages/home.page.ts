import { BasePage } from "./base.page";

export class HomePage extends BasePage {
  readonly addToCartButton = this.getByRole("button", { name: "Add to cart" });
  readonly addToFavouritesButton = this.getByRole("button", { name: "Add to favourites" });
  readonly categoriesButton = this.getByRole("button", { name: "Categories" });
  readonly chiselsCheckbox = this.getByRole("checkbox", { name: "Chisels" });
  readonly clawHammerWithFiberglassHandleHeading = this.getByRole("heading", { name: "Claw Hammer with Fiberglass Handle" });
  readonly combinationPliersCompareCombinationPliersCoABCDE1415Link = this.getByRole("link", { name: "Combination Pliers Compare Combination Pliers CO₂: A B C D E $14.15" });
  readonly combinationPliersHeading = this.getByRole("heading", { name: "Combination Pliers" });
  readonly courtHammerHeading = this.getByRole("heading", { name: "Court Hammer" });
  readonly forgeflexToolsCheckbox = this.getByRole("checkbox", { name: "ForgeFlex Tools" });
  readonly hammerCheckbox = this.getByRole("checkbox", { name: "Hammer" });
  readonly page2Button = this.getByRole("button", { name: "Page-2" });
  readonly pliersHeading = this.getByRole("heading", { name: "Pliers" });
  readonly quantitySpinbutton = this.getByRole("spinbutton", { name: "Quantity" });
  readonly searchButton = this.getByRole("button", { name: "Search" });
  readonly searchTextbox = this.getByRole("textbox", { name: "Search" });
  readonly showOnlyEcoFriendlyProductsCheckbox = this.getByRole("checkbox", { name: "Show only eco-friendly products" });
  readonly sledgehammerHeading = this.getByRole("heading", { name: "Sledgehammer" });
  readonly sortCombobox = this.getByRole("combobox", { name: "sort" });
}
