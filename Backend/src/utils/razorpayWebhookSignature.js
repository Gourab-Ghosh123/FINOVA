const crypto = require("crypto");

const verifyRazorpayWebhookSignature = (rawBody, signature) => {

    // 1. Check whether the original request body is available
    if (!Buffer.isBuffer(rawBody)) {
        return false;
    }

    // 2. Check whether Razorpay sent a signature
    if (typeof signature !== "string" || !/^[a-fA-F0-9]{64}$/.test(signature)) {
        return false;
    }

    // 3. Get the webhook secret from environment variables
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;

    if (!webhookSecret) {
        throw new Error("Razorpay webhook secret is missing");
    }

    // 4. Generate our own HMAC SHA256 signature
    const expectedSignature = crypto
        .createHmac("sha256", webhookSecret)
        .update(rawBody)
        .digest("hex");

    // 5. Convert signatures into buffers
    const expectedBuffer = Buffer.from(expectedSignature, "hex");
    const receivedBuffer = Buffer.from(signature, "hex");

    // 6. Compare signatures securely
    return crypto.timingSafeEqual(expectedBuffer, receivedBuffer);
};

module.exports = {
    verifyRazorpayWebhookSignature
};