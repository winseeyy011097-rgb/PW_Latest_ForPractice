# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui/login.spec.ts >> CSV Invalid username: invalid1@open.com
- Location: tests/ui/login.spec.ts:101:3

# Error details

```
Test timeout of 30000ms exceeded while running "beforeEach" hook.
```

```
Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
Call log:
  - navigating to "https://naveenautomationlabs.com/opencart/index.php?route=account/login", waiting until "load"

```

# Test source

```ts
  1  | import { Locator, Page } from "@playwright/test";
  2  | import { BasePage } from "./BasePage";
  3  | 
  4  | export class LoginPage extends BasePage {
  5  |   private readonly emailId: Locator;
  6  |   private readonly password: Locator;
  7  |   private readonly loginBtn: Locator;
  8  |   private readonly forgottenPasswordLink: Locator;
  9  |   private readonly logo: Locator;
  10 |   private readonly loginErrorMessage: Locator;
  11 | 
  12 |   constructor(page: Page) {
  13 |     super(page);
  14 |     this.emailId = page.getByRole("textbox", { name: "E-Mail Address" });
  15 |     this.password = page.getByRole("textbox", { name: "Password" });
  16 |     this.loginBtn = page.getByRole("button", { name: "Login" });
  17 |     this.forgottenPasswordLink = page.getByRole("link", { name: "Forgotten Password" }).first();
  18 |     this.logo = page.getByAltText("naveenopencart");
  19 |     this.loginErrorMessage = page.locator(
  20 |       ".alert.alert-danger.alert-dismissible",
  21 |     );
  22 |   }
  23 | 
  24 |   async goToLoginPage(): Promise<void> {
> 25 |     await this.page.goto("opencart/index.php?route=account/login");
     |                     ^ Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
  26 |   }
  27 | 
  28 |   async getLoginPageTitle(): Promise<string> {
  29 |     return await this.page.title();
  30 |   }
  31 | 
  32 | get forgotPasswordLink(): Locator {
  33 |   return this.forgottenPasswordLink;
  34 | }
  35 | 
  36 | get invalidLoginError(): Locator {
  37 |   return this.loginErrorMessage;
  38 | }
  39 | 
  40 |   async doLogin(email: string, password: string): Promise<void> {
  41 |     await this.emailId.fill(email);
  42 |     await this.password.fill(password);
  43 |     await this.loginBtn.click();
  44 |   }
  45 | }
  46 | 
```