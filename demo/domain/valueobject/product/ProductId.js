const ValueObject = require('../../../../framework/common/domain/ValueObject');

class ProductId extends ValueObject {
  constructor(id) {
    super();
    if (!id) throw new Error('ProductId cannot be blank');
    this._id = id;
  }

  get id() { return this._id; }

  static create(id) { return new ProductId(id); }

  equals(other) {
    return other instanceof ProductId && this._id === other._id;
  }

  toString() { return this._id; }
}

module.exports = ProductId;
