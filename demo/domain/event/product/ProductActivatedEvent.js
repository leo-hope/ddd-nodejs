const BaseEvent = require('../../../../framework/common/event/BaseEvent');

class ProductActivatedEvent extends BaseEvent {
  constructor(productId) {
    super();
    this.productId = productId;
  }
}

module.exports = ProductActivatedEvent;
