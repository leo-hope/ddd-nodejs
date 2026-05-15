const IdentityEntity = require('./IdentityEntity');

class UUIDEntity extends IdentityEntity {
  constructor() {
    super();
    this._uuid = null;
  }

  get uuid() { return this._uuid; }
  set uuid(v) { this._uuid = v; }
}

module.exports = UUIDEntity;
