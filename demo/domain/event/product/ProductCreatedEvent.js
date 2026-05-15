const BaseEvent = require('../../../../framework/common/event/BaseEvent');

class ProductCreatedEvent extends BaseEvent {
  constructor(productId) {
    super();
    this.productId = productId;
  }
}

module.exports = ProductCreatedEvent;
