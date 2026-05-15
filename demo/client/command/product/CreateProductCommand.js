const Result = require('../../../../framework/common/result/Result');

class CreateProductCommand {
  constructor() {
    this.name = null;
    this.description = null;
  }

  resultType() { return Result; }
}

module.exports = CreateProductCommand;
