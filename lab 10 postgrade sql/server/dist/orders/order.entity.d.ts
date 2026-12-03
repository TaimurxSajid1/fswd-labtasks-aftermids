import { OrderItem } from './order-item.entity';
export declare class Order {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    address: string;
    city: string;
    postalCode: string;
    country: string;
    paymentMethod: string;
    status: string;
    subtotal: number;
    discount: number;
    shipping: number;
    total: number;
    createdAt: Date;
    items: OrderItem[];
}
