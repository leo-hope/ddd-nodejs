class ValidateCommandInterceptor {
  constructor(commandValidatorResolver) {
    this._commandValidatorResolver = commandValidatorResolver;
  }

  supportCommandType() { return null; }

  async beforeHandle(command) {
    const globalValidators = this._commandValidatorResolver.getGlobalValidators();
    for (const validator of globalValidators) {
      if (validator.supportCommand(command)) {
        await validator.validate(command);
      }
    }
    const specificValidator = this._commandValidatorResolver.resolve(command);
    if (specificValidator) {
      await specificValidator.validate(command);
    }
  }

  async afterHandle(command, result) {}
}

module.exports = ValidateCommandInterceptor;
