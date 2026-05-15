class CommandInterceptorResolver {
  constructor() {
    this._globalInterceptors = [];
    this._interceptorsMapping = new Map();
  }

  registerCommandInterceptor(interceptor) {
    const type = interceptor.supportCommandType();
    if (type == null) {
      this._globalInterceptors.push(interceptor);
    } else {
      if (!this._interceptorsMapping.has(type)) {
        this._interceptorsMapping.set(type, []);
      }
      this._interceptorsMapping.get(type).push(interceptor);
    }
  }

  resolveInterceptors(commandConstructor) {
    const specific = this._interceptorsMapping.get(commandConstructor) || [];
    return [...this._globalInterceptors, ...specific];
  }
}

module.exports = CommandInterceptorResolver;
