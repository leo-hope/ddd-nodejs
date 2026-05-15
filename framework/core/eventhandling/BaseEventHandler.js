class BaseEventHandler {
  supportEventType() {
    throw new Error('supportEventType() not implemented');
  }

  support(event) { return true; }

  async handle(event) {
    console.debug(`[${this.constructor.name}] handling ${event.constructor.name}`);
    await this.doHandle(event);
  }

  async doHandle(event) {
    throw new Error('doHandle() not implemented');
  }
}

module.exports = BaseEventHandler;
