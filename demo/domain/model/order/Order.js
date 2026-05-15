const Entity = require('../../../../framework/common/domain/Entity');
const OrderItem = require('./OrderItem');
const OrderStatus = require('../../valueobject/order/OrderStatus');
const Money = require('../../valueobject/Money');

class Order extends Entity {
  constructor(id) {
    super();
    this.id = id;
    this.title = null;
    this.buyerId = null;
    this.sellerId = null;
    this.items = [];
    this.totalAmount = Money.ZERO;
    this.status = OrderStatus.CREATED;
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  validate() {
    if (!this.id) throw new Error('order id is required');
    if (!this.title || !this.title.trim()) throw new Error('title is required');
    if (this.buyerId == null) throw new Error('buyerId is required');
    if (this.sellerId == null) throw new Error('sellerId is required');
    if (this.buyerId === this.sellerId) throw new Error('buyer and seller cannot be the same');
    if (this.title.length > 200) throw new Error('title length must be <= 200');
  }

  addItem(productId, productName, price, quantity) {
    const item = new OrderItem(this.id, productId, productName, price, quantity);
    this.items.push(item);
    this._calculateTotalAmount();
  }

  confirm() {
    if (this.status !== OrderStatus.CREATED) throw new Error('order must be in CREATED state to confirm');
    this.status = OrderStatus.CONFIRMED;
    this.updatedAt = new Date();
  }

  pay() {
    if (this.status !== OrderStatus.CONFIRMED) throw new Error('order must be in CONFIRMED state to pay');
    this.status = OrderStatus.PAID;
    this.updatedAt = new Date();
  }

  ship() {
    if (this.status !== OrderStatus.PAID) throw new Error('order must be in PAID state to ship');
    this.status = OrderStatus.SHIPPED;
    this.updatedAt = new Date();
  }

  deliver() {
    if (this.status !== OrderStatus.SHIPPED) throw new Error('order must be in SHIPPED state to deliver');
    this.status = OrderStatus.DELIVERED;
    this.updatedAt = new Date();
  }

  cancel() {
    if (this.status === OrderStatus.DELIVERED) throw new Error('delivered order cannot be cancelled');
    this.status = OrderStatus.CANCELLED;
    this.updatedAt = new Date();
  }

  _calculateTotalAmount() {
    this.totalAmount = this.items.reduce((sum, item) => {
      if (item.price && item.quantity) {
        return sum.add(item.price.multiply(item.quantity));
      }
      return sum;
    }, Money.ZERO);
  }
}

module.exports = Order;
