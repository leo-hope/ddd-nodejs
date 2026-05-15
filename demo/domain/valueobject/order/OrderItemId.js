const ValueObject = require('../../../../framework/common/domain/ValueObject');
const { randomUUID } = require('crypto');

class OrderItemId extends ValueObject {
  constructor(value) {
    super();
    this._value = value != null ? String(value) : randomUUID();
  }

  getValue() { return this._value; }

  equals(other) {
    return other instanceof OrderItemId && this._value === other._value;
  }
}

module.exports = OrderItemId;
