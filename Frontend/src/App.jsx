import { Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Dashboard from "./pages/Dashboard";

import "./App.css";

function App() {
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

export default App;