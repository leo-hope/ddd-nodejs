class ProductClientServiceImpl {
  constructor({ productAppService }) {
    this._productAppService = productAppService;
  }

  async createProduct(command) { return this._productAppService.createProduct(command); }
  async updateProduct(command) { return this._productAppService.updateProduct(command); }
  async getProduct(command) { return this._productAppService.getProduct(command); }
  async removeProduct(command) { return this._productAppService.removeProduct(command); }
  async activateProduct(command) { return this._productAppService.activateProduct(command); }
  async deactivateProduct(command) { return this._productAppService.deactivateProduct(command); }
  async queryProducts(command) { return this._productAppService.queryProducts(command); }
}

module.exports = ProductClientServiceImpl;
