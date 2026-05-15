const ConcurrencyConflictException = require('./ConcurrencyConflictException');

const ConcurrencyConflicts = {
  check(count, msg) {
    if (count !== 1) {
      throw new ConcurrencyConflictException(msg || 'concurrency conflict');
    }
  },

  async checkFn(fn) {
    const result = await fn();
    if (!result || result === 0) {
      throw new ConcurrencyConflictException('concurrency conflict');
    }
  },
};

module.exports = ConcurrencyConflicts;
