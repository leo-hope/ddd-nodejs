const Order = require('../../../domain/model/order/Order');
const OrderId = require('../../../domain/valueobject/order/OrderId');
const OrderStatus = require('../../../domain/valueobject/order/OrderStatus');

class OrderRepositoryImpl {
  constructor() {
    this._store = new Map();
  }

  async getOrder(orderId) {
    if (this._store.has(orderId)) {
      return this._store.get(orderId);
    }
    // Stub: return a test order in CONFIRMED state so pay() succeeds
    const order = new Order(new OrderId(orderId));
    order.title = 'test';
    order.buyerId = 1;
    order.sellerId = 2;
    order.status = OrderStatus.CONFIRMED;
    return order;
  }

  async createOrder(order) {
    this._store.set(order.id.getValue(), order);
    console.info(`[OrderRepository] createOrder, id=${order.id.getValue()}`);
  }

  async orderPay(order) {
    this._store.set(order.id.getValue(), order);
    console.info(`[OrderRepository] orderPay, id=${order.id.getValue()}`);
  }
}

module.exports = OrderRepositoryImpl;
