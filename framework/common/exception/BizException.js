const BaseException = require('./BaseException');
const BasicErrorCode = require('./BasicErrorCode');

class BizException extends BaseException {
  constructor(errorCode, message) {
    super(errorCode, message);
    this.name = 'BizException';
  }

  static create(errorCode, message) {
    return new BizException(errorCode, message);
  }

  static createSystemError(message) {
    return new BizException(BasicErrorCode.SYS_ERROR, message);
  }
}

module.exports = BizException;
