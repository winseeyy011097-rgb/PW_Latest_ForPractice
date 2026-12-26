import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class RegistrationPage extends BasePage {
  private readonly regfirstName: Locator;
  private readonly reglastName: Locator;
  private readonly regEmail: Locator;
  private readonly regTelephone: Locator;
  private readonly regPassword: Locator;
  private readonly regConfirmPassword: Locator;
  private readonly subscribeYes: Locator;
  private readonly subscribeNo: Locator;
  private readonly policy: Locator;
  private readonly continue: Locator;

  constructor(page: Page) {
    super(page);
    this.regfirstName = page.getByRole('textbox', { name: '* First Name' });
    this.reglastName = page.getByRole('textbox', { name: '* Last Name' });
    this.regEmail = page.getByRole('textbox', { name: '* E-Mail' });
    this.regTelephone = page.getByRole('textbox', { name: '* Telephone' });
    this.regPassword = page.getByRole('textbox', { name: '* Password', exact: true });
    this.regConfirmPassword = page.getByRole('textbox', { name: '* Password Confirm' });
    this.subscribeYes = page.getByRole('radio', { name: 'Yes', checked: false });
    this.subscribeNo = page.getByRole('radio', { name: 'No', checked: true });
    this.policy = page.locator('[name="agree"]');
    this.continue = page.getByRole('button', { name: 'Continue' });


    // this.loginErrorMessage = page.locator(
    //   ".alert.alert-danger.alert-dismissible",
    // );
  }
  

  async goToRegistration(): Promise<void> {
    await this.page.goto("opencart/index.php?route=account/register");
  }

  async getRegistrationPageTitle(): Promise<string> {
    return await this.page.title();
  }

  async pause(): Promise<void>{
    await this.page.pause();
  }
  async doReg(regfirstName: string, reglastName: string,
                regEmail: string, regTelephone: string,
                regPassword: string, regConfirmPassword: string): Promise<void> {
    await this.regfirstName.fill(regfirstName);
    await this.reglastName.fill(reglastName);
    await this.regEmail.fill(regEmail);
    await this.regTelephone.fill(regTelephone);
    await this.regPassword.fill(regPassword);
    await this.regConfirmPassword.fill(regConfirmPassword);
    await this.subscribeYes.click();
    await this.policy.check();
    await this.continue.click();
  }
}