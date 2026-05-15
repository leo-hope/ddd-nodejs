const BaseEventHandler = require('../../../framework/core/eventhandling/BaseEventHandler');
const ProductUpdatedEvent = require('../../domain/event/product/ProductUpdatedEvent');

class ProductUpdatedEventHandler extends BaseEventHandler {
  supportEventType() { return ProductUpdatedEvent; }

  async doHandle(event) {
    console.info(`[ProductUpdatedEventHandler] receive a ProductUpdatedEvent, id=${event.productId}`);
  }
}

module.exports = ProductUpdatedEventHandler;
