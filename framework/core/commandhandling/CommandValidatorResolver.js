class CommandValidatorResolver {
  constructor() {
    this._commandValidatorMapping = new Map();
    this._globalValidators = [];
  }

  registerValidator(validator) {
    const type = validator.supportType();
    if (type == null) {
      this._globalValidators.push(validator);
    } else {
      this._commandValidatorMapping.set(type, validator);
    }
  }

  resolve(command) {
    return this._commandValidatorMapping.get(command.constructor) || null;
  }

  getGlobalValidators() {
    return this._globalValidators;
  }
}

module.exports = CommandValidatorResolver;
