const CreateProductCommand = require('../../../client/command/product/CreateProductCommand');
const IllegalArgumentError = require('../../../../framework/common/exception/IllegalArgumentError');

class CreateProductCommandValidator {
  supportType() { return CreateProductCommand; }

  validate(command) {
    if (!command) throw new IllegalArgumentError('command is required');
    if (!command.name) throw new IllegalArgumentError('name is required');
    if (command.name.length > 10) throw new IllegalArgumentError('name length must be <= 10');
  }
}

module.exports = CreateProductCommandValidator;
