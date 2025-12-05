class ProductsPage {
  constructor(page) {
    this.page = page;
    // Locators
    this.pageTitle = page.locator('.title');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('#logout_sidebar_link');
    
    // Product locators
    this.backpackAddButton = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    this.bikeLightAddButton = page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]');
    this.boltTshirtAddButton = page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]');
    this.fleeceJacketAddButton = page.locator('[data-test="add-to-cart-sauce-labs-fleece-jacket"]');
  }

  async isPageLoaded() {
    await this.pageTitle.waitFor({ state: 'visible' });
    return await this.page.url() === 'https://www.saucedemo.com/inventory.html';
  }

  async addProductToCart(productName) {
    const productMap = {
      'backpack': this.backpackAddButton,
      'bike-light': this.bikeLightAddButton,
      'bolt-tshirt': this.boltTshirtAddButton,
      'fleece-jacket': this.fleeceJacketAddButton
    };
    
    const button = productMap[productName];
    if (button) {
      await button.click();
    }
  }

  async addMultipleProducts(products) {
    for (const product of products) {
      await this.addProductToCart(product);
    }
  }

  async getCartItemCount() {
    return await this.cartBadge.textContent();
  }

  async goToCart() {
    await this.cartLink.click();
  }

  async logout() {
    await this.menuButton.click();
    await this.logoutLink.click();
  }
}

module.exports = ProductsPage;