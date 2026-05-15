const CreateProductCommand = require('../../../../client/command/product/CreateProductCommand');

class Order2CreateProductInterceptor {
  supportCommandType() { return CreateProductCommand; }

  async beforeHandle(command) {
    console.info('[Order2CreateProductInterceptor] preHandle');
  }

  async afterHandle(command, result) {
    console.info('[Order2CreateProductInterceptor] postHandle');
  }
}

module.exports = Order2CreateProductInterceptor;
