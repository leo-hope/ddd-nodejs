const Result = require('../../../../framework/common/result/Result');

class ActivateProductCommand {
  constructor() {
    this.productId = null;
    this.operator = null;
  }

  resultType() { return Result; }
}

module.exports = ActivateProductCommand;
