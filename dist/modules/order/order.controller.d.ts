import { OrderService } from './order.service';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { TransactionQueryDto } from './dto/transaction.dto';
export declare class OrderController {
    private readonly orderService;
    constructor(orderService: OrderService);
    createPayment(createPaymentDto: CreatePaymentDto): Promise<{
        success: boolean;
        order_id: `${string}-${string}-${string}-${string}-${string}`;
        payment_url: string;
        message: string;
    }>;
    getOrderById(orderId: string): Promise<import("mongoose").Document<unknown, {}, import("./schemas/order.schema").OrderDocument> & import("./schemas/order.schema").Order & import("mongoose").Document<any, any, any> & {
        _id: import("mongoose").Types.ObjectId;
    }>;
    getOrdersByStudentId(studentId: string): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/order.schema").OrderDocument> & import("./schemas/order.schema").Order & import("mongoose").Document<any, any, any> & {
        _id: import("mongoose").Types.ObjectId;
    })[]>;
    getTransactions(query: TransactionQueryDto): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/order.schema").OrderDocument> & import("./schemas/order.schema").Order & import("mongoose").Document<any, any, any> & {
        _id: import("mongoose").Types.ObjectId;
    })[]>;
}
