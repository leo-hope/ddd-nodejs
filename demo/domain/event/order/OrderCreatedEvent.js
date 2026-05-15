const BaseEvent = require('../../../../framework/common/event/BaseEvent');

class OrderCreatedEvent extends BaseEvent {
  constructor(orderId) {
    super();
    this.orderId = orderId;
  }
}

module.exports = OrderCreatedEvent;
