const express = require('express');
const CreateOrderCommand = require('../../application/command/order/CreateOrderCommand');
const OrderPayCommand = require('../../application/command/order/OrderPayCommand');

class OrderController {
  constructor({ orderAppService }) {
    this._orderAppService = orderAppService;
  }

  buildRouter() {
    const router = express.Router();

    router.post('/create', async (req, res) => {
      try {
        const cmd = new CreateOrderCommand();
        cmd.buyerId = req.body.uid;
        cmd.sellerId = req.body.sellerId || 2;
        cmd.skuId = req.body.skuId;
        cmd.skuQuantity = req.body.skuQuantity;
        const result = await this._orderAppService.createOrder(cmd);
        res.json(result.data || result);
      } catch (e) {
        res.status(500).json({ code: 500, message: e.message });
      }
    });

    router.post('/pay', async (req, res) => {
      try {
        const cmd = new OrderPayCommand();
        cmd.orderId = req.body.orderId;
        const result = await this._orderAppService.orderPay(cmd);
        res.json(result.data || result);
      } catch (e) {
        res.status(500).json({ code: 500, message: e.message });
      }
    });

    return router;
  }
}

module.exports = OrderController;
