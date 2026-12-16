const express = require("express");
const router = express.Router();

const {
    authenticate
} = require("../middleware/auth");

const {
    createPaymentOrderSchema,
    verifyPaymentSchema
} = require("../validators/payment.validator");

const {
    validate
} = require("../middleware/transfer.validation");

const {
    createPaymentOrderController,
    verifyPaymentController
} = require("../controllers/payment.controllers");

const {
    razorpayWebhookController
} = require("../controllers/payment.webhook.controllers");


router.post(
    "/create-order",
    authenticate,
    validate(createPaymentOrderSchema),
    createPaymentOrderController
);


router.post(
    "/verify",
    authenticate,
    validate(verifyPaymentSchema),
    verifyPaymentController
);

router.post(
    "/webhook",
    razorpayWebhookController
);

module.exports = router;