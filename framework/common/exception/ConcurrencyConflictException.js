const BaseException = require('./BaseException');
const BasicErrorCode = require('./BasicErrorCode');

class ConcurrencyConflictException extends BaseException {
  constructor(message) {
    super(BasicErrorCode.CONCURRENCY_CONFLICT, message);
    this.name = 'ConcurrencyConflictException';
  }
}

module.exports = ConcurrencyConflictException;
