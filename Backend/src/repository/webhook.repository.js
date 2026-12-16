const pool = require("../config/database");

const createWebhookEvent = async (eventId, eventType, payload) => {

    const query = `
        INSERT INTO webhook_events (
            event_id,
            event_type,
            payload
        )
        VALUES ($1, $2, $3)
        RETURNING *;
    `;

    const values = [
        eventId,
        eventType,
        payload
    ];

    const result = await pool.query(query, values);

    return result.rows[0];
};

const findWebhookEventByEventId = async (eventId) => {

    const query = `
        SELECT *
        FROM webhook_events
        WHERE event_id = $1;
    `;

    const result = await pool.query(query, [eventId]);

    return result.rows[0] || null;
};

const updateWebhookEventStatus = async (eventId, status) => {

    const query = `
        UPDATE webhook_events
        SET
            status = $1,
            processed_at = CASE
                WHEN $1 = 'PROCESSED' THEN NOW()
                ELSE processed_at
            END
        WHERE event_id = $2
        RETURNING *;
    `;

    const values = [
        status,
        eventId
    ];

    const result = await pool.query(query, values);

    return result.rows[0] || null;
};

module.exports = {
    createWebhookEvent,
    findWebhookEventByEventId,
    updateWebhookEventStatus
};