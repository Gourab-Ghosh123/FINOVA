import { Wallet, ArrowDownLeft, ArrowUpRight, ArrowDownToLine } from "lucide-react";
import "./Dashboard.css";

function Dashboard() {
    return (
        <div className="dashboard-page">

            <div className="page-heading">
                <h1>Dashboard</h1>
                <p>Welcome back! Here's your financial overview.</p>
            </div>

            <div className="summary-cards">

                <div className="summary-card balance-card">
                    <div className="card-top">
                        <span>Total Wallet Balance</span>
                        <Wallet size={22} />
                    </div>
                    <h2>₹ 0.00</h2>
                    <p>Available balance</p>
                </div>

                <div className="summary-card">
                    <div className="card-top">
                        <span>Money Received</span>
                        <ArrowDownLeft size={22} />
                    </div>
                    <h2>₹ 0.00</h2>
                    <p>Total money received</p>
                </div>

                <div className="summary-card">
                    <div className="card-top">
                        <span>Money Sent</span>
                        <ArrowUpRight size={22} />
                    </div>
                    <h2>₹ 0.00</h2>
                    <p>Total money transferred</p>
                </div>

            </div>

            <div className="recent-transactions">

                <div className="section-heading">
                    <h2>Recent Transactions</h2>
                    <button>View All</button>
                </div>

                <div className="transaction-list">

                    <div className="transaction-item">
                        <div className="transaction-icon">
                            <ArrowDownToLine size={20} />
                        </div>

                        <div className="transaction-details">
                            <h4>Wallet Deposit</h4>
                            <p>Today · 10:30 AM</p>
                        </div>

                        <div className="transaction-amount received">
                            + ₹500.00
                            <span>Successful</span>
                        </div>
                    </div>

                    <div className="transaction-item">
                        <div className="transaction-icon">
                            <ArrowUpRight size={20} />
                        </div>

                        <div className="transaction-details">
                            <h4>Money Transfer</h4>
                            <p>Yesterday · 02:15 PM</p>
                        </div>

                        <div className="transaction-amount sent">
                            - ₹200.00
                            <span>Successful</span>
                        </div>
                    </div>

                </div>

            </div>

        </div>
    );
}

export default Dashboard;