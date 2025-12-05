class CheckoutCompletePage {
  constructor(page) {
    this.page = page;
    // Locators
    this.pageTitle = page.locator('.title');
    this.completeHeader = page.locator('.complete-header');
    this.completeText = page.locator('.complete-text');
    this.backHomeButton = page.locator('#back-to-products');
    this.ponyExpressImage = page.locator('.pony_express');
  }

  async isPageLoaded() {
    await this.pageTitle.waitFor({ state: 'visible' });
    return await this.page.url() === 'https://www.saucedemo.com/checkout-complete.html';
  }

  async getCompleteHeader() {
    return await this.completeHeader.textContent();
  }

  async getCompleteText() {
    return await this.completeText.textContent();
  }

  async isSuccessImageVisible() {
    return await this.ponyExpressImage.isVisible();
  }

  async backToHome() {
    await this.backHomeButton.click();
  }
}

module.exports = CheckoutCompletePage;