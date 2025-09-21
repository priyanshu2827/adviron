import { Model } from 'mongoose';
import { Order, OrderDocument } from './schemas/order.schema';
import { OrderStatusDocument } from './schemas/order-status.schema';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { TransactionQueryDto } from './dto/transaction.dto';
import { ConfigService } from '@nestjs/config';
export declare class OrderService {
    private orderModel;
    private orderStatusModel;
    private configService;
    constructor(orderModel: Model<OrderDocument>, orderStatusModel: Model<OrderStatusDocument>, configService: ConfigService);
    createPayment(createPaymentDto: CreatePaymentDto): Promise<{
        success: boolean;
        order_id: `${string}-${string}-${string}-${string}-${string}`;
        payment_url: string;
        message: string;
    }>;
    private simulatePaymentGateway;
    getOrderById(orderId: string): Promise<import("mongoose").Document<unknown, {}, OrderDocument> & Order & import("mongoose").Document<any, any, any> & {
        _id: import("mongoose").Types.ObjectId;
    }>;
    updateOrderStatus(orderId: string, status: string): Promise<{
        success: boolean;
        message: string;
    }>;
    getOrdersByStudentId(studentId: string): Promise<(import("mongoose").Document<unknown, {}, OrderDocument> & Order & import("mongoose").Document<any, any, any> & {
        _id: import("mongoose").Types.ObjectId;
    })[]>;
    getTransactions(query: TransactionQueryDto): Promise<(import("mongoose").Document<unknown, {}, OrderDocument> & Order & import("mongoose").Document<any, any, any> & {
        _id: import("mongoose").Types.ObjectId;
    })[]>;
}
