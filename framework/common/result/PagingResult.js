const MultiResult = require('./MultiResult');

class PagingResult extends MultiResult {
  constructor() {
    super();
    this.pageNum = 1;
    this.total = 0;
    this.pages = 0;
  }

  getCurrPage() { return this.pageNum; }

  static success(data, total, pages, pageNum) {
    const r = new PagingResult();
    r.code = 200;
    r.message = 'success.message';
    r.data = data || [];
    r.total = total || 0;
    r.pages = pages || 0;
    r.pageNum = pageNum || 1;
    return r;
  }

  static create(data, total, pages, pageNum) {
    return PagingResult.success(data, total, pages, pageNum);
  }

  static failure(errorCode, message) {
    const r = new PagingResult();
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

module.exports = PagingResult;
