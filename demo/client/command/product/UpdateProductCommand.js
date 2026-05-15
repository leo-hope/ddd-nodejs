const Result = require('../../../../framework/common/result/Result');

class UpdateProductCommand {
  constructor() {
    this.productId = null;
    this.name = null;
    this.description = null;
  }

  resultType() { return Result; }
}

module.exports = UpdateProductCommand;
