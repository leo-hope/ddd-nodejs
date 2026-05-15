const BaseEventHandler = require('../../../framework/core/eventhandling/BaseEventHandler');
const ProductCreatedEvent = require('../../domain/event/product/ProductCreatedEvent');

class ProductCreatedEventHandler extends BaseEventHandler {
  supportEventType() { return ProductCreatedEvent; }

  async doHandle(event) {
    console.info(`[ProductCreatedEventHandler] receive a ProductCreatedEvent, id=${event.productId}`);
  }
}

module.exports = ProductCreatedEventHandler;
