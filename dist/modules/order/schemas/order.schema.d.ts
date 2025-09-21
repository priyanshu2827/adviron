import { Document } from 'mongoose';
export type OrderDocument = Order & Document;
export declare class StudentInfo {
    name: string;
    id: string;
    email: string;
}
export declare class Order {
    order_id: string;
    school_id: string;
    trustee_id: string;
    student_info: StudentInfo;
    order_amount: number;
    gateway_name: string;
    status: string;
    created_at: Date;
}
export declare const OrderSchema: import("mongoose").Schema<Order, import("mongoose").Model<Order, any, any, any, Document<unknown, any, Order> & Order & {
    _id: import("mongoose").Types.ObjectId;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Order, Document<unknown, {}, import("mongoose").FlatRecord<Order>> & import("mongoose").FlatRecord<Order> & {
    _id: import("mongoose").Types.ObjectId;
}>;
