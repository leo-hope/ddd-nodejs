const CommandHandlerResolver = require('./CommandHandlerResolver');
const CommandInterceptorResolver = require('./CommandInterceptorResolver');
const CommandValidatorResolver = require('./CommandValidatorResolver');
const CommandExceptionHandler = require('./CommandExceptionHandler');
const ValidateCommandInterceptor = require('./ValidateCommandInterceptor');
const CommandInvocation = require('./CommandInvocation');

class CommandBus {
  constructor() {
    this._commandHandlerResolver = new CommandHandlerResolver();
    this._commandInterceptorResolver = new CommandInterceptorResolver();
    this._commandValidatorResolver = new CommandValidatorResolver();
    this._commandExceptionHandler = new CommandExceptionHandler();
  }

  init() {
    const validateInterceptor = new ValidateCommandInterceptor(this._commandValidatorResolver);
    this._commandInterceptorResolver.registerCommandInterceptor(validateInterceptor);
  }

  registerCommandHandler(handler) {
    this._commandHandlerResolver.registerCommandHandler(handler);
  }

  registerCommandInterceptor(interceptor) {
    this._commandInterceptorResolver.registerCommandInterceptor(interceptor);
  }

  registerValidator(validator) {
    this._commandValidatorResolver.registerValidator(validator);
  }

  async dispatch(command) {
    const handler = this._commandHandlerResolver.resolve(command);
    const interceptors = this._commandInterceptorResolver.resolveInterceptors(command.constructor);
    const invocation = new CommandInvocation(command, handler, this._commandExceptionHandler, interceptors);
    return invocation.invoke();
  }
}

module.exports = CommandBus;
