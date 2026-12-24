import { BasePage } from "./base.page";

export class RentalsPage extends BasePage {
  readonly bulldozerHeading = this.getByRole("heading", { name: "Bulldozer" });
}
