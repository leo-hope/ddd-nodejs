const BaseCommandHandler = require('../../../../../framework/core/commandhandling/BaseCommandHandler');
const UpdateProductCommand = require('../../../../client/command/product/UpdateProductCommand');
const ProductUpdatedEvent = require('../../../../domain/event/product/ProductUpdatedEvent');
const ProductErrorCode = require('../../../../domain/exception/ProductErrorCode');
const Result = require('../../../../../framework/common/result/Result');

class UpdateProductCommandHandler extends BaseCommandHandler {
  constructor({ productRepository, eventBus }) {
    super();
    this._productRepository = productRepository;
    this._eventBus = eventBus;
  }

  supportCommand() { return UpdateProductCommand; }

  async doHandle(command) {
    const product = await this._productRepository.selectById(command.productId);
    if (!product || product.deleted) {
      return Result.failure(ProductErrorCode.PRODUCT_NOT_EXISTS);
    }
    product.update(command);
    await this._productRepository.update(product);
    this._eventBus.publish(new ProductUpdatedEvent(product.productId));
    return Result.success(product.productId);
  }
}

module.exports = UpdateProductCommandHandler;
