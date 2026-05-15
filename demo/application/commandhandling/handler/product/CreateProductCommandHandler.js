const BaseCommandHandler = require('../../../../../framework/core/commandhandling/BaseCommandHandler');
const CreateProductCommand = require('../../../../client/command/product/CreateProductCommand');
const Product = require('../../../../domain/model/product/Product');
const ProductCreatedEvent = require('../../../../domain/event/product/ProductCreatedEvent');
const Result = require('../../../../../framework/common/result/Result');

class CreateProductCommandHandler extends BaseCommandHandler {
  constructor({ productRepository, productDomainService, eventBus }) {
    super();
    this._productRepository = productRepository;
    this._productDomainService = productDomainService;
    this._eventBus = eventBus;
  }

  supportCommand() { return CreateProductCommand; }

  async doHandle(command) {
    const productId = this._productDomainService.nextId();
    const product = Product.create(productId, command.name, command.description);
    await this._productRepository.save(product);
    this._eventBus.publish(new ProductCreatedEvent(product.productId));
    return Result.success(product.productId);
  }
}

module.exports = CreateProductCommandHandler;
