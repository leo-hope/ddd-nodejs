class BaseEvent {
  constructor() {
    this._occurredTime = new Date();
  }

  occurredTime() { return this._occurredTime; }
  getTag() { return null; }
}

module.exports = BaseEvent;
