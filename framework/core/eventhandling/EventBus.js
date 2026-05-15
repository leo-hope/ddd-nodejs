class EventBus {
  constructor() {
    this._handlerMapping = new Map();
  }

  registerHandler(handler) {
    const type = handler.supportEventType();
    if (!this._handlerMapping.has(type)) {
      this._handlerMapping.set(type, []);
    }
    this._handlerMapping.get(type).push(handler);
  }

  publish(event) {
    this._doPublish(event, false);
  }

  asyncPublish(event) {
    setImmediate(() => this._doPublish(event, true));
  }

  async _doPublish(event, async) {
    const handlers = this._handlerMapping.get(event.constructor) || [];
    const matched = handlers.filter(h => h.support(event));
    for (const handler of matched) {
      try {
        if (async) {
          setImmediate(() => handler.handle(event).catch(e => {
            console.error(`[EventBus] async handler error:`, e);
          }));
        } else {
          await handler.handle(event);
        }
      } catch (e) {
        console.error(`[EventBus] handler error in ${handler.constructor.name}:`, e);
      }
    }
  }
}

module.exports = EventBus;
