/**
 * Product client service interface.
 * Concrete implementation: demo/adapter/ProductClientServiceImpl.js
 */
class ProductClientService {
  async createProduct(command) { throw new Error('not implemented'); }
  async updateProduct(command) { throw new Error('not implemented'); }
  async getProduct(command) { throw new Error('not implemented'); }
  async removeProduct(command) { throw new Error('not implemented'); }
  async activateProduct(command) { throw new Error('not implemented'); }
  async deactivateProduct(command) { throw new Error('not implemented'); }
  async queryProducts(command) { throw new Error('not implemented'); }
}

module.exports = ProductClientService;
