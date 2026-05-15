const ConcurrencySafeEntity = require('../../../../framework/common/domain/ConcurrencySafeEntity');

class Product extends ConcurrencySafeEntity {
  constructor() {
    super();
    this.productId = null;
    this.name = null;
    this.description = null;
    this.status = 1;
    this.deleted = false;
    this.creator = null;
    this.operator = null;
  }

  static create(productId, name, description) {
    const p = new Product();
    p.productId = productId;
    p.name = name;
    p.description = description;
    return p;
  }

  setName(newName) {
    if (!newName || !newName.trim()) throw new Error('name cannot be blank');
    this.name = newName;
    return this;
  }

  setDescription(newDescription) {
    this.description = newDescription;
    return this;
  }

  remove(command) {
    this.deleted = true;
    this.operator = command.operator;
  }

  deactivate(command) {
    this.status = 0;
    this.operator = command.operator;
  }

  activate(command) {
    this.status = 1;
    this.operator = command.operator;
  }

  update(command) {
    this.name = command.name;
    this.description = command.description;
  }
}

module.exports = Product;
