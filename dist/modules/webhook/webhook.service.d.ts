import { Model } from 'mongoose';
import { WebhookLogDocument } from './schemas/webhook-log.schema';
import { OrderService } from '../order/order.service';
import { ConfigService } from '@nestjs/config';
export declare class WebhookService {
    private webhookLogModel;
    private orderService;
    private configService;
    constructor(webhookLogModel: Model<WebhookLogDocument>, orderService: OrderService, configService: ConfigService);
    processWebhook(payload: any, signature: string): Promise<{
        success: boolean;
        message: any;
    }>;
    private verifySignature;
}
