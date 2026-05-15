const BaseResult = require('./BaseResult');

class Result extends BaseResult {
  constructor() {
    super();
    this.data = null;
  }

  static success(data) {
    const r = new Result();
    r.code = 200;
    r.message = 'success.message';
    r.data = data !== undefined ? data : null;
    return r;
  }

  static failure(errorCode, message) {
    const r = new Result();
    if (errorCode && typeof errorCode === 'object' && 'errorCode' in errorCode) {
      r.code = errorCode.errorCode;
      r.message = message || errorCode.errorMsg;
    } else {
      r.code = errorCode || 500;
      r.message = message || 'error';
    }
    return r;
  }
}

module.exports = Result;
