const Result = require('../../../../framework/common/result/Result');

class DeactivateProductCommand {
  constructor() {
    this.productId = null;
    this.operator = null;
  }

  resultType() { return Result; }
}

module.exports = DeactivateProductCommand;
