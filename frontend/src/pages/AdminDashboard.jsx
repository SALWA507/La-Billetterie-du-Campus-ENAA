import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    CalendarDays,
    Ticket,
    Users,
    ArrowRight,
    LogOut,
} from "lucide-react";
import api from "../services/api";

function AdminDashboard() {
    const navigate = useNavigate();

    const [stats, setStats] = useState({
        eventsCount: 0,
        reservationsCount: 0,
        studentsCount: 0,
    });

    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    useEffect(() => {
        getDashboard();
    }, []);

    const getDashboard = async () => {
        try {
            const response = await api.get("/admin/dashboard");

            console.log("Dashboard:", response.data);

            setStats({
                eventsCount: response.data.eventsCount || 0,
                reservationsCount: response.data.reservationsCount || 0,
                studentsCount: response.data.studentsCount || 0,
            });

        } catch (error) {
            console.error(error);

            setMessage(
                error.response?.data?.message ||
                "Erreur lors du chargement du dashboard."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center">
                <p className="text-slate-500">
                    Chargement du dashboard...
                </p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50">

            {/* Navbar */}
            <nav className="bg-white border-b border-slate-200">
                <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">
                            BDE<span className="text-blue-600">Events</span>
                        </h1>

                        <p className="text-sm text-slate-400">
                            Administration
                        </p>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition"
                    >
                        <LogOut size={17} />
                        Déconnexion
                    </button>

                </div>
            </nav>

            {/* Main */}
            <main className="max-w-7xl mx-auto px-6 py-10">

                {/* Header */}
                <div className="mb-8">

                    <h2 className="text-3xl font-bold text-slate-900">
                        Dashboard
                    </h2>

                    <p className="mt-2 text-slate-500">
                        Vue générale de la plateforme BDE Events.
                    </p>

                </div>

                {/* Error */}
                {message && (
                    <div className="mb-6 rounded-xl bg-red-50 border border-red-100 px-4 py-3 text-red-600">
                        {message}
                    </div>
                )}

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    {/* Events */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">

                        <div className="flex items-center justify-between">

                            <div>
                                <p className="text-sm text-slate-500">
                                    Événements
                                </p>

                                <p className="mt-2 text-3xl font-bold text-slate-900">
                                    {stats.eventsCount}
                                </p>
                            </div>

                            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                                <CalendarDays size={24} />
                            </div>

                        </div>

                    </div>

                    {/* Reservations */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">

                        <div className="flex items-center justify-between">

                            <div>
                                <p className="text-sm text-slate-500">
                                    Réservations
                                </p>

                                <p className="mt-2 text-3xl font-bold text-slate-900">
                                    {stats.reservationsCount}
                                </p>
                            </div>

                            <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                                <Ticket size={24} />
                            </div>

                        </div>

                    </div>

                    {/* Students */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">

                        <div className="flex items-center justify-between">

                            <div>
                                <p className="text-sm text-slate-500">
                                    Étudiants
                                </p>

                                <p className="mt-2 text-3xl font-bold text-slate-900">
                                    {stats.studentsCount}
                                </p>
                            </div>

                            <div className="w-12 h-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
                                <Users size={24} />
                            </div>

                        </div>

                    </div>

                </div>

                {/* Quick actions */}
                <div className="mt-10">

                    <h3 className="text-xl font-bold text-slate-900 mb-5">
                        Gestion
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        {/* Events */}
                        <button
                            onClick={() => navigate("/admin/events")}
                            className="bg-white rounded-2xl border border-slate-200 p-6 text-left hover:shadow-md hover:border-blue-200 transition group"
                        >

                            <div className="flex items-center justify-between">

                                <div className="flex items-center gap-4">

                                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                                        <CalendarDays size={23} />
                                    </div>

                                    <div>
                                        <h4 className="font-bold text-slate-900">
                                            Gérer les événements
                                        </h4>

                                        <p className="text-sm text-slate-500 mt-1">
                                            Créer, modifier ou supprimer un événement.
                                        </p>
                                    </div>

                                </div>

                                <ArrowRight
                                    size={20}
                                    className="text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition"
                                />

                            </div>

                        </button>

                        {/* Reservations */}
                        <button
                            onClick={() => navigate("/admin/reservations")}
                            className="bg-white rounded-2xl border border-slate-200 p-6 text-left hover:shadow-md hover:border-purple-200 transition group"
                        >

                            <div className="flex items-center justify-between">

                                <div className="flex items-center gap-4">

                                    <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                                        <Ticket size={23} />
                                    </div>

                                    <div>
                                        <h4 className="font-bold text-slate-900">
                                            Gérer les réservations
                                        </h4>

                                        <p className="text-sm text-slate-500 mt-1">
                                            Consulter et gérer les réservations.
                                        </p>
                                    </div>

                                </div>

                                <ArrowRight
                                    size={20}
                                    className="text-slate-400 group-hover:text-purple-600 group-hover:translate-x-1 transition"
                                />

                            </div>

                        </button>

                    </div>

                </div>

            </main>

        </div>
    );
}

export default AdminDashboard;