import { WebhookService } from './webhook.service';
export declare class WebhookController {
    private readonly webhookService;
    constructor(webhookService: WebhookService);
    handlePaymentCallback(payload: any, signature: string): Promise<{
        success: boolean;
        message: any;
    }>;
}
