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
    const user = JSON.parse(localStorage.getItem("user") || "null");

    const isAdmin = token && user?.role === "admin";
    const isStudent = token && user?.role === "student";

    return (
        <BrowserRouter>
            <Routes>

                {/* Login */}
                <Route
                    path="/login"
                    element={
                        !token
                            ? <Login />
                            : isAdmin
                                ? <Navigate to="/admin/dashboard" replace />
                                : <Navigate to="/events" replace />
                    }
                />

                {/* Student Events */}
                <Route
                    path="/events"
                    element={
                        isStudent
                            ? <Events />
                            : isAdmin
                                ? <Navigate to="/admin/dashboard" replace />
                                : <Navigate to="/login" replace />
                    }
                />

                {/* Student Tickets */}
                <Route
                    path="/tickets"
                    element={
                        isStudent
                            ? <Tickets />
                            : isAdmin
                                ? <Navigate to="/admin/dashboard" replace />
                                : <Navigate to="/login" replace />
                    }
                />

                {/* Admin Dashboard */}
                <Route
                    path="/admin/dashboard"
                    element={
                        isAdmin
                            ? <AdminDashboard />
                            : isStudent
                                ? <Navigate to="/events" replace />
                                : <Navigate to="/login" replace />
                    }
                />

                {/* Admin Events */}
                <Route
                    path="/admin/events"
                    element={
                        isAdmin
                            ? <AdminEvents />
                            : isStudent
                                ? <Navigate to="/events" replace />
                                : <Navigate to="/login" replace />
                    }
                />

                {/* Create Event */}
                <Route
                    path="/admin/events/create"
                    element={
                        isAdmin
                            ? <CreateEvent />
                            : isStudent
                                ? <Navigate to="/events" replace />
                                : <Navigate to="/login" replace />
                    }
                />

                {/* Edit Event */}
                <Route
                    path="/admin/events/:id/edit"
                    element={
                        isAdmin
                            ? <EditEvent />
                            : isStudent
                                ? <Navigate to="/events" replace />
                                : <Navigate to="/login" replace />
                    }
                />

                {/* Admin Reservations */}
                <Route
                    path="/admin/reservations"
                    element={
                        isAdmin
                            ? <AdminReservations />
                            : isStudent
                                ? <Navigate to="/events" replace />
                                : <Navigate to="/login" replace />
                    }
                />

                {/* Default */}
                <Route
                    path="/"
                    element={
                        isAdmin
                            ? <Navigate to="/admin/dashboard" replace />
                            : isStudent
                                ? <Navigate to="/events" replace />
                                : <Navigate to="/login" replace />
                    }
                />

                {/* Unknown route */}
                <Route
                    path="*"
                    element={
                        isAdmin
                            ? <Navigate to="/admin/dashboard" replace />
                            : isStudent
                                ? <Navigate to="/events" replace />
                                : <Navigate to="/login" replace />
                    }
                />

            </Routes>
        </BrowserRouter>
    );
}

export default App;