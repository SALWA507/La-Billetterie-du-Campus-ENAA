import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Events from "./pages/Events";
import Tickets from "./pages/Tickets";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
    const token = localStorage.getItem("token");

    return (
        <BrowserRouter>
            <Routes>

                {/* Login */}
                <Route
                    path="/login"
                    element={
                        token ? <Navigate to="/events" /> : <Login />
                    }
                />

                {/* Student - Events */}
                <Route
                    path="/events"
                    element={
                        token ? <Events /> : <Navigate to="/login" />
                    }
                />

                {/* Student - Tickets */}
                <Route
                    path="/tickets"
                    element={
                        token ? <Tickets /> : <Navigate to="/login" />
                    }
                />

                {/* Admin Dashboard */}
                <Route
                    path="/admin/dashboard"
                    element={
                        token
                            ? <AdminDashboard />
                            : <Navigate to="/login" />
                    }
                />

                {/* Default */}
                <Route
                    path="/"
                    element={
                        <Navigate
                            to={token ? "/events" : "/login"}
                        />
                    }
                />

            </Routes>
        </BrowserRouter>
    );
}

export default App;