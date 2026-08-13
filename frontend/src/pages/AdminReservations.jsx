import { useEffect, useState } from "react";
import {
    Ticket,
    User,
    CalendarDays,
    Trash2,
} from "lucide-react";

import api from "../services/api";
import AdminNavbar from "../components/AdminNavbar";

function AdminReservations() {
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

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Voulez-vous vraiment supprimer cette réservation ?"
        );

        if (!confirmDelete) {
            return;
        }

        try {
            await api.delete(`/reservations/${id}`);

            setReservations(
                reservations.filter(
                    (reservation) => reservation.id !== id
                )
            );

            setMessage("Réservation supprimée avec succès.");

        } catch (error) {
            console.error(error);

            setMessage(
                error.response?.data?.message ||
                "Erreur lors de la suppression."
            );
        }
    };

    return (
        <div className="min-h-screen bg-slate-50">

            {/* Sidebar */}
            <AdminNavbar />

            {/* Main content */}
            <main className="ml-64">

                <div className="max-w-7xl mx-auto px-6 py-10">

                    {/* Header */}
                    <div className="mb-8">

                        <div className="flex items-center gap-3">

                            <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                                <Ticket size={25} />
                            </div>

                            <div>

                                <h1 className="text-3xl font-bold text-slate-900">
                                    Réservations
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

                    {/* Loading */}
                    {loading ? (

                        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">

                            <p className="text-slate-500">
                                Chargement des réservations...
                            </p>

                        </div>

                    ) : reservations.length === 0 ? (

                        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">

                            <Ticket
                                size={45}
                                className="mx-auto text-slate-300 mb-4"
                            />

                            <h2 className="text-xl font-semibold text-slate-700">
                                Aucune réservation
                            </h2>

                            <p className="text-slate-400 mt-2">
                                Il n'y a actuellement aucune réservation.
                            </p>

                        </div>

                    ) : (

                        /* Reservations table */
                        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

                            <div className="overflow-x-auto">

                                <table className="w-full">

                                    <thead className="bg-slate-50 border-b border-slate-200">

                                        <tr>

                                            <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                                                Étudiant
                                            </th>

                                            <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                                                Événement
                                            </th>

                                            <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                                                Réservation
                                            </th>

                                            <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                                                Ticket
                                            </th>

                                            <th className="text-right px-6 py-4 text-sm font-semibold text-slate-600">
                                                Action
                                            </th>

                                        </tr>

                                    </thead>

                                    <tbody className="divide-y divide-slate-100">

                                        {reservations.map((reservation) => (

                                            <tr
                                                key={reservation.id}
                                                className="hover:bg-slate-50 transition"
                                            >

                                                {/* Student */}
                                                <td className="px-6 py-5">

                                                    <div className="flex items-center gap-3">

                                                        <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                                                            <User size={18} />
                                                        </div>

                                                        <div>

                                                            <p className="font-semibold text-slate-800">
                                                                {reservation.user?.name || "Inconnu"}
                                                            </p>

                                                            <p className="text-sm text-slate-400">
                                                                {reservation.user?.email || "-"}
                                                            </p>

                                                        </div>

                                                    </div>

                                                </td>

                                                {/* Event */}
                                                <td className="px-6 py-5">

                                                    <div className="flex items-center gap-2">

                                                        <CalendarDays
                                                            size={18}
                                                            className="text-blue-500"
                                                        />

                                                        <span className="font-medium text-slate-700">
                                                            {reservation.event?.title || "Événement supprimé"}
                                                        </span>

                                                    </div>

                                                </td>

                                                {/* Reservation number */}
                                                <td className="px-6 py-5">

                                                    <span className="inline-flex px-3 py-1.5 rounded-lg bg-blue-50 text-blue-600 text-sm font-semibold">
                                                        {reservation.reservation_number}
                                                    </span>

                                                </td>

                                                {/* Ticket */}
                                                <td className="px-6 py-5">

                                                    {reservation.ticket ? (

                                                        <span className="inline-flex px-3 py-1.5 rounded-lg bg-purple-50 text-purple-600 text-sm font-semibold">
                                                            {reservation.ticket.ticket_code}
                                                        </span>

                                                    ) : (

                                                        <span className="text-sm text-slate-400">
                                                            Aucun ticket
                                                        </span>

                                                    )}

                                                </td>

                                                {/* Delete */}
                                                <td className="px-6 py-5 text-right">

                                                    <button
                                                        onClick={() =>
                                                            handleDelete(
                                                                reservation.id
                                                            )
                                                        }
                                                        className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-red-600 hover:bg-red-50 transition"
                                                    >

                                                        <Trash2 size={17} />

                                                        <span className="text-sm font-medium">
                                                            Supprimer
                                                        </span>

                                                    </button>

                                                </td>

                                            </tr>

                                        ))}

                                    </tbody>

                                </table>

                            </div>

                        </div>

                    )}

                </div>

            </main>

        </div>
    );
}

export default AdminReservations;