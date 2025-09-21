import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { WebhookLog, WebhookLogDocument } from './schemas/webhook-log.schema';
import { OrderService } from '../order/order.service';
import { ConfigService } from '@nestjs/config';
import * as crypto from 'crypto';

@Injectable()
export class WebhookService {
  constructor(
    @InjectModel(WebhookLog.name) private webhookLogModel: Model<WebhookLogDocument>,
    private orderService: OrderService,
    private configService: ConfigService,
  ) {}

  async processWebhook(payload: any, signature: string) {
    try {
      // Log the webhook
      const webhookLog = new this.webhookLogModel({
        payload,
        signature,
        processed_at: new Date(),
      });
      await webhookLog.save();

      // Verify webhook signature
      if (!this.verifySignature(payload, signature)) {
        throw new HttpException('Invalid signature', HttpStatus.UNAUTHORIZED);
      }

      // Process the payment status update
      const { order_id, status } = payload;
      
      if (!order_id || !status) {
        throw new HttpException('Invalid webhook payload', HttpStatus.BAD_REQUEST);
      }

      // Update order status
      await this.orderService.updateOrderStatus(order_id, status);

      return { success: true, message: 'Webhook processed successfully' };
    } catch (error) {
      // Log the error but return success to the payment gateway
      console.error('Webhook processing error:', error);
      
      return { 
        success: false, 
        message: error.message || 'Failed to process webhook' 
      };
    }
  }

  private verifySignature(payload: any, signature: string): boolean {
    // In a real implementation, we would verify the signature using the payment gateway's method
    // For this demo, we'll just do a simple check
    const apiKey = this.configService.get<string>('API_KEY');
    
    const calculatedSignature = crypto
      .createHmac('sha256', apiKey)
      .update(JSON.stringify(payload))
      .digest('hex');
    
    return calculatedSignature === signature;
  }
}