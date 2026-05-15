const express = require('express');
const CreateProductCommand = require('../../client/command/product/CreateProductCommand');
const UpdateProductCommand = require('../../client/command/product/UpdateProductCommand');
const ActivateProductCommand = require('../../client/command/product/ActivateProductCommand');
const DeactivateProductCommand = require('../../client/command/product/DeactivateProductCommand');
const RemoveProductCommand = require('../../client/command/product/RemoveProductCommand');
const GetProductCommand = require('../../client/command/product/GetProductCommand');
const QueryProductCommand = require('../../client/command/product/QueryProductCommand');

class ProductController {
  constructor({ productAppService }) {
    this._productAppService = productAppService;
  }

  buildRouter() {
    const router = express.Router();

    router.get('/query', async (req, res) => {
      try {
        const cmd = Object.assign(new QueryProductCommand(), req.query);
        const result = await this._productAppService.queryProducts(cmd);
        res.json(result);
      } catch (e) {
        res.status(500).json({ code: 500, message: e.message });
      }
    });

    router.post('/create', async (req, res) => {
      try {
        const cmd = Object.assign(new CreateProductCommand(), req.body);
        const result = await this._productAppService.createProduct(cmd);
        res.json(result);
      } catch (e) {
        res.status(500).json({ code: 500, message: e.message });
      }
    });

    router.post('/update', async (req, res) => {
      try {
        const cmd = Object.assign(new UpdateProductCommand(), req.body);
        const result = await this._productAppService.updateProduct(cmd);
        res.json(result);
      } catch (e) {
        res.status(500).json({ code: 500, message: e.message });
      }
    });

    router.get('/get', async (req, res) => {
      try {
        const cmd = Object.assign(new GetProductCommand(), req.query);
        const result = await this._productAppService.getProduct(cmd);
        res.json(result);
      } catch (e) {
        res.status(500).json({ code: 500, message: e.message });
      }
    });

    router.post('/activate', async (req, res) => {
      try {
        const cmd = Object.assign(new ActivateProductCommand(), req.body);
        const result = await this._productAppService.activateProduct(cmd);
        res.json(result);
      } catch (e) {
        res.status(500).json({ code: 500, message: e.message });
      }
    });

    router.post('/deactivate', async (req, res) => {
      try {
        const cmd = Object.assign(new DeactivateProductCommand(), req.body);
        const result = await this._productAppService.deactivateProduct(cmd);
        res.json(result);
      } catch (e) {
        res.status(500).json({ code: 500, message: e.message });
      }
    });

    router.post('/delete', async (req, res) => {
      try {
        const cmd = Object.assign(new RemoveProductCommand(), req.body);
        const result = await this._productAppService.removeProduct(cmd);
        res.json(result);
      } catch (e) {
        res.status(500).json({ code: 500, message: e.message });
      }
    });

    return router;
  }
}

module.exports = ProductController;
