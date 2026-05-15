const Converter = require('../../../../framework/core/converter/Converter');
const ProductDO = require('../../dataobject/ProductDO');
const Product = require('../../../domain/model/product/Product');

class ProductConverter extends Converter {
  serialize(product) {
    const d = new ProductDO();
    d.id = product.productId;
    d.name = product.name;
    d.description = product.description;
    d.status = product.status;
    d.deleted = product.deleted;
    d.creator = product.creator;
    d.operator = product.operator;
    return d;
  }

  deserialize(productDO) {
    const p = new Product();
    p.productId = productDO.id;
    p.name = productDO.name;
    p.description = productDO.description;
    p.status = productDO.status;
    p.deleted = productDO.deleted;
    p.creator = productDO.creator;
    p.operator = productDO.operator;
    return p;
  }
}

module.exports = ProductConverter;
