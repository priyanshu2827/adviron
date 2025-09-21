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
exports.WebhookService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const webhook_log_schema_1 = require("./schemas/webhook-log.schema");
const order_service_1 = require("../order/order.service");
const config_1 = require("@nestjs/config");
const crypto = require("crypto");
let WebhookService = class WebhookService {
    constructor(webhookLogModel, orderService, configService) {
        this.webhookLogModel = webhookLogModel;
        this.orderService = orderService;
        this.configService = configService;
    }
    async processWebhook(payload, signature) {
        try {
            const webhookLog = new this.webhookLogModel({
                payload,
                signature,
                processed_at: new Date(),
            });
            await webhookLog.save();
            if (!this.verifySignature(payload, signature)) {
                throw new common_1.HttpException('Invalid signature', common_1.HttpStatus.UNAUTHORIZED);
            }
            const { order_id, status } = payload;
            if (!order_id || !status) {
                throw new common_1.HttpException('Invalid webhook payload', common_1.HttpStatus.BAD_REQUEST);
            }
            await this.orderService.updateOrderStatus(order_id, status);
            return { success: true, message: 'Webhook processed successfully' };
        }
        catch (error) {
            console.error('Webhook processing error:', error);
            return {
                success: false,
                message: error.message || 'Failed to process webhook'
            };
        }
    }
    verifySignature(payload, signature) {
        const apiKey = this.configService.get('API_KEY');
        const calculatedSignature = crypto
            .createHmac('sha256', apiKey)
            .update(JSON.stringify(payload))
            .digest('hex');
        return calculatedSignature === signature;
    }
};
exports.WebhookService = WebhookService;
exports.WebhookService = WebhookService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(webhook_log_schema_1.WebhookLog.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        order_service_1.OrderService,
        config_1.ConfigService])
], WebhookService);
//# sourceMappingURL=webhook.service.js.map