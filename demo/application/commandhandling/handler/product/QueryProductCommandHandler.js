const BaseCommandHandler = require('../../../../../framework/core/commandhandling/BaseCommandHandler');
const QueryProductCommand = require('../../../../client/command/product/QueryProductCommand');
const PagingResult = require('../../../../../framework/common/result/PagingResult');

class QueryProductCommandHandler extends BaseCommandHandler {
  constructor({ productRepository, productAssembler }) {
    super();
    this._productRepository = productRepository;
    this._productAssembler = productAssembler;
  }

  supportCommand() { return QueryProductCommand; }

  async doHandle(command) {
    const query = {
      productId: command.productId,
      name: command.name,
      pageNum: command.pageNum || 1,
      pageSize: command.pageSize || 20,
    };
    const result = await this._productRepository.queryProducts(query);
    if (!result.isSuccess()) {
      return PagingResult.failure(result.code, result.message);
    }
    if (!result.data || result.data.length === 0) {
      return PagingResult.create([], 0, 0, query.pageNum);
    }
    const dtos = result.data.map(p => this._productAssembler.assemble(p));
    return PagingResult.create(dtos, result.total, result.pages, result.pageNum);
  }
}

module.exports = QueryProductCommandHandler;
