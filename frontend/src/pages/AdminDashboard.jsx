import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminNavbar from "../components/AdminNavbar";
import {
    CalendarDays,
    Ticket,
    Users,
    ArrowRight,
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

            {/* Admin Sidebar */}
            <AdminNavbar />

            {/* Main Content */}
            <main className="ml-64">

                <div className="max-w-7xl mx-auto px-6 py-10">

                    {/* Header */}
                    <div className="mb-8">

                        <h2 className="text-3xl font-bold text-slate-900">
                            Dashboard
                        </h2>

                        <p className="mt-2 text-slate-500">
                            Vue générale de la plateforme BDE Events.
                        </p>

                    </div>

                    {/* Error message */}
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

                   

                </div>

            </main>

        </div>
    );
}

export default AdminDashboard;