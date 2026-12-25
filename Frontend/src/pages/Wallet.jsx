import { useState, useEffect } from "react";
import { getMyAccount } from "../services/accountService";
import "./Wallet.css";
import { createPaymentOrder, verifyPayment } from "../services/paymentService";

function Wallet() {

    const [account, setAccount] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [amount, setAmount] = useState("");
    const [paymentError, setPaymentError] = useState("");
    const [paymentSuccess, setPaymentSuccess] = useState("");

    useEffect(() => {
        const fetchAccount = async () => {
            try {
                const response = await getMyAccount();

                setAccount(response.data);

            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Unable to fetch account information."
                );

            } finally {
                setLoading(false);
            }
        };

        fetchAccount();

    }, []);

    const handleAddMoney = async () => {
        setPaymentSuccess("");
        setPaymentError("");

        if (!amount || Number(amount) <= 0) {
            setPaymentError("Please enter a valid amount.");
            return;
        }

        try {
            const amountPaise = Math.round(Number(amount) * 100);

            const paymentData = {
                accountId: account.id,
                amountPaise
            };

            const response = await createPaymentOrder(paymentData);

            const order = response.data;

            const options = {
                key: order.keyId,
                amount: order.amountPaise,
                currency: order.currency,
                name: "Finova",
                description: "Add money to wallet",
                order_id: order.gatewayOrderId,

                handler: async function (paymentResponse) {
                    try {
                        const verificationResponse = await verifyPayment(paymentResponse);

                        console.log("Payment verification successful:", verificationResponse);

                        // Fetch the updated wallet balance
                        const updatedAccount = await getMyAccount();

                        setAccount(updatedAccount.data);

                        // Clear the amount input
                        setAmount("");

                        setPaymentSuccess("Money added successfully!");

                    } catch (error) {
                        setPaymentError(
                            error.response?.data?.message ||
                            "Payment verification failed."
                        );
                    }
                },

                theme: {
                    color: "#4f46e5"
                }
            };

            const razorpay = new window.Razorpay(options);

            razorpay.open();

        } catch (error) {
            setPaymentError(
                error.response?.data?.message ||
                "Unable to create payment order."
            );
        }
    };

    if (loading) {
        return <p>Loading account information...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    const balanceInRupees = account.balance_paise / 100;

    return (
        <div className="wallet-page">
            <h2>My Wallet</h2>
            <p>Manage your Finova account and balance.</p>

            <div className="wallet-card">

                <h3>Available Balance</h3>

                <h1>
                    {account.currency} {balanceInRupees.toLocaleString("en-IN")}
                </h1>

                <div className="wallet-details">
                    <p>
                        <strong>Account ID:</strong> {account.id}
                    </p>

                    <p>
                        <strong>Account Status:</strong> {account.status}
                    </p>

                    <p>
                        <strong>Created At:</strong>{" "}
                        {new Date(account.created_at).toLocaleDateString("en-IN")}
                    </p>
                </div>

            </div>

            <div className="add-money-section">
                <h3>Add Money to Wallet</h3>

                <input
                    type="number"
                    placeholder="Enter amount in ₹"
                    min="1"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                />

                {paymentError && <p className="payment-error">{paymentError}</p>}
                {paymentSuccess && (
                    <p className="payment-success">{paymentSuccess}</p>
                )}

                <button onClick={handleAddMoney}>
                    Add Money
                </button>
            </div>
        </div>
    );
}

export default Wallet;