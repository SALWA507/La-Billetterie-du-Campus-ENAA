import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    CalendarDays,
    Ticket,
    Trash2,
    User,
    MapPin
} from "lucide-react";
import api from "../services/api";

function AdminReservations() {
    const navigate = useNavigate();

    const [reservations, setReservations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    useEffect(() => {
        getReservations();
    }, []);

    const getReservations = async () => {
        try {
            const response = await api.get("/reservations");

            console.log("Reservations:", response.data);

            setReservations(response.data.reservations || []);

        } catch (error) {
            console.error(error);

            setMessage(
                error.response?.data?.message ||
                "Erreur lors du chargement des réservations."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (reservationId) => {
        const confirmed = window.confirm(
            "Êtes-vous sûr de vouloir supprimer cette réservation ?"
        );

        if (!confirmed) {
            return;
        }

        try {
            await api.delete(`/reservations/${reservationId}`);

            setMessage("Réservation supprimée avec succès.");

            getReservations();

        } catch (error) {
            console.error(error);

            setMessage(
                error.response?.data?.message ||
                "Erreur lors de la suppression."
            );
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center">
                <p className="text-slate-500">
                    Chargement des réservations...
                </p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50">

            {/* Header */}
            <header className="bg-white border-b border-slate-200">
                <div className="max-w-7xl mx-auto px-6 py-5">

                    <button
                        onClick={() => navigate("/admin/dashboard")}
                        className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition"
                    >
                        <ArrowLeft size={18} />
                        Retour au dashboard
                    </button>

                </div>
            </header>

            {/* Main */}
            <main className="max-w-7xl mx-auto px-6 py-10">

                {/* Title */}
                <div className="mb-8">

                    <div className="flex items-center gap-3">

                        <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                            <Ticket size={24} />
                        </div>

                        <div>
                            <h1 className="text-3xl font-bold text-slate-900">
                                Gestion des réservations
                            </h1>

                            <p className="text-slate-500 mt-1">
                                Consultez et gérez les réservations des étudiants.
                            </p>
                        </div>

                    </div>

                </div>

                {/* Message */}
                {message && (
                    <div className="mb-6 rounded-xl bg-blue-50 border border-blue-100 px-4 py-3 text-blue-600">
                        {message}
                    </div>
                )}

                {/* Empty */}
                {reservations.length === 0 ? (

                    <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">

                        <Ticket
                            size={45}
                            className="mx-auto text-slate-300"
                        />

                        <h2 className="mt-4 text-xl font-semibold text-slate-700">
                            Aucune réservation
                        </h2>

                        <p className="mt-2 text-slate-400">
                            Les réservations des étudiants apparaîtront ici.
                        </p>

                    </div>

                ) : (

                    /* Reservations */
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                        {reservations.map((reservation) => (

                            <div
                                key={reservation.id}
                                className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 hover:shadow-md transition"
                            >

                                {/* Top */}
                                <div className="flex items-start justify-between gap-4">

                                    <div>

                                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-semibold">
                                            <Ticket size={14} />
                                            Réservation
                                        </span>

                                        <h2 className="mt-3 text-lg font-bold text-slate-900">
                                            {reservation.reservation_number}
                                        </h2>

                                    </div>

                                    <button
                                        onClick={() =>
                                            handleDelete(reservation.id)
                                        }
                                        className="p-2 rounded-lg text-red-500 hover:bg-red-50 transition"
                                        title="Supprimer"
                                    >
                                        <Trash2 size={18} />
                                    </button>

                                </div>

                                {/* Student */}
                                <div className="mt-5 space-y-3">

                                    <div className="flex items-center gap-3">
                                        <User
                                            size={18}
                                            className="text-slate-400"
                                        />

                                        <div>
                                            <p className="text-xs text-slate-400">
                                                Étudiant
                                            </p>

                                            <p className="font-medium text-slate-800">
                                                {reservation.user?.name ||
                                                    "Non disponible"}
                                            </p>

                                            <p className="text-sm text-slate-500">
                                                {reservation.user?.email ||
                                                    "Non disponible"}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Event */}
                                    <div className="flex items-center gap-3">
                                        <CalendarDays
                                            size={18}
                                            className="text-slate-400"
                                        />

                                        <div>
                                            <p className="text-xs text-slate-400">
                                                Événement
                                            </p>

                                            <p className="font-medium text-slate-800">
                                                {reservation.event?.title ||
                                                    "Non disponible"}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Location */}
                                    <div className="flex items-center gap-3">
                                        <MapPin
                                            size={18}
                                            className="text-slate-400"
                                        />

                                        <div>
                                            <p className="text-xs text-slate-400">
                                                Lieu
                                            </p>

                                            <p className="font-medium text-slate-800">
                                                {reservation.event?.location ||
                                                    "Non disponible"}
                                            </p>
                                        </div>
                                    </div>

                                </div>

                                {/* Ticket */}
                                <div className="mt-5 pt-5 border-t border-slate-100">

                                    <p className="text-xs text-slate-400">
                                        Ticket
                                    </p>

                                    <p className="mt-1 font-mono text-sm font-semibold text-blue-600">
                                        {reservation.ticket?.ticket_code ||
                                            "Aucun ticket"}
                                    </p>

                                </div>

                            </div>

                        ))}

                    </div>
                )}

            </main>
        </div>
    );
}

export default AdminReservations;