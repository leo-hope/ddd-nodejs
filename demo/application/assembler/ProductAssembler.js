const Assembler = require('../../../framework/core/assembler/Assembler');
const ProductDTO = require('../../client/dto/ProductDTO');

class ProductAssembler extends Assembler {
  assemble(product) {
    const dto = new ProductDTO();
    dto.productId = product.productId;
    dto.name = product.name;
    dto.description = product.description;
    dto.status = product.status;
    dto.deleted = product.deleted;
    dto.creator = product.creator;
    dto.operator = product.operator;
    return dto;
  }
}

module.exports = ProductAssembler;
