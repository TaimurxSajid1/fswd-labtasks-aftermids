import { Order } from './order.entity';
export declare class OrderItem {
    id: number;
    order: Order;
    productId: string;
    productName: string;
    quantity: number;
    unitPrice: number;
}
