const UUIDEntity = require('./UUIDEntity');

class ConcurrencySafeEntity extends UUIDEntity {
  constructor() {
    super();
    this.concurrencyVersion = 0;
  }
}

module.exports = ConcurrencySafeEntity;
