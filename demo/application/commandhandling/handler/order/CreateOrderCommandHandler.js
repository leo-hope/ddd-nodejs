const BaseCommandHandler = require('../../../../../framework/core/commandhandling/BaseCommandHandler');
const CreateOrderCommand = require('../../../command/order/CreateOrderCommand');
const Order = require('../../../../domain/model/order/Order');
const OrderId = require('../../../../domain/valueobject/order/OrderId');
const OrderCreatedEvent = require('../../../../domain/event/order/OrderCreatedEvent');
const Result = require('../../../../../framework/common/result/Result');

class CreateOrderCommandHandler extends BaseCommandHandler {
  constructor({ orderRepository, orderDomainService, eventBus, productService, stockService, marketingService }) {
    super();
    this._orderRepository = orderRepository;
    this._orderDomainService = orderDomainService;
    this._eventBus = eventBus;
    this._productService = productService;
    this._stockService = stockService;
    this._marketingService = marketingService;
  }

  supportCommand() { return CreateOrderCommand; }

  async doHandle(cmd) {
    const orderId = this._orderDomainService.nextId();
    this._stockService.lockStock(orderId, cmd.skuId, cmd.skuQuantity);
    this._marketingService.calcPrice({ orderId, skuId: cmd.skuId, skuQuantity: cmd.skuQuantity });
    const order = new Order(new OrderId(orderId));
    order.buyerId = cmd.buyerId || 1;
    order.sellerId = cmd.sellerId || 2;
    order.title = `Order-${orderId.slice(0, 8)}`;
    await this._orderRepository.createOrder(order);
    this._eventBus.publish(new OrderCreatedEvent(order.id.getValue()));
    return Result.success(order.id.getValue());
  }
}

module.exports = CreateOrderCommandHandler;
