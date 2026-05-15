const { describe, it, beforeEach } = require('node:test');
const assert = require('node:assert/strict');

const { buildContainer } = require('../container');
const CreateProductCommand = require('../../client/command/product/CreateProductCommand');
const DeactivateProductCommand = require('../../client/command/product/DeactivateProductCommand');
const ActivateProductCommand = require('../../client/command/product/ActivateProductCommand');
const RemoveProductCommand = require('../../client/command/product/RemoveProductCommand');

describe('ProductAppServiceTest', () => {
  let productClientService;

  beforeEach(() => {
    const container = buildContainer();
    productClientService = container.productClientService;
  });

  it('testCreateProductOk', async () => {
    const cmd = new CreateProductCommand();
    cmd.name = 'test';
    cmd.description = 'demo';
    const result = await productClientService.createProduct(cmd);
    assert.ok(result, 'result should not be null');
    assert.ok(result.data, 'result.data should not be null');
    assert.strictEqual(result.isSuccess(), true);
  });

  it('testCreateProductNameOverLength', async () => {
    const cmd = new CreateProductCommand();
    cmd.name = 'testfffffffffff';
    cmd.description = 'demo';
    const result = await productClientService.createProduct(cmd);
    assert.ok(result, 'result should not be null');
    assert.strictEqual(result.code, 400);
  });

  it('testDeactivateProductOk', async () => {
    const cmd = new DeactivateProductCommand();
    cmd.productId = '3333333333';
    cmd.operator = 'test';
    const result = await productClientService.deactivateProduct(cmd);
    assert.ok(result, 'result should not be null');
    assert.ok(result.data, 'result.data should not be null');
    assert.strictEqual(result.isSuccess(), true);
  });

  it('testActivateProductOk', async () => {
    const cmd = new ActivateProductCommand();
    cmd.productId = '3333333333';
    cmd.operator = 'test';
    const result = await productClientService.activateProduct(cmd);
    assert.ok(result, 'result should not be null');
    assert.ok(result.data, 'result.data should not be null');
    assert.strictEqual(result.isSuccess(), true);
  });

  it('testRemoveProductOk', async () => {
    const cmd = new RemoveProductCommand();
    cmd.productId = '3333333333';
    cmd.operator = 'test';
    const result = await productClientService.removeProduct(cmd);
    assert.ok(result, 'result should not be null');
    assert.ok(result.data, 'result.data should not be null');
    assert.strictEqual(result.isSuccess(), true);
  });
});
