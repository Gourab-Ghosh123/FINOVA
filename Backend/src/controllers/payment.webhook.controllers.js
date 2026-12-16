const {
    verifyRazorpayWebhookSignature
} = require("../utils/razorpayWebhookSignature");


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

        // We'll process verified events in our next step.

        return res.status(200).json({
            success: true,
            message: "Webhook signature verified"
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    razorpayWebhookController
};