import { useState, useEffect } from "react";
import { getMyAccount } from "../services/accountService";
import "./Wallet.css";

function Wallet() {

    const [account, setAccount] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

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
</div>
    );
}

export default Wallet;