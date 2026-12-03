import { OnModuleInit } from '@nestjs/common';
import { Repository } from 'typeorm';
import { CreateReviewDto } from './dto/create-review.dto';
import { Review } from './review.entity';
export declare class ReviewsService implements OnModuleInit {
    private readonly reviewsRepository;
    constructor(reviewsRepository: Repository<Review>);
    onModuleInit(): Promise<void>;
    findAll(): Promise<Review[]>;
    create(dto: CreateReviewDto): Promise<Review>;
}
