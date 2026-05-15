const Result = require('../../../../framework/common/result/Result');

class GetProductCommand {
  constructor() {
    this.productId = null;
  }

  resultType() { return Result; }
}

module.exports = GetProductCommand;
