import { Document } from 'mongoose';
import * as mongoose from 'mongoose';
export type OrderStatusDocument = OrderStatus & Document;
export declare class OrderStatus {
    order_id: string;
    order_amount: number;
    transaction_amount: number;
    payment_mode: string;
    payment_details: string;
    bank_reference: string;
    payment_message: string;
    status: string;
    error_message: string;
    payment_time: Date;
}
export declare const OrderStatusSchema: mongoose.Schema<OrderStatus, mongoose.Model<OrderStatus, any, any, any, Document<unknown, any, OrderStatus> & OrderStatus & {
    _id: mongoose.Types.ObjectId;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, OrderStatus, Document<unknown, {}, mongoose.FlatRecord<OrderStatus>> & mongoose.FlatRecord<OrderStatus> & {
    _id: mongoose.Types.ObjectId;
}>;
