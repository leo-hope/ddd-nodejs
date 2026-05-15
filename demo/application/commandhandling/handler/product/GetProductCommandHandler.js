const BaseCommandHandler = require('../../../../../framework/core/commandhandling/BaseCommandHandler');
const GetProductCommand = require('../../../../client/command/product/GetProductCommand');
const ProductErrorCode = require('../../../../domain/exception/ProductErrorCode');
const Result = require('../../../../../framework/common/result/Result');

class GetProductCommandHandler extends BaseCommandHandler {
  constructor({ productRepository, productAssembler }) {
    super();
    this._productRepository = productRepository;
    this._productAssembler = productAssembler;
  }

  supportCommand() { return GetProductCommand; }

  async doHandle(command) {
    const product = await this._productRepository.selectById(command.productId);
    if (!product || product.deleted) {
      return Result.failure(ProductErrorCode.PRODUCT_NOT_EXISTS);
    }
    const dto = this._productAssembler.assemble(product);
    return Result.success(dto);
  }
}

module.exports = GetProductCommandHandler;
