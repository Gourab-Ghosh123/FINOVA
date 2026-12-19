const pool = require("../config/database");

const { AppError } = require("../errors/AppError");

const {
    createWebhookEvent,
    findWebhookEventByEventId,
    updateWebhookEventStatus
} = require("../repository/webhook.repository");

const {
    findPaymentOrderByGatewayOrderId,
    findPaymentOrderForWebhookUpdate,
    findPaymentAttemptByGatewayPaymentId,
    createPaymentAttempt,
    updatePaymentAttempt
} = require("../repository/payment.repository");

const {
    processCapturedPayment
} = require("./payment.service");

const processRazorpayWebhook = async (
    eventId,
    event
) => {
    if (
        typeof eventId !== "string" ||
        eventId.trim() === ""
    ) {
        throw new AppError("Invalid webhook event ID", 400);
    }

    if (
        !event ||
        typeof event !== "object" ||
        typeof event.event !== "string"
    ) {
        throw new AppError("Invalid webhook event payload", 400);
    }

    const supportedEvents = [
        "payment.captured",
        "payment.failed"
    ];

    if (!supportedEvents.includes(event.event)) {
        return {
            message: "Webhook event ignored",
            ignored: true
        };
    }

    const paymentEntity = event.payload?.payment?.entity;

    if (
        !paymentEntity ||
        typeof paymentEntity !== "object"
    ) {
        throw new AppError(
            "Payment details are missing from webhook payload",
            400
        );
    }

    const {
        id: gatewayPaymentId,
        order_id: gatewayOrderId,
        amount,
        currency,
        status
    } = paymentEntity;

    if (
        typeof gatewayPaymentId !== "string" ||
        typeof gatewayOrderId !== "string" ||
        !Number.isSafeInteger(amount) ||
        amount <= 0 ||
        typeof currency !== "string" ||
        typeof status !== "string"
    ) {
        throw new AppError(
            "Invalid payment details in webhook payload",
            400
        );
    }

    if (
        event.event === "payment.captured" &&
        status !== "captured"
    ) {
        throw new AppError(
            "Payment is not captured",
            400
        );
    }

    if (
        event.event === "payment.failed" &&
        status !== "failed"
    ) {
        throw new AppError(
            "Payment is not failed",
            400
        );
    }

    const razorpayPayment = {
        id: gatewayPaymentId,
        order_id: gatewayOrderId,
        amount,
        currency,
        status,
        method: paymentEntity.method || null
    };

    const dbClient = await pool.connect();

    try {
        await dbClient.query("BEGIN");

        const newWebhookEvent = await createWebhookEvent(
            dbClient,
            eventId,
            event.event,
            event
        );

        let webhookEvent = newWebhookEvent;

        if (!webhookEvent) {
            webhookEvent = await findWebhookEventByEventId(
                dbClient,
                eventId
            );

            if (!webhookEvent) {
                throw new AppError(
                    "Unable to retrieve webhook event",
                    500
                );
            }

            if (webhookEvent.event_type !== event.event) {
                throw new AppError(
                    "Webhook event ID conflict",
                    409
                );
            }

            if (webhookEvent.status === "PROCESSED") {
                await dbClient.query("COMMIT");

                return {
                    message: "Webhook event already processed",
                    alreadyProcessed: true
                };
            }
        }

        const processingEvent = await updateWebhookEventStatus(
            dbClient,
            eventId,
            "PROCESSING"
        );

        if (!processingEvent) {
            throw new AppError(
                "Unable to mark webhook event as processing",
                500
            );
        }

        const paymentOrder = await findPaymentOrderByGatewayOrderId(
            dbClient,
            gatewayOrderId
        );

        if (!paymentOrder) {
            throw new AppError(
                "Payment order not found for webhook",
                404
            );
        }

        let paymentResult = null;

        if (event.event === "payment.captured") {
            paymentResult = await processCapturedPayment(
                dbClient,
                paymentOrder,
                razorpayPayment,
                "WEBHOOK"
            );
        }

        else if (event.event === "payment.failed") {
            const lockedPaymentOrder =
                await findPaymentOrderForWebhookUpdate(
                    dbClient,
                    gatewayOrderId
                );

            if (!lockedPaymentOrder) {
                throw new AppError("Payment order not found", 404);
            }

            if (
                Number(lockedPaymentOrder.amount_paise) !== amount ||
                lockedPaymentOrder.currency !== currency
            ) {
                throw new AppError(
                    "Payment details do not match our order",
                    400
                );
            }

            if (lockedPaymentOrder.status === "SUCCESS") {
                paymentResult = {
                    message: "Payment order is already successful; failed attempt ignored",
                    alreadyProcessed: true
                };
            } else if (lockedPaymentOrder.status === "PENDING") {
                const existingAttempt =
                    await findPaymentAttemptByGatewayPaymentId(
                        dbClient,
                        gatewayPaymentId
                    );

                if (
                    existingAttempt &&
                    String(existingAttempt.payment_order_id) !==
                    String(lockedPaymentOrder.id)
                ) {
                    throw new AppError(
                        "Payment attempt belongs to another order",
                        409
                    );
                }

                if (
                    existingAttempt &&
                    existingAttempt.status === "CAPTURED"
                ) {
                    throw new AppError(
                        "Captured payment attempt cannot be marked failed",
                        409
                    );
                }

                const failureReason =
                    paymentEntity.error_description ||
                    paymentEntity.error_reason ||
                    "Payment failed";

                if (existingAttempt) {
                    await updatePaymentAttempt(
                        dbClient,
                        gatewayPaymentId,
                        {
                            status: "FAILED",
                            method: paymentEntity.method || null,
                            failureReason
                        }
                    );
                } else {
                    await createPaymentAttempt(dbClient, {
                        paymentOrderId: lockedPaymentOrder.id,
                        gatewayPaymentId,
                        amountPaise: amount,
                        status: "FAILED",
                        method: paymentEntity.method || null,
                        failureReason
                    });
                }
            } else {
                throw new AppError(
                    "Payment order cannot process failed event",
                    409
                );
            }
        }

        const processedEvent = await updateWebhookEventStatus(
            dbClient,
            eventId,
            "PROCESSED"
        );

        if (!processedEvent) {
            throw new AppError(
                "Unable to mark webhook event as processed",
                500
            );
        }

        await dbClient.query("COMMIT");

        return {
            message: "Webhook processed successfully",
            eventId,
            eventType: event.event,
            paymentResult
        };

        

    } catch (error) {
        await dbClient.query("ROLLBACK");
        throw error;
    } finally {
        dbClient.release();
    }
};

module.exports = {
    processRazorpayWebhook
};