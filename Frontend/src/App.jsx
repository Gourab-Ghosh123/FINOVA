import { Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";

import ProtectedRoute from "./components/ProtectedRoute";

import "./App.css";

import Wallet from "./pages/Wallet";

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
                        <Route path="/wallet" element={<Wallet />} />
                    </Routes>
                </div>

            </main>

        </div>
    );
}

function App() {
    return (
        <Routes>

            {/* Public routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected routes */}
            <Route element={<ProtectedRoute />}>
                <Route path="/*" element={<DashboardLayout />} />
            </Route>

        </Routes>
    );
}

export default App;