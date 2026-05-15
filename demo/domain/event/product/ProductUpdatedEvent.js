const BaseEvent = require('../../../../framework/common/event/BaseEvent');

class ProductUpdatedEvent extends BaseEvent {
  constructor(productId) {
    super();
    this.productId = productId;
  }
}

module.exports = ProductUpdatedEvent;
