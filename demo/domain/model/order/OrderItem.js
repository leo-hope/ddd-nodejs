const Entity = require('../../../../framework/common/domain/Entity');
const OrderItemId = require('../../valueobject/order/OrderItemId');

class OrderItem extends Entity {
  constructor(orderId, productId, productName, price, quantity) {
    super();
    this.orderItemId = new OrderItemId();
    this.orderId = orderId;
    this.productId = productId;
    this.productName = productName;
    this.price = price;
    this.quantity = quantity;
  }

  validate() {
    if (!this.productId) throw new Error('productId is required');
    if (this.quantity < 1 || this.quantity > 100) {
      throw new Error('quantity must be between 1 and 100');
    }
  }
}

module.exports = OrderItem;
