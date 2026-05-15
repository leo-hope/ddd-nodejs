# DDD Node.js

Java DDD 框架和示例应用的 Node.js 重构版本。

## 技术栈

- Node.js 18+（使用内置模块：`crypto`、`node:test`、`http`）
- 无外部运行时依赖（纯 Node.js 实现）
- Express.js（可选，用于 HTTP 服务器，需单独安装）

## 项目结构

```
ddd-nodejs/
├── framework/              # DDD 框架核心（对应 Java 的 ddd-common + ddd-core）
│   ├── common/             # 基础类
│   │   ├── domain/         # Entity, ValueObject, IdentityEntity, ConcurrencySafeEntity
│   │   ├── event/          # BaseEvent
│   │   ├── exception/      # BasicErrorCode, BizException, ConcurrencyConflicts, ...
│   │   ├── result/         # BaseResult, Result<T>, MultiResult<T>, PagingResult<T>
│   │   ├── query/          # PagingQuery
│   │   ├── validator/      # GlobalCommandValidator
│   │   └── util/           # PagingUtils
│   └── core/               # 命令/事件总线
│       ├── commandhandling/ # CommandBus, CommandInvocation, BaseCommandHandler, ...
│       ├── eventhandling/  # EventBus, BaseEventHandler
│       ├── converter/      # Converter
│       └── assembler/      # Assembler
└── demo/                   # 示例应用（对应 Java 的 ddd-module-demo）
    ├── client/             # 对外 API（命令、DTO、接口）
    ├── domain/             # 领域模型（Product、Order、值对象、领域服务、事件）
    ├── infrastructure/     # 基础设施（仓储实现、ACL 适配器，内存存储）
    ├── application/        # 应用层（命令处理器、拦截器、事件处理器、应用服务）
    ├── adapter/            # 适配器（REST 控制器、客户端服务实现）
    └── bootstrap/          # 启动入口（DI 容器、HTTP 服务器、集成测试）
```

## 运行测试

```bash
node --test demo/bootstrap/__tests__/ProductAppServiceTest.test.js
```

或者：

```bash
npm test
```

测试结果示例：

```
▶ ProductAppServiceTest
  ✔ testCreateProductOk
  ✔ testCreateProductNameOverLength
  ✔ testDeactivateProductOk
  ✔ testActivateProductOk
  ✔ testRemoveProductOk
✔ ProductAppServiceTest
ℹ tests 5
ℹ pass 5
ℹ fail 0
```

## 启动 HTTP 服务器

```bash
node demo/bootstrap/server.js
# 服务器启动在 http://localhost:8080
```

### API 示例

```bash
# 创建商品（成功）
curl -X POST http://localhost:8080/product/create \
  -H 'Content-Type: application/json' \
  -d '{"name":"test","description":"demo"}'
# → {"code":200,"data":"<uuid>","message":"success.message"}

# 创建商品（名称超长，验证失败）
curl -X POST http://localhost:8080/product/create \
  -H 'Content-Type: application/json' \
  -d '{"name":"toolongname","description":"demo"}'
# → {"code":400,"message":"name length must be <= 10"}

# 查询商品
curl http://localhost:8080/product/query

# 下架商品
curl -X POST http://localhost:8080/product/deactivate \
  -H 'Content-Type: application/json' \
  -d '{"productId":"xxx","operator":"admin"}'

# 创建订单
curl -X POST http://localhost:8080/order/create \
  -H 'Content-Type: application/json' \
  -d '{"uid":1,"skuId":"sku-001","skuQuantity":2}'

# 支付订单
curl -X POST http://localhost:8080/order/pay \
  -H 'Content-Type: application/json' \
  -d '{"orderId":"<orderId>"}'
```

## 架构说明

### 命令处理流程

```
ProductAppService.createProduct(command)
  → CommandBus.dispatch(command)
  → CommandInvocation.invoke()
      ├─ ValidateCommandInterceptor.beforeHandle()   ← 全局验证拦截器（先执行）
      │    └─ CreateProductCommandValidator.validate()  ← 名称不超过10字符
      ├─ CreateProductInterceptor.beforeHandle()      ← 业务拦截器 @Order(1)
      ├─ Order2CreateProductInterceptor.beforeHandle() ← 业务拦截器 @Order(2)
      ├─ CreateProductCommandHandler.doHandle()
      │    ├─ ProductDomainService.nextId()
      │    ├─ Product.create(productId, name, description)
      │    ├─ ProductRepository.save(product)
      │    └─ EventBus.publish(ProductCreatedEvent)
      │         └─ ProductCreatedEventHandler.doHandle()
      ├─ CreateProductInterceptor.afterHandle()
      └─ Order2CreateProductInterceptor.afterHandle()
```

### 领域模型

- **Product**（聚合根）：支持创建、更新、激活、下架、删除
- **Order**（聚合根）：状态机 CREATED → CONFIRMED → PAID → SHIPPED → DELIVERED / CANCELLED
- **Money**（值对象）：不可变金额，支持加减乘和比较
- **ProductId / OrderId**（值对象）：UUID 字符串标识

### 与 Java 版本的对应关系

| Java | Node.js |
|------|---------|
| `@Component` / `@Service` | 在 `bootstrap/container.js` 中手动注入 |
| `CommandBus.dispatch()` | 同名异步方法 |
| `@Order(1)` 拦截器排序 | 按注册顺序（container.js 中先注册先执行） |
| `command.getClass()` 作为 Map 键 | `command.constructor`（函数引用）作为 Map 键 |
| `IllegalArgumentException` | 自定义 `IllegalArgumentError`（name = 'IllegalArgumentError'） |
| `@Transactional` | 内存存储无需事务（生产环境需自行实现） |
| `BeanUtils.copyProperties()` | `Object.assign()` |
| `UUID.randomUUID()` | `crypto.randomUUID()`（Node.js 内置） |
| JUnit 4 + `@SpringBootTest` | `node:test` + `node:assert`（Node.js 内置） |

## 扩展说明

- **数据库**：当前使用内存 Map 存储（对应 Java 版本的 stub 实现）。生产环境可将 `ProductRepositoryImpl` 替换为 MySQL/PostgreSQL 实现。
- **事务**：内存存储无需事务。接入真实数据库后，可在 `CommandInvocation.invoke()` 中包裹数据库事务。
- **HTTP 框架**：`server.js` 使用 Node.js 内置 `http` 模块。如需 Express，安装后将 `server.js` 替换为 Express 版本即可（控制器逻辑不变）。
