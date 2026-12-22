import { Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";

import "./App.css";

// Layout for pages that require the dashboard sidebar and topbar
function DashboardLayout() {
    return (
        <div className="app-container">

            <Sidebar />

            <main className="main-content">

                <Topbar />

                <div className="dashboard-content">
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                    </Routes>
                </div>

            </main>

        </div>
    );
}

function App() {
    return (
        <Routes>

            {/* Login page without dashboard layout */}
            <Route path="/login" element={<Login />} />

            <Route path="/register" element={<Register />} />

            {/* Dashboard layout */}
            <Route path="/*" element={<DashboardLayout />} />

        </Routes>
    );
}

export default App;