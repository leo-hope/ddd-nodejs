const { randomUUID: uuidv4 } = require('crypto');
const Product = require('../model/product/Product');

class ProductDomainService {
  nextId() { return uuidv4(); }

  createProduct(command) {
    const product = Product.create(this.nextId(), command.name, command.description);
    product.validate();
    return product;
  }
}

module.exports = ProductDomainService;
