import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage {
  private readonly logoutLink: Locator;
  private readonly headers: Locator;
  private readonly searchBox: Locator;
  private readonly searchIcon: Locator;

  constructor(page: Page) {
    super(page);
    this.logoutLink = page.getByRole("link", { name: "Logout" });
    this.headers = page.getByRole("heading", { level: 2 });
    this.searchBox = page.getByRole("textbox", { name: "Search" });
    this.searchIcon = page.locator(".btn.btn-default.btn-lg");
  }

  async getHomePageTitle(): Promise<string> {
    return await this.page.title();
  }

  get logOutLink(): Locator {
  return this.logoutLink;
}

  async getHomePageHeader(): Promise<string[]> {
    return await this.headers.allInnerTexts();
  }

  async doSearch(searchkey: string): Promise<void> {
    await this.searchBox.fill(searchkey);
    await this.searchIcon.click();
  }
}
