class GlobalCommandValidator {
  supportType() { return null; }

  supportCommand(command) { return true; }

  validate(command) {
    throw new Error('validate() not implemented');
  }
}

module.exports = GlobalCommandValidator;
