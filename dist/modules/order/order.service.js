"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const order_schema_1 = require("./schemas/order.schema");
const order_status_schema_1 = require("./schemas/order-status.schema");
const config_1 = require("@nestjs/config");
const crypto = require("crypto");
let OrderService = class OrderService {
    constructor(orderModel, orderStatusModel, configService) {
        this.orderModel = orderModel;
        this.orderStatusModel = orderStatusModel;
        this.configService = configService;
    }
    async createPayment(createPaymentDto) {
        try {
            const schoolId = this.configService.get('SCHOOL_ID') || 'school123';
            if (createPaymentDto.school_id !== schoolId) {
                throw new common_1.HttpException('Invalid school ID', common_1.HttpStatus.BAD_REQUEST);
            }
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
            const orderStatus = new this.orderStatusModel({
                order_id: orderId,
                status: 'PENDING',
                updated_at: new Date(),
            });
            await orderStatus.save();
            const paymentGatewayResponse = this.simulatePaymentGateway(order);
            return {
                success: true,
                order_id: orderId,
                payment_url: paymentGatewayResponse.payment_url,
                message: 'Payment initiated successfully',
            };
        }
        catch (error) {
            throw new common_1.HttpException(error.message || 'Failed to create payment', error.status || common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    simulatePaymentGateway(order) {
        return {
            payment_url: `https://payment-gateway.example.com/pay/${order.order_id}?amount=${order.order_amount}`,
        };
    }
    async getOrderById(orderId) {
        const order = await this.orderModel.findOne({ order_id: orderId }).exec();
        if (!order) {
            throw new common_1.HttpException('Order not found', common_1.HttpStatus.NOT_FOUND);
        }
        return order;
    }
    async updateOrderStatus(orderId, status) {
        const order = await this.orderModel.findOne({ order_id: orderId }).exec();
        if (!order) {
            throw new common_1.HttpException('Order not found', common_1.HttpStatus.NOT_FOUND);
        }
        order.status = status;
        await order.save();
        const orderStatus = new this.orderStatusModel({
            order_id: orderId,
            status: status,
            updated_at: new Date(),
        });
        await orderStatus.save();
        return { success: true, message: 'Order status updated successfully' };
    }
    async getOrdersByStudentId(studentId) {
        return this.orderModel.find({ 'student_info.id': studentId }).exec();
    }
    async getTransactions(query) {
        const filter = {};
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
};
exports.OrderService = OrderService;
exports.OrderService = OrderService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(order_schema_1.Order.name)),
    __param(1, (0, mongoose_1.InjectModel)(order_status_schema_1.OrderStatus.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        config_1.ConfigService])
], OrderService);
//# sourceMappingURL=order.service.js.map