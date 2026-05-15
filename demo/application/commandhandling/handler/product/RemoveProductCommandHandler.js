const BaseCommandHandler = require('../../../../../framework/core/commandhandling/BaseCommandHandler');
const RemoveProductCommand = require('../../../../client/command/product/RemoveProductCommand');
const ProductRemovedEvent = require('../../../../domain/event/product/ProductRemovedEvent');
const ProductErrorCode = require('../../../../domain/exception/ProductErrorCode');
const Result = require('../../../../../framework/common/result/Result');

class RemoveProductCommandHandler extends BaseCommandHandler {
  constructor({ productRepository, eventBus }) {
    super();
    this._productRepository = productRepository;
    this._eventBus = eventBus;
  }

  supportCommand() { return RemoveProductCommand; }

  async doHandle(command) {
    const product = await this._productRepository.selectById(command.productId);
    if (!product || product.deleted) {
      return Result.failure(ProductErrorCode.PRODUCT_NOT_EXISTS);
    }
    product.remove(command);
    await this._productRepository.remove(product);
    this._eventBus.publish(new ProductRemovedEvent(product.productId));
    return Result.success(product.productId);
  }
}

module.exports = RemoveProductCommandHandler;
