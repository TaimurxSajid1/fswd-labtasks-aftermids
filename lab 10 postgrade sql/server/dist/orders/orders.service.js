"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
const product_entity_1 = require("../products/product.entity");
const order_item_entity_1 = require("./order-item.entity");
const order_entity_1 = require("./order.entity");
const FREE_SHIPPING_THRESHOLD = 150;
const SHIPPING_FEE = 18;
const DISCOUNT_RATE = 0.15;
let OrdersService = class OrdersService {
    dataSource;
    constructor(dataSource) {
        this.dataSource = dataSource;
    }
    create(dto) {
        return this.dataSource.transaction(async (manager) => {
            const quantities = new Map();
            for (const item of dto.items) {
                quantities.set(item.productId, (quantities.get(item.productId) ?? 0) + item.quantity);
            }
            const productsRepository = manager.getRepository(product_entity_1.Product);
            const orderRepository = manager.getRepository(order_entity_1.Order);
            const itemRepository = manager.getRepository(order_item_entity_1.OrderItem);
            const products = await productsRepository.findByIds([...quantities.keys()]);
            if (products.length !== quantities.size) {
                throw new common_1.NotFoundException('One or more products could not be found');
            }
            const orderItems = [];
            let subtotal = 0;
            for (const product of products) {
                const quantity = quantities.get(product.id) ?? 0;
                if (quantity > product.stock) {
                    throw new common_1.BadRequestException(`Only ${product.stock} ${product.name} available`);
                }
                product.stock -= quantity;
                subtotal += product.price * quantity;
                orderItems.push(itemRepository.create({
                    productId: product.id,
                    productName: product.name,
                    quantity,
                    unitPrice: product.price,
                }));
            }
            const discount = dto.couponCode?.trim().toUpperCase() === 'ZINC15'
                ? Number((subtotal * DISCOUNT_RATE).toFixed(2))
                : 0;
            const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
            const order = orderRepository.create({
                firstName: dto.firstName.trim(),
                lastName: dto.lastName.trim(),
                email: dto.email.trim().toLowerCase(),
                address: dto.address.trim(),
                city: dto.city.trim(),
                postalCode: dto.postalCode.trim(),
                country: dto.country.trim(),
                paymentMethod: dto.paymentMethod,
                status: 'pending',
                subtotal: Number(subtotal.toFixed(2)),
                discount,
                shipping,
                total: Number((subtotal - discount + shipping).toFixed(2)),
            });
            await productsRepository.save(products);
            const savedOrder = await orderRepository.save(order);
            await itemRepository.save(orderItems.map((item) => ({ ...item, order: savedOrder })));
            return orderRepository.findOneOrFail({
                where: { id: savedOrder.id },
                relations: { items: true },
            });
        });
    }
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeorm_1.DataSource])
], OrdersService);
//# sourceMappingURL=orders.service.js.map