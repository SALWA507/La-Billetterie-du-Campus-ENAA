import { NavLink, useNavigate } from "react-router-dom";
import {
    LayoutDashboard,
    CalendarDays,
    Ticket,
    LogOut,
} from "lucide-react";

function AdminNavbar() {
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user"));

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");
    };

    const linkClass = ({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition ${
            isActive
                ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                : "text-slate-600 hover:bg-slate-100 hover:text-blue-600"
        }`;

    return (
        <aside className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-slate-200 flex flex-col">

            {/* Logo */}
            <div className="px-6 py-6 border-b border-slate-100">

                <h1 className="text-2xl font-bold text-slate-900">
                    BDE<span className="text-blue-600">Events</span>
                </h1>

                <p className="text-xs text-slate-400 mt-1">
                    Administration
                </p>

            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 py-6 space-y-2">

                <NavLink
                    to="/admin/dashboard"
                    className={linkClass}
                >
                    <LayoutDashboard size={19} />
                    Dashboard
                </NavLink>

                <NavLink
                    to="/admin/events"
                    className={linkClass}
                >
                    <CalendarDays size={19} />
                    Événements
                </NavLink>

                <NavLink
                    to="/admin/reservations"
                    className={linkClass}
                >
                    <Ticket size={19} />
                    Réservations
                </NavLink>

            </nav>

            {/* User + Logout */}
            <div className="border-t border-slate-100 p-4">

                <div className="flex items-center gap-3 mb-4">

                    <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
                        {user?.name?.charAt(0).toUpperCase()}
                    </div>

                    <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-800 truncate">
                            {user?.name}
                        </p>

                        <p className="text-xs text-slate-400">
                            Administrateur
                        </p>
                    </div>

                </div>

                <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-red-50 hover:text-red-600 transition"
                >
                    <LogOut size={19} />
                    Déconnexion
                </button>

            </div>

        </aside>
    );
}

export default AdminNavbar;