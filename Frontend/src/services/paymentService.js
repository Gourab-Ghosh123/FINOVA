import api from "./api";

// Create a Razorpay payment order
export const createPaymentOrder = async (paymentData) => {
    const response = await api.post("/payment/create-order", paymentData);
    return response.data;
};

// Verify the Razorpay payment
export const verifyPayment = async (paymentData) => {
    const response = await api.post("/payment/verify", paymentData);
    return response.data;
};