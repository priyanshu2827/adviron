import { Controller, Post, Body, Headers } from '@nestjs/common';
import { WebhookService } from './webhook.service';

@Controller('webhooks')
export class WebhookController {
  constructor(private readonly webhookService: WebhookService) {}

  @Post('payment-callback')
  async handlePaymentCallback(
    @Body() payload: any,
    @Headers('x-signature') signature: string,
  ) {
    return this.webhookService.processWebhook(payload, signature);
  }
}