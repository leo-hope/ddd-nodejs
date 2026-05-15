const ValueObject = require('../../../../framework/common/domain/ValueObject');
const { randomUUID } = require('crypto');

class OrderId extends ValueObject {
  constructor(value) {
    super();
    this._value = value != null ? String(value) : randomUUID();
  }

  getValue() { return this._value; }

  equals(other) {
    return other instanceof OrderId && this._value === other._value;
  }

  toString() { return this._value; }
}

module.exports = OrderId;
