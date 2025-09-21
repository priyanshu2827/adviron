import { Controller, Post, Body, Get, Param, UseGuards, Query } from '@nestjs/common';
import { OrderService } from './order.service';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { TransactionQueryDto } from './dto/transaction.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('orders')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Post('create-payment')
  async createPayment(@Body() createPaymentDto: CreatePaymentDto) {
    return this.orderService.createPayment(createPaymentDto);
  }

  @UseGuards(JwtAuthGuard)
  @Get(':orderId')
  async getOrderById(@Param('orderId') orderId: string) {
    return this.orderService.getOrderById(orderId);
  }

  @UseGuards(JwtAuthGuard)
  @Get('student/:studentId')
  async getOrdersByStudentId(@Param('studentId') studentId: string) {
    return this.orderService.getOrdersByStudentId(studentId);
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  async getTransactions(@Query() query: TransactionQueryDto) {
    return this.orderService.getTransactions(query);
  }
}