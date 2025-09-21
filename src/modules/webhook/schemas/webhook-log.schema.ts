import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type WebhookLogDocument = WebhookLog & Document;

@Schema()
export class WebhookLog {
  @Prop({ required: true })
  order_id: string;
  
  @Prop({ required: true })
  transaction_id: string;
  
  @Prop({ required: true })
  status: string;
  
  @Prop()
  payload: string;
  
  @Prop({ default: Date.now })
  timestamp: Date;
}

export const WebhookLogSchema = SchemaFactory.createForClass(WebhookLog);