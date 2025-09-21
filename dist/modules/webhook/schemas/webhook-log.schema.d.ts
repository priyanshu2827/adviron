import { Document } from 'mongoose';
export type WebhookLogDocument = WebhookLog & Document;
export declare class WebhookLog {
    order_id: string;
    transaction_id: string;
    status: string;
    payload: string;
    timestamp: Date;
}
export declare const WebhookLogSchema: import("mongoose").Schema<WebhookLog, import("mongoose").Model<WebhookLog, any, any, any, Document<unknown, any, WebhookLog> & WebhookLog & {
    _id: import("mongoose").Types.ObjectId;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, WebhookLog, Document<unknown, {}, import("mongoose").FlatRecord<WebhookLog>> & import("mongoose").FlatRecord<WebhookLog> & {
    _id: import("mongoose").Types.ObjectId;
}>;
