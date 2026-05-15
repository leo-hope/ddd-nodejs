const BaseCommandHandler = require('../../../../../framework/core/commandhandling/BaseCommandHandler');
const OrderPayCommand = require('../../../command/order/OrderPayCommand');
const Result = require('../../../../../framework/common/result/Result');

class OrderPayCommandHandler extends BaseCommandHandler {
  constructor({ orderRepository }) {
    super();
    this._orderRepository = orderRepository;
  }

  supportCommand() { return OrderPayCommand; }

  async doHandle(cmd) {
    const order = await this._orderRepository.getOrder(cmd.orderId);
    order.pay();
    await this._orderRepository.orderPay(order);
    return Result.success(order.id.getValue());
  }
}

module.exports = OrderPayCommandHandler;
