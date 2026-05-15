const PagingResult = require('../../../../framework/common/result/PagingResult');

class QueryProductCommand {
  constructor() {
    this.productId = null;
    this.name = null;
    this.pageNum = 1;
    this.pageSize = 20;
  }

  resultType() { return PagingResult; }
}

module.exports = QueryProductCommand;
