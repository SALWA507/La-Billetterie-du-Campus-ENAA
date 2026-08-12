import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import {
    CalendarDays,
    Clock,
    MapPin,
    Banknote,
    Users,
    ArrowRight,
} from "lucide-react";

function Events() {
    const [events, setEvents] = useState([]);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(true);
    const [reserving, setReserving] = useState(null);

    useEffect(() => {
        getEvents();
    }, []);

    const getEvents = async () => {
        try {
            const response = await api.get("/events");
            setEvents(response.data.events || response.data);
        } catch (error) {
            console.error(error);
            setMessage("Erreur lors du chargement des événements.");
        } finally {
            setLoading(false);
        }
    };

    const handleReservation = async (eventId) => {
        try {
            setReserving(eventId);
            setMessage("");

            const response = await api.post(
                `/events/${eventId}/reservations`
            );

            setMessage(response.data.message);

            await getEvents();
        } catch (error) {
            console.error(error);

            setMessage(
                error.response?.data?.message ||
                "Erreur lors de la réservation."
            );
        } finally {
            setReserving(null);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50">

            <Navbar />

            {/* Header */}
            <section className="max-w-7xl mx-auto px-6 pt-12 pb-8">

                <div className="max-w-2xl">
                    <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider mb-3">
                        Campus ENAA
                    </p>

                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
                        Découvrez les événements
                    </h1>

                    <p className="mt-4 text-lg text-slate-500">
                        Découvrez les prochains événements du campus
                        et réservez votre place facilement.
                    </p>
                </div>

            </section>

            {/* Message */}
            {message && (
                <div className="max-w-7xl mx-auto px-6 mb-6">
                    <div className="rounded-xl bg-blue-50 border border-blue-100 px-5 py-4 text-blue-700">
                        {message}
                    </div>
                </div>
            )}

            {/* Loading */}
            {loading ? (
                <div className="max-w-7xl mx-auto px-6 pb-16">

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                        {[1, 2, 3].map((item) => (
                            <div
                                key={item}
                                className="h-96 bg-white rounded-2xl border border-slate-200 animate-pulse"
                            />
                        ))}

                    </div>

                </div>
            ) : (

                /* Events */
                <section className="max-w-7xl mx-auto px-6 pb-16">

                    {events.length === 0 ? (
                        <div className="text-center py-20">

                            <CalendarDays
                                size={48}
                                className="mx-auto text-slate-300"
                            />

                            <h2 className="mt-4 text-xl font-semibold text-slate-700">
                                Aucun événement disponible
                            </h2>

                            <p className="mt-2 text-slate-400">
                                Les prochains événements apparaîtront ici.
                            </p>

                        </div>
                    ) : (

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                            {events.map((event) => (

                                <article
                                    key={event.id}
                                    className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                                >

                                    {/* Card Header */}
                                    <div className="h-36 bg-gradient-to-br from-blue-600 to-blue-700 p-6 relative">

                                        <div className="absolute top-5 right-5">
                                            <span className="px-3 py-1.5 rounded-full bg-white/15 text-white text-xs font-medium backdrop-blur-sm">
                                                BDE Event
                                            </span>
                                        </div>

                                        <div className="absolute bottom-5 left-6">

                                            <div className="w-12 h-12 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center">
                                                <CalendarDays
                                                    size={25}
                                                    className="text-white"
                                                />
                                            </div>

                                        </div>

                                    </div>

                                    {/* Card Content */}
                                    <div className="p-6">

                                        <h2 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                                            {event.title}
                                        </h2>

                                        <p className="mt-2 text-sm text-slate-500 line-clamp-2 min-h-[40px]">
                                            {event.description}
                                        </p>

                                        {/* Infos */}
                                        <div className="mt-5 space-y-3">

                                            <div className="flex items-center gap-3 text-sm text-slate-600">
                                                <CalendarDays
                                                    size={18}
                                                    className="text-blue-600"
                                                />

                                                <span>
                                                    {event.date}
                                                </span>
                                            </div>

                                            <div className="flex items-center gap-3 text-sm text-slate-600">
                                                <Clock
                                                    size={18}
                                                    className="text-blue-600"
                                                />

                                                <span>
                                                    {event.time}
                                                </span>
                                            </div>

                                            <div className="flex items-center gap-3 text-sm text-slate-600">
                                                <MapPin
                                                    size={18}
                                                    className="text-blue-600"
                                                />

                                                <span>
                                                    {event.location}
                                                </span>
                                            </div>

                                            <div className="flex items-center gap-3 text-sm text-slate-600">
                                                <Users
                                                    size={18}
                                                    className="text-blue-600"
                                                />

                                                <span>
                                                    Capacité : {event.capacity}
                                                </span>
                                            </div>

                                        </div>

                                        {/* Divider */}
                                        <div className="border-t border-slate-100 my-5" />

                                        {/* Price + Button */}
                                        <div className="flex items-center justify-between">

                                            <div>
                                                <p className="text-xs text-slate-400">
                                                    Prix
                                                </p>

                                                <div className="flex items-center gap-1.5 mt-1">

                                                    <Banknote
                                                        size={18}
                                                        className="text-emerald-600"
                                                    />

                                                    <span className="text-lg font-bold text-slate-900">
                                                        {event.price} DH
                                                    </span>

                                                </div>
                                            </div>

                                            <button
                                                onClick={() =>
                                                    handleReservation(event.id)
                                                }
                                                disabled={
                                                    reserving === event.id
                                                }
                                                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                            >

                                                {reserving === event.id
                                                    ? "Réservation..."
                                                    : "Réserver"}

                                                <ArrowRight size={17} />

                                            </button>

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

export default Events;