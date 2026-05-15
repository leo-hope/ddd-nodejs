const Result = require('../../../../framework/common/result/Result');

class RemoveProductCommand {
  constructor() {
    this.productId = null;
    this.operator = null;
  }

  resultType() { return Result; }
}

module.exports = RemoveProductCommand;
