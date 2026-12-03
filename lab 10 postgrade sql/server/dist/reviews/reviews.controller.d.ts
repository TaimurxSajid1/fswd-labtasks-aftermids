import { CreateReviewDto } from './dto/create-review.dto';
import { ReviewsService } from './reviews.service';
export declare class ReviewsController {
    private readonly reviewsService;
    constructor(reviewsService: ReviewsService);
    findAll(): Promise<import("./review.entity").Review[]>;
    create(createReviewDto: CreateReviewDto): Promise<import("./review.entity").Review>;
}
