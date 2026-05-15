const CreateProductCommand = require('../../../../client/command/product/CreateProductCommand');

class CreateProductInterceptor {
  supportCommandType() { return CreateProductCommand; }

  async beforeHandle(command) {
    console.info('[CreateProductInterceptor] preHandle');
  }

  async afterHandle(command, result) {
    console.info('[CreateProductInterceptor] postHandle');
  }
}

module.exports = CreateProductInterceptor;
