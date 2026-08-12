import { useEffect, useState } from "react";
import { CalendarDays, Ticket, Users, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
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

            setStats(response.data);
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

        window.location.href = "/login";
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

            {/* Header */}
            <header className="bg-white border-b border-slate-200">
                <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">
                            BDE<span className="text-blue-600">Events</span>
                        </h1>

                        <p className="text-sm text-slate-500 mt-1">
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
            </header>

            {/* Content */}
            <main className="max-w-7xl mx-auto px-6 py-10">

                <div className="mb-8">
                    <h2 className="text-3xl font-bold text-slate-900">
                        Dashboard
                    </h2>

                    <p className="text-slate-500 mt-2">
                        Vue d'ensemble de la plateforme BDE Events.
                    </p>
                </div>

                {message && (
                    <div className="mb-6 rounded-xl bg-red-50 border border-red-100 px-4 py-3 text-red-600">
                        {message}
                    </div>
                )}

                {/* Statistics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    {/* Events */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">

                        <div className="flex items-center justify-between">

                            <div>
                                <p className="text-sm text-slate-500">
                                    Événements
                                </p>

                                <p className="text-3xl font-bold text-slate-900 mt-2">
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

                                <p className="text-3xl font-bold text-slate-900 mt-2">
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

                                <p className="text-3xl font-bold text-slate-900 mt-2">
                                    {stats.studentsCount}
                                </p>
                            </div>

                            <div className="w-12 h-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
                                <Users size={24} />
                            </div>

                        </div>

                    </div>

                </div>

                {/* Event management */}
                <div className="mt-10 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">

                    <div className="flex items-center justify-between">

                        <div>
                            <h3 className="text-xl font-bold text-slate-900">
                                Gestion des événements
                            </h3>

                            <p className="text-sm text-slate-500 mt-1">
                                Gérez les événements du campus.
                            </p>
                        </div>

                        <button
                            onClick={() => navigate("/admin/events")}
                            className="px-5 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
                        >
                            Gérer les événements
                        </button>

                    </div>

                </div>

            </main>

        </div>
    );
}

export default AdminDashboard;