class CommandHandlerResolver {
  constructor() {
    this._handlerMap = new Map();
  }

  registerCommandHandler(handler) {
    const key = handler.supportCommand();
    if (this._handlerMap.has(key)) {
      throw new Error(`Duplicate command handler for: ${key.name}`);
    }
    this._handlerMap.set(key, handler);
  }

  resolve(command) {
    const handler = this._handlerMap.get(command.constructor);
    if (!handler) {
      throw new Error(`CannotFindCommandHandler for: ${command.constructor.name}`);
    }
    return handler;
  }
}

module.exports = CommandHandlerResolver;
