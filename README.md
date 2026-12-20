# Finova – FinTech Wallet & Payment Backend

Finova is a fintech backend application built using **Node.js, Express.js, and PostgreSQL**. It provides secure wallet management, money transfers, transaction tracking, and online payments through Razorpay Test Mode.

The project focuses on important financial-system concepts such as database transactions, row-level locking, idempotency, payment verification, and webhook handling to maintain secure and reliable financial operations.


## Key Features

- **User Authentication:** Secure user registration and login using JWT.
- **Wallet Management:** Create and manage user wallets with balance tracking.
- **Money Transfers:** Secure account-to-account transfers with atomic database transactions.
- **Transaction History:** Track deposits, transfers, and other financial activities.
- **Double-Entry Ledger:** Maintain financial records for auditing and consistency.
- **Idempotency:** Prevent duplicate financial operations during retries.
- **Concurrency Control:** Use PostgreSQL row-level locking to protect account balances.
- **Payment Integration:** Create and verify Razorpay payments in Test Mode.
- **Webhook Handling:** Process payment events securely with signature verification and duplicate-event protection.
- **Security:** Input validation, rate limiting, Helmet, and CORS configuration.



## Technology Stack

 Technology                         Purpose 

 Node.js                          JavaScript runtime 

 Express.js                       Backend framework 

 PostgreSQL                       Relational database 

 pg                               PostgreSQL database connectivity 

 JWT                              Authentication 

 Zod                              Request data validation 
 
 Razorpay                         Payment gateway integration 

 Helmet                           HTTP security headers 

 CORS                             Cross-origin resource sharing 

 Express Rate Limit               API rate limiting 

 dotenv                           Environment variable management 

 ngrok                            Local webhook testing 


 ## Project Structure

Finova/
│
├── Backend/
│   ├── src/
│   │   ├── config/          # Database and payment gateway configuration
│   │   ├── controllers/     # Handle incoming API requests
│   │   ├── errors/          # Custom application errors
│   │   ├── middleware/      # Authentication, validation and security
│   │   ├── repository/      # Database queries
│   │   ├── routes/          # API route definitions
│   │   ├── services/        # Business logic
│   │   └── utils/           # Helper functions
│   │
│   ├── server.js            # Starts the backend server
│   └── package.json         # Backend dependencies
│
└── README.md



## Installation and Setup

### 1. Clone the repository


git clone https://github.com/Gourab-Ghosh123/FINOVA
cd Finova/Backend


### 2. Install dependencies


npm install


### 3. Configure environment variables

Create a `.env` file inside the `Backend` directory.

Add the required configuration variables:


PORT=5000
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_jwt_secret

RAZORPAY_KEY_ID=your_razorpay_test_key_id
RAZORPAY_KEY_SECRET=your_razorpay_test_key_secret
RAZORPAY_WEBHOOK_SECRET=your_razorpay_webhook_secret

Replace the placeholder values with your own local configuration. 

### 4. Start the backend server


node server.js

The backend server will run at:

http://localhost:5000


## Payment API Endpoints

Base URL:

http://localhost:5000/api/payment


 Method          Endpoint                        Description 

 POST           `/create-order`           Creates a new Razorpay payment order 
 POST           `/verify`                 Verifies payment signature and processes successful payment 
 POST           `/webhook`                Handles Razorpay payment events securely 

### Payment Flow

1. The authenticated user requests a payment order.
2. The backend validates the request and creates an order with Razorpay.
3. The user completes payment through Razorpay Checkout.
4. The frontend sends payment details to the verification endpoint.
5. The backend verifies the payment signature.
6. Razorpay webhooks provide payment event notifications.
7. Successful payments are processed atomically, updating the wallet balance and financial records.

**Note:** The webhook endpoint uses Razorpay signature verification instead of JWT authentication.


## Security and Reliability

Finova implements several mechanisms to improve the security and reliability of financial operations:

- **JWT Authentication:** Protects authenticated API routes.
- **Input Validation:** Validates incoming request data using Zod.
- **SQL Injection Prevention:** Uses parameterized SQL queries.
- **Atomic Transactions:** Ensures related financial database operations succeed or roll back together.
- **Row-Level Locking:** Prevents concurrent operations from incorrectly modifying account balances.
- **Idempotency:** Prevents duplicate transfers and payment processing.
- **Webhook Signature Verification:** Validates that incoming Razorpay webhook requests are authentic.
- **Webhook Event Tracking:** Stores and tracks processed webhook events to prevent duplicate processing.
- **Error Handling:** Uses centralized error handling for consistent API responses.