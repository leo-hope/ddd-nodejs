class OrderAppService {
  constructor({ createOrderCommandHandler, orderPayCommandHandler }) {
    this._createOrderCommandHandler = createOrderCommandHandler;
    this._orderPayCommandHandler = orderPayCommandHandler;
  }

  async createOrder(cmd) { return this._createOrderCommandHandler.handle(cmd); }
  async orderPay(cmd) { return this._orderPayCommandHandler.handle(cmd); }
}

module.exports = OrderAppService;
