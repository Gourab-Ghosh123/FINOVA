import { LayoutDashboard, Wallet, ArrowLeftRight, Receipt, Settings, LogOut } from "lucide-react";
import "./Sidebar.css";

function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="sidebar-logo">
                <h2>Finova<span>.</span></h2>
            </div>

            <nav className="sidebar-nav">
                <p className="nav-heading">MENU</p>

                <a href="/" className="nav-link active">
                    <LayoutDashboard size={20} />
                    <span>Dashboard</span>
                </a>

                <a href="/wallet" className="nav-link">
                    <Wallet size={20} />
                    <span>My Wallet</span>
                </a>

                <a href="/transfer" className="nav-link">
                    <ArrowLeftRight size={20} />
                    <span>Transfer Money</span>
                </a>

                <a href="/transactions" className="nav-link">
                    <Receipt size={20} />
                    <span>Transactions</span>
                </a>
            </nav>

            <div className="sidebar-bottom">
                <a href="/settings" className="nav-link">
                    <Settings size={20} />
                    <span>Settings</span>
                </a>

                <button className="nav-link logout-button">
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
}

export default Sidebar;