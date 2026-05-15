const Result = require('../../../../framework/common/result/Result');

class CreateOrderCommand {
  constructor() {
    this.buyerId = null;
    this.sellerId = null;
    this.skuId = null;
    this.skuQuantity = null;
  }

  resultType() { return Result; }
}

module.exports = CreateOrderCommand;
