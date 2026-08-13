import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Events from "./pages/Events";
import Tickets from "./pages/Tickets";
import AdminDashboard from "./pages/AdminDashboard";
import AdminEvents from "./pages/AdminEvents";
import CreateEvent from "./pages/CreateEvent";
import EditEvent from "./pages/EditEvent";
import AdminReservations from "./pages/AdminReservations";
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

                {/* Student Events */}
                <Route
                    path="/events"
                    element={
                        token ? <Events /> : <Navigate to="/login" />
                    }
                />

                {/* Student Tickets */}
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
                        token ? <AdminDashboard /> : <Navigate to="/login" />
                    }
                />

                {/* Admin Events */}
                <Route
                    path="/admin/events"
                    element={
                        token ? <AdminEvents /> : <Navigate to="/login" />
                    }
                />

                {/* Default */}
                <Route
                    path="/"
                    element={
                        <Navigate to={token ? "/events" : "/login"} />
                    }
                />
                <Route
    path="/admin/events/create"
    element={
        token ? <CreateEvent /> : <Navigate to="/login" />
    }
/>
<Route
    path="/admin/events/:id/edit"
    element={
        token ? <EditEvent /> : <Navigate to="/login" />
    }
/>
<Route
    path="/admin/reservations"
    element={
        token ? <AdminReservations /> : <Navigate to="/login" />
    }
/>

            </Routes>
        </BrowserRouter>
    );
}

export default App;