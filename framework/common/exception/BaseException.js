class BaseException extends Error {
  constructor(errorCode, message) {
    super(message || (errorCode && errorCode.errorMsg) || 'error');
    this.name = 'BaseException';
    if (errorCode && typeof errorCode === 'object' && 'errorCode' in errorCode) {
      this.errorCode = errorCode.errorCode;
      this.errorMsg = message || errorCode.errorMsg;
    } else {
      this.errorCode = errorCode || 500;
      this.errorMsg = message || 'error';
    }
  }
}

module.exports = BaseException;
