class CommandInvocation {
  constructor(command, commandHandler, commandExceptionHandler, interceptors) {
    this._command = command;
    this._commandHandler = commandHandler;
    this._commandExceptionHandler = commandExceptionHandler;
    this._interceptors = interceptors || [];
  }

  async invoke() {
    const command = this._command;
    let result;
    try {
      for (const interceptor of this._interceptors) {
        await interceptor.beforeHandle(command);
      }
      result = await this._commandHandler.handle(command);
    } catch (e) {
      const ResultClass = command.resultType ? command.resultType() : null;
      result = ResultClass ? new ResultClass() : { code: 500, message: 'error', isSuccess: () => false };
      result.code = 500;
      this._commandExceptionHandler.onException(command, result, e);
    } finally {
      if (result) {
        for (const interceptor of this._interceptors) {
          try {
            await interceptor.afterHandle(command, result);
          } catch (e) {
            console.error('[CommandInvocation] afterHandle error:', e);
          }
        }
      }
    }
    return result;
  }
}

module.exports = CommandInvocation;
