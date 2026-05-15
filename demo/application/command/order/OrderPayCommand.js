const Result = require('../../../../framework/common/result/Result');

class OrderPayCommand {
  constructor() {
    this.orderId = null;
  }

  resultType() { return Result; }
}

module.exports = OrderPayCommand;
