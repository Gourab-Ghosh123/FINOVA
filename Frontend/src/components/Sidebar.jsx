import { useNavigate, NavLink } from "react-router-dom";
import { LayoutDashboard, Wallet, ArrowLeftRight, Receipt, Settings, LogOut } from "lucide-react";
import "./Sidebar.css";

function Sidebar() {

    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");
    };
    return (
        <aside className="sidebar">
            <div className="sidebar-logo">
                <h2>Finova<span>.</span></h2>
            </div>

            <nav className="sidebar-nav">
                <p className="nav-heading">MENU</p>

                <NavLink
                    to="/"
                    end
                    className={({ isActive }) =>
                        isActive ? "nav-link active" : "nav-link"
                    }
                >
                    <LayoutDashboard size={20} />
                    <span>Dashboard</span>
                </NavLink>

                <NavLink
                    to="/wallet"
                    className={({ isActive }) =>
                        isActive ? "nav-link active" : "nav-link"
                    }
                >
                    <Wallet size={20} />
                    <span>My Wallet</span>
                </NavLink>

                <NavLink
                    to="/transfer"
                    className={({ isActive }) =>
                        isActive ? "nav-link active" : "nav-link"
                    }
                >
                    <ArrowLeftRight size={20} />
                    <span>Transfer Money</span>
                </NavLink>

                <NavLink
                    to="/transactions"
                    className={({ isActive }) =>
                        isActive ? "nav-link active" : "nav-link"
                    }
                >
                    <Receipt size={20} />
                    <span>Transactions</span>
                </NavLink>
            </nav>

            <div className="sidebar-bottom">
                <NavLink
    to="/settings"
    className={({ isActive }) =>
        isActive ? "nav-link active" : "nav-link"
    }
>
    <Settings size={20} />
    <span>Settings</span>
</NavLink>

                <button
                    className="nav-link logout-button"
                    onClick={handleLogout}
                >
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
}

export default Sidebar;