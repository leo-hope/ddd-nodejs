const BasicErrorCode = Object.freeze({
  SUCCESS:              { errorCode: 200,   errorMsg: 'ok' },
  PARAMS_ERROR:         { errorCode: 400,   errorMsg: 'params.illegal' },
  SYS_ERROR:            { errorCode: 500,   errorMsg: 'system.error' },
  TIMEOUT:              { errorCode: 504,   errorMsg: 'timeout' },
  SOCKET_TIMEOUT:       { errorCode: 50402, errorMsg: 'socket.timeout' },
  CONCURRENCY_CONFLICT: { errorCode: 600,   errorMsg: 'concurrency.conflict' },
});

module.exports = BasicErrorCode;
