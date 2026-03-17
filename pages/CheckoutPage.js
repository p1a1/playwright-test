export default class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.firstName = '#first-name';
    this.lastName = '#last-name';
    this.zip = '#postal-code';
    this.continueBtn = '#continue';
    this.finishBtn = '#finish';
  }

  async completeCheckout() {
    await this.page.fill(this.firstName, 'Pavana');
    await this.page.fill(this.lastName, 'QA');
    await this.page.fill(this.zip, '12345');
    await this.page.click(this.continueBtn);
    await this.page.click(this.finishBtn);
  }
}