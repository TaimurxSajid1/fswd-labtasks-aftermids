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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const product_entity_1 = require("./product.entity");
const starterProducts = [
    {
        id: 'prod-1',
        name: 'Monolith Architectural Zinc Planter',
        category: 'planters',
        categoryLabel: 'Planters',
        price: 185,
        originalPrice: 215,
        rating: 4.9,
        reviewsCount: 38,
        description: 'A solid zinc planter with a hand-finished patina and built-in root aeration.',
        specs: ['Cast zinc alloy', '28 × 22 × 22 cm', 'Weight: 4.2 kg', 'Dual-chamber drainage'],
        stock: 12,
        svgColor: '#1b382b',
    },
    {
        id: 'prod-2',
        name: 'Verdant Luminaire Desk Lamp No. 04',
        category: 'lighting',
        categoryLabel: 'Lighting',
        price: 240,
        originalPrice: 280,
        rating: 5,
        reviewsCount: 29,
        description: 'A matte zinc-green desk lamp with warm, diffused light and brass accents.',
        specs: ['Dark zinc-green finish', 'Warm 2700K LED', 'Brass touch dimmer', '2 m woven cord'],
        stock: 8,
        svgColor: '#224736',
    },
    {
        id: 'prod-3',
        name: 'Cold-Pressed Conifer Botanical Essence (50ml)',
        category: 'botanicals',
        categoryLabel: 'Botanicals',
        price: 88,
        originalPrice: null,
        rating: 4.8,
        reviewsCount: 46,
        description: 'A botanical blend of fir, hinoki cypress, and juniper in organic squalane.',
        specs: ['Fir, hinoki, and juniper', '50 ml', 'Zinc dropper cap', 'Responsibly harvested'],
        stock: 24,
        svgColor: '#152a20',
    },
    {
        id: 'prod-4',
        name: 'Prism Faceted Terrarium Vessel',
        category: 'vessels',
        categoryLabel: 'Vessels',
        price: 160,
        originalPrice: null,
        rating: 4.9,
        reviewsCount: 35,
        description: 'A glass and zinc terrarium with preserved mountain moss, ready to display.',
        specs: ['Hand-finished zinc seams', 'Low-iron glass', 'Preserved moss included', 'No watering required'],
        stock: 14,
        svgColor: '#274e3c',
    },
    {
        id: 'prod-5',
        name: 'Cast Zinc Botanical Mist Nebulizer',
        category: 'botanicals',
        categoryLabel: 'Botanicals',
        price: 125,
        originalPrice: 145,
        rating: 4.7,
        reviewsCount: 19,
        description: 'A weighted plant mister that creates a fine, gentle mist for delicate leaves.',
        specs: ['Brass and zinc chamber', 'Fine-mist spray', '350 ml reservoir', 'Sculpted thumb lever'],
        stock: 16,
        svgColor: '#1a3427',
    },
    {
        id: 'prod-6',
        name: 'Architectural Zinc Horizon Incense Monolith',
        category: 'vessels',
        categoryLabel: 'Vessels',
        price: 74,
        originalPrice: null,
        rating: 4.9,
        reviewsCount: 52,
        description: 'A simple zinc incense holder with a removable magnetic ash tray.',
        specs: ['Die-cast zinc body', '32 × 4.5 × 1.8 cm', 'Magnetic ash tray', '15 incense sticks included'],
        stock: 20,
        svgColor: '#183226',
    },
];
let ProductsService = class ProductsService {
    productsRepository;
    constructor(productsRepository) {
        this.productsRepository = productsRepository;
    }
    async onModuleInit() {
        if ((await this.productsRepository.count()) === 0) {
            await this.productsRepository.save(starterProducts);
        }
    }
    findAll() {
        return this.productsRepository.find({ order: { id: 'ASC' } });
    }
    findOne(id) {
        return this.productsRepository.findOneBy({ id });
    }
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(product_entity_1.Product)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], ProductsService);
//# sourceMappingURL=products.service.js.map