class ProductAppService {
  constructor({ commandBus }) {
    this._commandBus = commandBus;
  }

  async createProduct(command) { return this._commandBus.dispatch(command); }
  async getProduct(command) { return this._commandBus.dispatch(command); }
  async updateProduct(command) { return this._commandBus.dispatch(command); }
  async activateProduct(command) { return this._commandBus.dispatch(command); }
  async deactivateProduct(command) { return this._commandBus.dispatch(command); }
  async removeProduct(command) { return this._commandBus.dispatch(command); }
  async queryProducts(command) { return this._commandBus.dispatch(command); }
}

module.exports = ProductAppService;
