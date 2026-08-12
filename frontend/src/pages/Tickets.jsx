import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import {
    Ticket as TicketIcon,
    CalendarDays,
    Clock,
    MapPin,
    Hash,
    CheckCircle2,
} from "lucide-react";

function Tickets() {
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    useEffect(() => {
        getTickets();
    }, []);

    const getTickets = async () => {
        try {
            const response = await api.get("/user/tickets");

            console.log("Tickets:", response.data);

            setTickets(response.data.tickets || []);
        } catch (error) {
            console.error(error);

            setMessage(
                error.response?.data?.message ||
                "Erreur lors du chargement des tickets."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50">

            <Navbar />

            {/* Header */}
            <section className="max-w-7xl mx-auto px-6 pt-12 pb-8">

                <div className="flex items-center gap-4">

                    <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-200">
                        <TicketIcon
                            size={28}
                            className="text-white"
                        />
                    </div>

                    <div>
                        <p className="text-blue-600 text-sm font-semibold uppercase tracking-wider">
                            Mes réservations
                        </p>

                        <h1 className="text-4xl font-bold text-slate-900">
                            Mes Tickets
                        </h1>
                    </div>

                </div>

                <p className="mt-4 text-slate-500 text-lg">
                    Retrouvez ici tous vos tickets pour les événements réservés.
                </p>

            </section>

            {/* Message */}
            {message && (
                <div className="max-w-7xl mx-auto px-6 mb-6">
                    <div className="rounded-xl bg-red-50 border border-red-100 px-5 py-4 text-red-600">
                        {message}
                    </div>
                </div>
            )}

            {/* Loading */}
            {loading ? (

                <section className="max-w-7xl mx-auto px-6 pb-16">

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        {[1, 2].map((item) => (
                            <div
                                key={item}
                                className="h-72 bg-white rounded-2xl border border-slate-200 animate-pulse"
                            />
                        ))}

                    </div>

                </section>

            ) : (

                <section className="max-w-7xl mx-auto px-6 pb-16">

                    {tickets.length === 0 ? (

                        /* Aucun ticket */
                        <div className="bg-white rounded-2xl border border-slate-200 py-20 text-center">

                            <div className="w-16 h-16 mx-auto rounded-2xl bg-slate-100 flex items-center justify-center">
                                <TicketIcon
                                    size={30}
                                    className="text-slate-400"
                                />
                            </div>

                            <h2 className="mt-5 text-xl font-semibold text-slate-700">
                                Aucun ticket
                            </h2>

                            <p className="mt-2 text-slate-400">
                                Vous n'avez encore réservé aucun événement.
                            </p>

                        </div>

                    ) : (

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                            {tickets.map((ticket) => (

                                <article
                                    key={ticket.id}
                                    className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
                                >

                                    {/* Ticket Header */}
                                    <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6">

                                        <div className="flex items-center justify-between">

                                            <div className="flex items-center gap-3">

                                                <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center">
                                                    <TicketIcon
                                                        size={23}
                                                        className="text-white"
                                                    />
                                                </div>

                                                <div>
                                                    <p className="text-blue-100 text-xs">
                                                        Ticket électronique
                                                    </p>

                                                    <h2 className="text-white font-bold text-lg">
                                                        BDE Events
                                                    </h2>
                                                </div>

                                            </div>

                                            <div className="flex items-center gap-1.5 bg-white/15 px-3 py-1.5 rounded-full">

                                                <CheckCircle2
                                                    size={16}
                                                    className="text-white"
                                                />

                                                <span className="text-white text-xs font-medium">
                                                    Confirmé
                                                </span>

                                            </div>

                                        </div>

                                    </div>

                                    {/* Ticket Body */}
                                    <div className="p-6">

                                        {/* Event */}
                                        <div className="mb-6">

                                            <p className="text-xs text-slate-400 uppercase tracking-wider">
                                                Événement
                                            </p>

                                            <h2 className="mt-1 text-2xl font-bold text-slate-900">
                                                {ticket.event?.title || "Événement"}
                                            </h2>

                                        </div>

                                        {/* Infos */}
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                                            <div className="flex items-center gap-3">

                                                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                                                    <CalendarDays
                                                        size={19}
                                                        className="text-blue-600"
                                                    />
                                                </div>

                                                <div>
                                                    <p className="text-xs text-slate-400">
                                                        Date
                                                    </p>

                                                    <p className="text-sm font-semibold text-slate-700">
                                                        {ticket.event?.date || "Non disponible"}
                                                    </p>
                                                </div>

                                            </div>

                                            <div className="flex items-center gap-3">

                                                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                                                    <Clock
                                                        size={19}
                                                        className="text-blue-600"
                                                    />
                                                </div>

                                                <div>
                                                    <p className="text-xs text-slate-400">
                                                        Heure
                                                    </p>

                                                    <p className="text-sm font-semibold text-slate-700">
                                                        {ticket.event?.time || "Non disponible"}
                                                    </p>
                                                </div>

                                            </div>

                                            <div className="flex items-center gap-3">

                                                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                                                    <MapPin
                                                        size={19}
                                                        className="text-blue-600"
                                                    />
                                                </div>

                                                <div>
                                                    <p className="text-xs text-slate-400">
                                                        Lieu
                                                    </p>

                                                    <p className="text-sm font-semibold text-slate-700">
                                                        {ticket.event?.location || "Non disponible"}
                                                    </p>
                                                </div>

                                            </div>

                                            <div className="flex items-center gap-3">

                                                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                                                    <Hash
                                                        size={19}
                                                        className="text-blue-600"
                                                    />
                                                </div>

                                                <div>
                                                    <p className="text-xs text-slate-400">
                                                        Réservation
                                                    </p>

                                                    <p className="text-sm font-semibold text-slate-700">
                                                        {ticket.reservation_id}
                                                    </p>
                                                </div>

                                            </div>

                                        </div>

                                        {/* Divider */}
                                        <div className="border-t border-dashed border-slate-200 my-6" />

                                        {/* Ticket Code */}
                                        <div className="bg-slate-50 rounded-xl p-4 text-center">

                                            <p className="text-xs text-slate-400 uppercase tracking-wider">
                                                Code du ticket
                                            </p>

                                            <p className="mt-2 text-xl font-bold tracking-widest text-blue-600">
                                                {ticket.ticket_code}
                                            </p>

                                            <p className="mt-1 text-xs text-slate-400">
                                                Présentez ce code à l'entrée
                                            </p>

                                        </div>

                                    </div>

                                </article>

                            ))}

                        </div>

                    )}

                </section>

            )}

        </div>
    );
}

export default Tickets;