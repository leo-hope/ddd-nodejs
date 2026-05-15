class BaseResult {
  constructor() {
    this.code = 500;
    this.subCode = null;
    this.message = null;
  }

  isSuccess() {
    return this.code === 200;
  }
}

module.exports = BaseResult;
