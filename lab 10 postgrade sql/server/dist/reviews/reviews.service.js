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
exports.ReviewsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const review_entity_1 = require("./review.entity");
const starterReviews = [
    {
        author: 'Elena Rostova',
        role: 'Designer, Zurich',
        rating: 5,
        date: 'March 14, 2026',
        verified: true,
        title: 'A beautiful planter with a lovely finish',
        comment: 'The planter looks wonderful beside the window in my study. The finish and weight feel considered and well made.',
        helpful: 24,
    },
    {
        author: 'Marcus Vance',
        role: 'Creative Director, London',
        rating: 5,
        date: 'February 28, 2026',
        verified: true,
        title: 'A desk lamp I will keep for years',
        comment: 'The warm light is comfortable for evening work, and the brass dimmer is easy to use. It looks even better in person.',
        helpful: 19,
    },
    {
        author: 'Sora Takahashi',
        role: 'Plant Collector, Kyoto',
        rating: 5,
        date: 'January 19, 2026',
        verified: true,
        title: 'A fresh, natural scent',
        comment: 'The botanical blend has a gentle forest scent. The bottle feels sturdy and the dropper makes it easy to use.',
        helpful: 15,
    },
];
let ReviewsService = class ReviewsService {
    reviewsRepository;
    constructor(reviewsRepository) {
        this.reviewsRepository = reviewsRepository;
    }
    async onModuleInit() {
        if ((await this.reviewsRepository.count()) === 0) {
            await this.reviewsRepository.save(starterReviews);
        }
    }
    findAll() {
        return this.reviewsRepository.find({ order: { id: 'DESC' } });
    }
    async create(dto) {
        const review = this.reviewsRepository.create({
            ...dto,
            role: 'Customer',
            date: new Date().toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
            }),
            verified: false,
            helpful: 0,
        });
        return this.reviewsRepository.save(review);
    }
};
exports.ReviewsService = ReviewsService;
exports.ReviewsService = ReviewsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(review_entity_1.Review)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], ReviewsService);
//# sourceMappingURL=reviews.service.js.map