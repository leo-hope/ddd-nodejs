const Entity = require('./Entity');

class IdentityEntity extends Entity {
  constructor() {
    super();
    this._id = null;
  }

  get id() { return this._id; }
  set id(v) { this._id = v; }
}

module.exports = IdentityEntity;
