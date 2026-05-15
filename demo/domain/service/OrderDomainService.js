const { randomUUID: uuidv4 } = require('crypto');

class OrderDomainService {
  nextId() { return uuidv4(); }
}

module.exports = OrderDomainService;
