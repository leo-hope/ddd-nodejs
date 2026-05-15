const BaseCommandHandler = require('../../../../../framework/core/commandhandling/BaseCommandHandler');
const ActivateProductCommand = require('../../../../client/command/product/ActivateProductCommand');
const ProductActivatedEvent = require('../../../../domain/event/product/ProductActivatedEvent');
const ProductErrorCode = require('../../../../domain/exception/ProductErrorCode');
const Result = require('../../../../../framework/common/result/Result');

class ActivateProductCommandHandler extends BaseCommandHandler {
  constructor({ productRepository, eventBus }) {
    super();
    this._productRepository = productRepository;
    this._eventBus = eventBus;
  }

  supportCommand() { return ActivateProductCommand; }

  async doHandle(command) {
    const product = await this._productRepository.selectById(command.productId);
    if (!product || product.deleted) {
      return Result.failure(ProductErrorCode.PRODUCT_NOT_EXISTS);
    }
    product.activate(command);
    await this._productRepository.activate(product);
    this._eventBus.publish(new ProductActivatedEvent(product.productId));
    return Result.success(product.productId);
  }
}

module.exports = ActivateProductCommandHandler;
