import { Search, Bell, UserCircle } from "lucide-react";
import "./Topbar.css";

function Topbar() {
return (
<header className="topbar">
<div className="topbar-search">
<Search size={19} />
<input type="text"
       placeholder="Search transactions..."
/>
</div>


        <div className="topbar-actions">
            <button className="notification-button">
                <Bell size={20} />
            </button>

            <div className="profile-section">
                <UserCircle size={34} />

                <div className="profile-info">
                    <h4>Welcome</h4>
                    <p>Finova User</p>
                </div>
            </div>
        </div>
    </header>
);


}

export default Topbar;