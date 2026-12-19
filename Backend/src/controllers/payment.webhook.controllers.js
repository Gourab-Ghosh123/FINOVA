const {
    verifyRazorpayWebhookSignature
} = require("../utils/razorpayWebhookSignature");

const {
    processRazorpayWebhook
} = require("../services/payment.webhook.service");


const razorpayWebhookController = async (req, res, next) => {

    try {

        // Step 1: Get the signature sent by Razorpay
        const signature = req.headers["x-razorpay-signature"];

        // Step 2: Get the original raw request body
        const rawBody = req.body;

        // Step 3: Verify the webhook signature
        const isValid = verifyRazorpayWebhookSignature(
            rawBody,
            signature
        );

        // Step 4: Reject requests with invalid signatures
        if (!isValid) {
            return res.status(400).json({
                success: false,
                message: "Invalid webhook signature"
            });
        }


        const eventId = req.headers["x-razorpay-event-id"];

        const event = JSON.parse(rawBody.toString("utf8"));

        const result = await processRazorpayWebhook(
            eventId,
            event
        );

        return res.status(200).json({
            success: true,
            ...result
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    razorpayWebhookController
};