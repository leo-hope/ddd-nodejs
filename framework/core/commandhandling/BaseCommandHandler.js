class BaseCommandHandler {
  supportCommand() {
    throw new Error('supportCommand() not implemented');
  }

  async handle(command) {
    console.debug(`[${this.constructor.name}] handling ${command.constructor.name}`);
    const result = await this.doHandle(command);
    console.debug(`[${this.constructor.name}] done`);
    return result;
  }

  async doHandle(command) {
    throw new Error('doHandle() not implemented');
  }
}

module.exports = BaseCommandHandler;
