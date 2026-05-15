// DI container - replaces Spring's application context
// NOTE: Does NOT include HTTP adapters (controllers/express) — those live in server.js
const CommandBus = require('../../framework/core/commandhandling/CommandBus');
const EventBus = require('../../framework/core/eventhandling/EventBus');

// Infrastructure
const ProductConverter = require('../infrastructure/repository/product/ProductConverter');
const ProductRepositoryImpl = require('../infrastructure/repository/product/ProductRepositoryImpl');
const OrderRepositoryImpl = require('../infrastructure/repository/order/OrderRepositoryImpl');
const ProductServiceImpl = require('../infrastructure/acl/ProductServiceImpl');
const StockServiceImpl = require('../infrastructure/acl/StockServiceImpl');
const MarketingServiceImpl = require('../infrastructure/acl/MarketingServiceImpl');

// Domain services
const ProductDomainService = require('../domain/service/ProductDomainService');
const OrderDomainService = require('../domain/service/OrderDomainService');

// Assemblers
const ProductAssembler = require('../application/assembler/ProductAssembler');

// Validators
const CreateProductCommandValidator = require('../application/commandhandling/validator/CreateProductCommandValidator');

// Interceptors
const CreateProductInterceptor = require('../application/commandhandling/interceptor/product/CreateProductInterceptor');
const Order2CreateProductInterceptor = require('../application/commandhandling/interceptor/product/Order2CreateProductInterceptor');

// Command handlers - product
const CreateProductCommandHandler = require('../application/commandhandling/handler/product/CreateProductCommandHandler');
const UpdateProductCommandHandler = require('../application/commandhandling/handler/product/UpdateProductCommandHandler');
const ActivateProductCommandHandler = require('../application/commandhandling/handler/product/ActivateProductCommandHandler');
const DeactivateProductCommandHandler = require('../application/commandhandling/handler/product/DeactivateProductCommandHandler');
const RemoveProductCommandHandler = require('../application/commandhandling/handler/product/RemoveProductCommandHandler');
const GetProductCommandHandler = require('../application/commandhandling/handler/product/GetProductCommandHandler');
const QueryProductCommandHandler = require('../application/commandhandling/handler/product/QueryProductCommandHandler');

// Command handlers - order
const CreateOrderCommandHandler = require('../application/commandhandling/handler/order/CreateOrderCommandHandler');
const OrderPayCommandHandler = require('../application/commandhandling/handler/order/OrderPayCommandHandler');

// Event handlers
const ProductCreatedEventHandler = require('../application/eventhandling/ProductCreatedEventHandler');
const ProductUpdatedEventHandler = require('../application/eventhandling/ProductUpdatedEventHandler');

// App services
const ProductAppService = require('../application/service/ProductAppService');
const OrderAppService = require('../application/service/OrderAppService');

// Adapter (no HTTP dependency)
const ProductClientServiceImpl = require('../adapter/ProductClientServiceImpl');

function buildContainer() {
  // Step 1 - Framework buses
  const commandBus = new CommandBus();
  const eventBus = new EventBus();

  // Step 2 - Infrastructure
  const productConverter = new ProductConverter();
  const productRepository = new ProductRepositoryImpl(productConverter);
  const orderRepository = new OrderRepositoryImpl();
  const productServiceAcl = new ProductServiceImpl();
  const stockService = new StockServiceImpl();
  const marketingService = new MarketingServiceImpl();

  // Step 3 - Domain services
  const productDomainService = new ProductDomainService();
  const orderDomainService = new OrderDomainService();

  // Step 4 - Assemblers
  const productAssembler = new ProductAssembler();

  // Step 5 - Validators (registered before init)
  const createProductCommandValidator = new CreateProductCommandValidator();
  commandBus.registerValidator(createProductCommandValidator);

  // Step 6 - Command handlers
  const createProductHandler = new CreateProductCommandHandler({ productRepository, productDomainService, eventBus });
  const updateProductHandler = new UpdateProductCommandHandler({ productRepository, eventBus });
  const activateProductHandler = new ActivateProductCommandHandler({ productRepository, eventBus });
  const deactivateProductHandler = new DeactivateProductCommandHandler({ productRepository, eventBus });
  const removeProductHandler = new RemoveProductCommandHandler({ productRepository, eventBus });
  const getProductHandler = new GetProductCommandHandler({ productRepository, productAssembler });
  const queryProductHandler = new QueryProductCommandHandler({ productRepository, productAssembler });
  const createOrderHandler = new CreateOrderCommandHandler({
    orderRepository, orderDomainService, eventBus,
    productService: productServiceAcl, stockService, marketingService,
  });
  const orderPayHandler = new OrderPayCommandHandler({ orderRepository });

  commandBus.registerCommandHandler(createProductHandler);
  commandBus.registerCommandHandler(updateProductHandler);
  commandBus.registerCommandHandler(activateProductHandler);
  commandBus.registerCommandHandler(deactivateProductHandler);
  commandBus.registerCommandHandler(removeProductHandler);
  commandBus.registerCommandHandler(getProductHandler);
  commandBus.registerCommandHandler(queryProductHandler);

  // Step 7 - Interceptors
  // ValidateCommandInterceptor is registered inside commandBus.init() as the first global interceptor
  const createProductInterceptor1 = new CreateProductInterceptor();
  const createProductInterceptor2 = new Order2CreateProductInterceptor();
  commandBus.registerCommandInterceptor(createProductInterceptor1);
  commandBus.registerCommandInterceptor(createProductInterceptor2);

  // Step 8 - Init buses (ValidateCommandInterceptor registered here as first global)
  commandBus.init();

  // Step 9 - Event handlers
  const productCreatedEventHandler = new ProductCreatedEventHandler();
  const productUpdatedEventHandler = new ProductUpdatedEventHandler();
  eventBus.registerHandler(productCreatedEventHandler);
  eventBus.registerHandler(productUpdatedEventHandler);

  // Step 10 - App services
  const productAppService = new ProductAppService({ commandBus });
  const orderAppService = new OrderAppService({
    createOrderCommandHandler: createOrderHandler,
    orderPayCommandHandler: orderPayHandler,
  });

  // Step 11 - Client adapter
  const productClientService = new ProductClientServiceImpl({ productAppService });

  return {
    commandBus, eventBus,
    productAppService, orderAppService,
    productClientService,
  };
}

module.exports = { buildContainer };
