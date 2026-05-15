const BaseEvent = require('../../../../framework/common/event/BaseEvent');

class ProductRemovedEvent extends BaseEvent {
  constructor(productId) {
    super();
    this.productId = productId;
  }
}

module.exports = ProductRemovedEvent;
