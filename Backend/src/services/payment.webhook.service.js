const pool = require("../config/database");

const {
    createWebhookEvent,
    findWebhookEventByEventId,
    updateWebhookEventStatus
} = require("../repository/webhook.repository");

const {
    findPaymentOrderByGatewayOrderId
} = require("../repository/payment.repository");

const {
    processCapturedPayment
} = require("./payment.service");

const processRazorpayWebhook = async (
    eventId,
    event
) => {

};