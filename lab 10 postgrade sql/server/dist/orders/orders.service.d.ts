import { DataSource } from 'typeorm';
import { CreateOrderDto } from './dto/create-order.dto';
import { Order } from './order.entity';
export declare class OrdersService {
    private readonly dataSource;
    constructor(dataSource: DataSource);
    create(dto: CreateOrderDto): Promise<Order>;
}
