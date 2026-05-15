const BaseCommandHandler = require('../../../../../framework/core/commandhandling/BaseCommandHandler');
const DeactivateProductCommand = require('../../../../client/command/product/DeactivateProductCommand');
const ProductDeactivatedEvent = require('../../../../domain/event/product/ProductDeactivatedEvent');
const ProductErrorCode = require('../../../../domain/exception/ProductErrorCode');
const Result = require('../../../../../framework/common/result/Result');

class DeactivateProductCommandHandler extends BaseCommandHandler {
  constructor({ productRepository, eventBus }) {
    super();
    this._productRepository = productRepository;
    this._eventBus = eventBus;
  }

  supportCommand() { return DeactivateProductCommand; }

  async doHandle(command) {
    const product = await this._productRepository.selectById(command.productId);
    if (!product || product.deleted) {
      return Result.failure(ProductErrorCode.PRODUCT_NOT_EXISTS);
    }
    product.deactivate(command);
    await this._productRepository.deactivate(product);
    this._eventBus.publish(new ProductDeactivatedEvent(product.productId));
    return Result.success(product.productId);
  }
}

module.exports = DeactivateProductCommandHandler;
