const http = require('http');
const { buildContainer } = require('./container');
const CreateProductCommand = require('../client/command/product/CreateProductCommand');
const UpdateProductCommand = require('../client/command/product/UpdateProductCommand');
const ActivateProductCommand = require('../client/command/product/ActivateProductCommand');
const DeactivateProductCommand = require('../client/command/product/DeactivateProductCommand');
const RemoveProductCommand = require('../client/command/product/RemoveProductCommand');
const GetProductCommand = require('../client/command/product/GetProductCommand');
const QueryProductCommand = require('../client/command/product/QueryProductCommand');
const CreateOrderCommand = require('../application/command/order/CreateOrderCommand');
const OrderPayCommand = require('../application/command/order/OrderPayCommand');

const container = buildContainer();
const { productAppService, orderAppService } = container;

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', chunk => { data += chunk; });
    req.on('end', () => {
      try { resolve(data ? JSON.parse(data) : {}); } catch (e) { resolve({}); }
    });
    req.on('error', reject);
  });
}

function parseQuery(url) {
  const idx = url.indexOf('?');
  if (idx === -1) return {};
  return Object.fromEntries(new URLSearchParams(url.slice(idx + 1)));
}

function respond(res, data, status = 200) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}

const server = http.createServer(async (req, res) => {
  const url = req.url.split('?')[0];
  const method = req.method;

  try {
    if (url === '/product/create' && method === 'POST') {
      const body = await readBody(req);
      const cmd = Object.assign(new CreateProductCommand(), body);
      respond(res, await productAppService.createProduct(cmd));
    } else if (url === '/product/update' && method === 'POST') {
      const body = await readBody(req);
      const cmd = Object.assign(new UpdateProductCommand(), body);
      respond(res, await productAppService.updateProduct(cmd));
    } else if (url === '/product/activate' && method === 'POST') {
      const body = await readBody(req);
      const cmd = Object.assign(new ActivateProductCommand(), body);
      respond(res, await productAppService.activateProduct(cmd));
    } else if (url === '/product/deactivate' && method === 'POST') {
      const body = await readBody(req);
      const cmd = Object.assign(new DeactivateProductCommand(), body);
      respond(res, await productAppService.deactivateProduct(cmd));
    } else if (url === '/product/delete' && method === 'POST') {
      const body = await readBody(req);
      const cmd = Object.assign(new RemoveProductCommand(), body);
      respond(res, await productAppService.removeProduct(cmd));
    } else if (url === '/product/get' && method === 'GET') {
      const cmd = Object.assign(new GetProductCommand(), parseQuery(req.url));
      respond(res, await productAppService.getProduct(cmd));
    } else if (url === '/product/query' && method === 'GET') {
      const cmd = Object.assign(new QueryProductCommand(), parseQuery(req.url));
      respond(res, await productAppService.queryProducts(cmd));
    } else if (url === '/order/create' && method === 'POST') {
      const body = await readBody(req);
      const cmd = new CreateOrderCommand();
      cmd.buyerId = body.uid;
      cmd.sellerId = body.sellerId || 2;
      cmd.skuId = body.skuId;
      cmd.skuQuantity = body.skuQuantity;
      const result = await orderAppService.createOrder(cmd);
      respond(res, result.data || result);
    } else if (url === '/order/pay' && method === 'POST') {
      const body = await readBody(req);
      const cmd = new OrderPayCommand();
      cmd.orderId = body.orderId;
      const result = await orderAppService.orderPay(cmd);
      respond(res, result.data || result);
    } else {
      respond(res, { code: 404, message: 'Not Found' }, 404);
    }
  } catch (e) {
    respond(res, { code: 500, message: e.message }, 500);
  }
});

const PORT = process.env.PORT || 8080;
server.listen(PORT, () => {
  console.log(`DDD Node.js demo server started on port ${PORT}`);
});

module.exports = server;
