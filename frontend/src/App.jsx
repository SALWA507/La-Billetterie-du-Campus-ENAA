import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Events from "./pages/Events";
import Tickets from "./pages/Tickets";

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

                {/* Events */}
                <Route
                    path="/events"
                    element={
                        token ? <Events /> : <Navigate to="/login" />
                    }
                />

                {/* Tickets */}
                <Route
                    path="/tickets"
                    element={
                        token ? <Tickets /> : <Navigate to="/login" />
                    }
                />

                {/* Page par défaut */}
                <Route
                    path="/"
                    element={
                        <Navigate to={token ? "/events" : "/login"} />
                    }
                />

            </Routes>
        </BrowserRouter>
    );
}

export default App;