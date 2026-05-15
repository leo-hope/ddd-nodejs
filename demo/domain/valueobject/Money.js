const ValueObject = require('../../../framework/common/domain/ValueObject');

class Money extends ValueObject {
  constructor(amount) {
    super();
    this._amount = Math.round((amount || 0) * 100) / 100;
  }

  getAmount() { return this._amount; }

  add(other) { return new Money(this._amount + other._amount); }
  subtract(other) { return new Money(this._amount - other._amount); }
  multiply(quantity) { return new Money(this._amount * quantity); }
  isGreaterThan(other) { return this._amount > other._amount; }
  isZero() { return this._amount === 0; }

  equals(other) {
    return other instanceof Money && this._amount === other._amount;
  }

  toString() { return `Money(${this._amount})`; }
}

Money.ZERO = new Money(0);

module.exports = Money;
