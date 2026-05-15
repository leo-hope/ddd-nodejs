const Product = require('../../../domain/model/product/Product');
const ProductId = require('../../../domain/valueobject/product/ProductId');
const PagingResult = require('../../../../framework/common/result/PagingResult');
const { randomUUID: uuidv4 } = require('crypto');

class ProductRepositoryImpl {
  constructor(productConverter) {
    this._converter = productConverter;
    this._store = new Map();
  }

  async save(product) {
    const d = this._converter.serialize(product);
    this._store.set(d.id, d);
    console.info(`[ProductRepository] save product, id=${product.productId}`);
  }

  async selectById(id) {
    if (this._store.has(id)) {
      return this._converter.deserialize(this._store.get(id));
    }
    // Stub: return a test product when not in store (matches Java behavior)
    const p = new Product();
    p.productId = id;
    p.name = 'test';
    p.description = 'test description';
    p.status = 1;
    p.deleted = false;
    return p;
  }

  async update(product) {
    const d = this._converter.serialize(product);
    this._store.set(d.id, d);
    console.info(`[ProductRepository] update product, id=${product.productId}`);
  }

  async deactivate(product) {
    if (this._store.has(product.productId)) {
      this._store.get(product.productId).status = 0;
    }
    console.info(`[ProductRepository] deactivate product, id=${product.productId}`);
  }

  async activate(product) {
    if (this._store.has(product.productId)) {
      this._store.get(product.productId).status = 1;
    }
    console.info(`[ProductRepository] activate product, id=${product.productId}`);
  }

  async remove(product) {
    if (this._store.has(product.productId)) {
      this._store.get(product.productId).deleted = true;
    }
    console.info(`[ProductRepository] remove product, id=${product.productId}`);
  }

  async queryProducts(query) {
    let products;
    if (this._store.size === 0) {
      const stub = new Product();
      stub.productId = '1';
      stub.name = 'test';
      stub.description = 'test description';
      stub.status = 1;
      stub.deleted = false;
      products = [stub];
    } else {
      products = Array.from(this._store.values())
        .filter(d => !d.deleted)
        .map(d => this._converter.deserialize(d));
    }
    return PagingResult.create(products, products.length, 1, query.pageNum || 1);
  }

  nextId() {
    return ProductId.create(uuidv4());
  }
}

module.exports = ProductRepositoryImpl;
