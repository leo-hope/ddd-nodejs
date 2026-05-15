const BasicErrorCode = require('../../common/exception/BasicErrorCode');
const BizException = require('../../common/exception/BizException');

class CommandExceptionHandler {
  onException(command, result, error) {
    if (error.name === 'IllegalArgumentError') {
      console.info(`[CommandExceptionHandler] params error: ${error.message}`);
      result.code = BasicErrorCode.PARAMS_ERROR.errorCode;
      result.message = error.message || BasicErrorCode.PARAMS_ERROR.errorMsg;
    } else if (error instanceof BizException || error.name === 'BizException') {
      console.info(`[CommandExceptionHandler] biz error: ${error.message}`);
      result.code = error.errorCode || BasicErrorCode.SYS_ERROR.errorCode;
      result.message = error.message || error.errorMsg;
    } else {
      console.error(`[CommandExceptionHandler] system error:`, error);
      result.code = BasicErrorCode.SYS_ERROR.errorCode;
      result.message = error.message || BasicErrorCode.SYS_ERROR.errorMsg;
    }
  }
}

module.exports = CommandExceptionHandler;
