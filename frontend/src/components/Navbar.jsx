import { Link, useNavigate, useLocation } from "react-router-dom";
import { CalendarDays, Ticket, LogOut } from "lucide-react";

function Navbar() {
    const navigate = useNavigate();
    const location = useLocation();

    const user = JSON.parse(localStorage.getItem("user"));

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");
    };

    const isActive = (path) => {
        return location.pathname === path;
    };

    return (
        <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md shadow-sm">
            <div className="max-w-7xl mx-auto px-6">
                <div className="h-20 flex items-center justify-between">

                    {/* Logo */}
                    <Link
                        to="/events"
                        className="flex items-center gap-3 group"
                    >
                        <div className="w-11 h-11 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-200 group-hover:scale-105 transition-transform">
                            <CalendarDays
                                size={23}
                                className="text-white"
                            />
                        </div>

                        <div className="leading-tight">
                            <h1 className="text-xl font-bold text-slate-900">
                                BDE<span className="text-blue-600">Events</span>
                            </h1>

                            <p className="text-[11px] text-slate-400">
                                Campus Events
                            </p>
                        </div>
                    </Link>

                    {/* Navigation */}
                    <div className="flex items-center gap-2">

                        <Link
                            to="/events"
                            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium transition-all ${
                                isActive("/events")
                                    ? "bg-blue-50 text-blue-600"
                                    : "text-slate-600 hover:bg-slate-50 hover:text-blue-600"
                            }`}
                        >
                            <CalendarDays size={18} />
                            <span>Événements</span>
                        </Link>

                        <Link
                            to="/tickets"
                            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium transition-all ${
                                isActive("/tickets")
                                    ? "bg-blue-50 text-blue-600"
                                    : "text-slate-600 hover:bg-slate-50 hover:text-blue-600"
                            }`}
                        >
                            <Ticket size={18} />
                            <span>Mes Tickets</span>
                        </Link>

                    </div>

                    {/* User */}
                    <div className="flex items-center gap-4">

                        <div className="flex items-center gap-3">

                            <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
                                {user?.name?.charAt(0).toUpperCase()}
                            </div>

                            <div className="hidden md:block leading-tight">
                                <p className="text-xs text-slate-400">
                                    Connecté en tant que
                                </p>

                                <p className="text-sm font-semibold text-slate-800">
                                    {user?.name}
                                </p>
                            </div>

                        </div>

                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:border-red-200 hover:bg-red-50 hover:text-red-600 transition-all"
                        >
                            <LogOut size={17} />
                            <span className="hidden sm:block">
                                Déconnexion
                            </span>
                        </button>

                    </div>

                </div>
            </div>
        </nav>
    );
}

export default Navbar;