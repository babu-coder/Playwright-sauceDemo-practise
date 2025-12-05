class CheckoutStepTwoPage {
  constructor(page) {
    this.page = page;
    // Locators
    this.pageTitle = page.locator('.title');
    this.cartItems = page.locator('.cart_item');
    this.subtotalLabel = page.locator('.summary_subtotal_label');
    this.taxLabel = page.locator('.summary_tax_label');
    this.totalLabel = page.locator('.summary_total_label');
    this.finishButton = page.locator('#finish');
    this.cancelButton = page.locator('#cancel');
  }

  async isPageLoaded() {
    await this.pageTitle.waitFor({ state: 'visible' });
    return await this.page.url() === 'https://www.saucedemo.com/checkout-step-two.html';
  }

  async getCartItemsCount() {
    return await this.cartItems.count();
  }

  async getSubtotal() {
    const text = await this.subtotalLabel.textContent();
    return text.replace('Item total: $', '');
  }

  async getTax() {
    const text = await this.taxLabel.textContent();
    return text.replace('Tax: $', '');
  }

  async getTotal() {
    const text = await this.totalLabel.textContent();
    return text.replace('Total: $', '');
  }

  async finishCheckout() {
    await this.finishButton.click();
  }

  async cancel() {
    await this.cancelButton.click();
  }

  async getItemNames() {
    const items = await this.cartItems.all();
    const names = [];
    for (const item of items) {
      const name = await item.locator('.inventory_item_name').textContent();
      names.push(name);
    }
    return names;
  }
}

module.exports = CheckoutStepTwoPage;