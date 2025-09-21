# School Payment API

A NestJS-based API for handling school fee payments, integrating with payment gateways, and managing transactions.

## Features

- User authentication with JWT
- Payment gateway integration
- Webhook handling for payment status updates
- Transaction management and reporting
- MongoDB integration for data storage

## Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account
- Payment gateway account (for production use)

## Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Configure environment variables:
   - Create a `.env` file in the root directory
   - Add the following variables:

```
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
API_KEY=your_api_key
SCHOOL_ID=your_school_id
```

## Running the Application

### Development

```bash
npm run start:dev
```

### Production

```bash
npm run build
npm run start:prod
```

## API Endpoints

### Authentication

- `POST /auth/login` - User login

### Orders

- `POST /orders/create-payment` - Create a new payment
- `GET /orders/:orderId` - Get order details by ID
- `GET /orders/student/:studentId` - Get orders by student ID
- `GET /orders` - Get transactions with filtering options

### Webhooks

- `POST /webhooks/payment-callback` - Handle payment gateway callbacks

## Project Structure

```
src/
├── filters/                # Global exception filters
├── modules/
│   ├── auth/               # Authentication module
│   │   ├── dto/            # Data transfer objects
│   │   ├── guards/         # JWT guards
│   │   ├── schemas/        # User schema
│   │   ├── strategies/     # JWT strategy
│   │   ├── auth.controller.ts
│   │   ├── auth.module.ts
│   │   └── auth.service.ts
│   ├── order/              # Order module
│   │   ├── dto/            # Data transfer objects
│   │   ├── schemas/        # Order and OrderStatus schemas
│   │   ├── order.controller.ts
│   │   ├── order.module.ts
│   │   └── order.service.ts
│   └── webhook/            # Webhook module
│       ├── schemas/        # WebhookLog schema
│       ├── webhook.controller.ts
│       ├── webhook.module.ts
│       └── webhook.service.ts
├── app.module.ts           # Main application module
└── main.ts                 # Application entry point
```

## Security Considerations

- JWT authentication for protected routes
- Webhook signature verification
- Input validation using class-validator
- Global exception handling

## License

MIT