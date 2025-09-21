import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Order, OrderDocument } from './schemas/order.schema';
import { OrderStatus, OrderStatusDocument } from './schemas/order-status.schema';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { TransactionQueryDto } from './dto/transaction.dto';
import { ConfigService } from '@nestjs/config';
import * as crypto from 'crypto';

@Injectable()
export class OrderService {
  constructor(
    @InjectModel(Order.name) private orderModel: Model<OrderDocument>,
    @InjectModel(OrderStatus.name) private orderStatusModel: Model<OrderStatusDocument>,
    private configService: ConfigService,
  ) {}

  async createPayment(createPaymentDto: CreatePaymentDto) {
    try {
      // Validate school ID
      const schoolId = this.configService.get<string>('SCHOOL_ID') || 'school123';
      if (createPaymentDto.school_id !== schoolId) {
        throw new HttpException('Invalid school ID', HttpStatus.BAD_REQUEST);
      }

      // Create a new order
      const orderId = crypto.randomUUID();
      const order = new this.orderModel({
        order_id: orderId,
        school_id: createPaymentDto.school_id,
        trustee_id: createPaymentDto.trustee_id,
        student_info: createPaymentDto.student_info,
        order_amount: createPaymentDto.order_amount,
        gateway_name: createPaymentDto.gateway_name,
        status: 'PENDING',
      });

      await order.save();

      // Create order status
      const orderStatus = new this.orderStatusModel({
        order_id: orderId,
        status: 'PENDING',
        updated_at: new Date(),
      });

      await orderStatus.save();

      // In a real implementation, we would integrate with the actual payment gateway
      // For this demo, we'll simulate a payment gateway response
      const paymentGatewayResponse = this.simulatePaymentGateway(order);

      return {
        success: true,
        order_id: orderId,
        payment_url: paymentGatewayResponse.payment_url,
        message: 'Payment initiated successfully',
      };
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to create payment',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  private simulatePaymentGateway(order: OrderDocument) {
    // In a real implementation, this would make an API call to the payment gateway
    // For this demo, we'll just return a simulated payment URL
    return {
      payment_url: `https://payment-gateway.example.com/pay/${order.order_id}?amount=${order.order_amount}`,
    };
  }

  async getOrderById(orderId: string) {
    const order = await this.orderModel.findOne({ order_id: orderId }).exec();
    if (!order) {
      throw new HttpException('Order not found', HttpStatus.NOT_FOUND);
    }
    return order;
  }

  async updateOrderStatus(orderId: string, status: string) {
    const order = await this.orderModel.findOne({ order_id: orderId }).exec();
    if (!order) {
      throw new HttpException('Order not found', HttpStatus.NOT_FOUND);
    }

    order.status = status;
    await order.save();

    // Update order status history
    const orderStatus = new this.orderStatusModel({
      order_id: orderId,
      status: status,
      updated_at: new Date(),
    });

    await orderStatus.save();

    return { success: true, message: 'Order status updated successfully' };
  }

  async getOrdersByStudentId(studentId: string) {
    return this.orderModel.find({ 'student_info.id': studentId }).exec();
  }

  async getTransactions(query: TransactionQueryDto) {
    const filter: any = {};
    
    if (query.student_id) {
      filter['student_info.id'] = query.student_id;
    }
    
    if (query.order_id) {
      filter.order_id = query.order_id;
    }
    
    if (query.status) {
      filter.status = query.status;
    }
    
    if (query.start_date || query.end_date) {
      filter.created_at = {};
      
      if (query.start_date) {
        filter.created_at.$gte = new Date(query.start_date);
      }
      
      if (query.end_date) {
        filter.created_at.$lte = new Date(query.end_date);
      }
    }
    
    return this.orderModel.find(filter).sort({ created_at: -1 }).exec();
  }
}