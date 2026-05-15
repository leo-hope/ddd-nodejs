const BaseResult = require('./BaseResult');

class MultiResult extends BaseResult {
  constructor() {
    super();
    this.data = null;
  }

  isEmpty() {
    return !this.data || this.data.length === 0;
  }

  static success(dataArray) {
    const r = new MultiResult();
    r.code = 200;
    r.message = 'success.message';
    r.data = dataArray || [];
    return r;
  }

  static failure(errorCode, message) {
    const r = new MultiResult();
    if (errorCode && typeof errorCode === 'object' && 'errorCode' in errorCode) {
      r.code = errorCode.errorCode;
      r.message = message || errorCode.errorMsg;
    } else {
      r.code = errorCode || 500;
      r.message = message || 'error';
    }
    return r;
  }

  static create(dataArray) {
    return MultiResult.success(dataArray);
  }
}

module.exports = MultiResult;
