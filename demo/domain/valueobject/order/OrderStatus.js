const OrderStatus = Object.freeze({
  CREATED:   'CREATED',
  CONFIRMED: 'CONFIRMED',
  PAID:      'PAID',
  SHIPPED:   'SHIPPED',
  DELIVERED: 'DELIVERED',
  CANCELLED: 'CANCELLED',
});

module.exports = OrderStatus;
