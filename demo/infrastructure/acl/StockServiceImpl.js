class StockServiceImpl {
  lockStock(orderId, skuId, skuQuantity) {
    console.info(`[StockService] lockStock orderId=${orderId} skuId=${skuId} qty=${skuQuantity}`);
  }
}

module.exports = StockServiceImpl;
