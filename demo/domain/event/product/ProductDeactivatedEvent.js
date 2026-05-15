const BaseEvent = require('../../../../framework/common/event/BaseEvent');

class ProductDeactivatedEvent extends BaseEvent {
  constructor(productId) {
    super();
    this.productId = productId;
  }
}

module.exports = ProductDeactivatedEvent;
