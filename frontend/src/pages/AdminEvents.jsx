import { useEffect, useState } from "react";
import {
    CalendarDays,
    MapPin,
    Clock,
    Users,
    Pencil,
    Trash2,
    Plus,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function AdminEvents() {
    const navigate = useNavigate();

    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    useEffect(() => {
        getEvents();
    }, []);

    const getEvents = async () => {
        try {
            const response = await api.get("/events");

            console.log("Admin events:", response.data);

            setEvents(response.data.events || response.data);
        } catch (error) {
            console.error(error);

            setMessage(
                error.response?.data?.message ||
                "Erreur lors du chargement des événements."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (eventId) => {
        const confirmDelete = window.confirm(
            "Voulez-vous vraiment supprimer cet événement ?"
        );

        if (!confirmDelete) {
            return;
        }

        try {
            await api.delete(`/events/${eventId}`);

            setMessage("Événement supprimé avec succès.");

            getEvents();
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
                    Chargement des événements...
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
                            Gestion des événements
                        </p>
                    </div>

                    <button
                        onClick={() => navigate("/admin/dashboard")}
                        className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition"
                    >
                        Dashboard
                    </button>

                </div>
            </header>

            {/* Content */}
            <main className="max-w-7xl mx-auto px-6 py-10">

                {/* Title */}
                <div className="flex items-center justify-between mb-8">

                    <div>
                        <h2 className="text-3xl font-bold text-slate-900">
                            Événements
                        </h2>

                        <p className="text-slate-500 mt-2">
                            Gérez les événements du campus.
                        </p>
                    </div>

                    <button
                        onClick={() => navigate("/admin/events/create")}
                        className="flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition shadow-lg shadow-blue-200"
                    >
                        <Plus size={19} />
                        Créer un événement
                    </button>

                </div>

                {/* Message */}
                {message && (
                    <div className="mb-6 rounded-xl bg-blue-50 border border-blue-100 px-4 py-3 text-blue-700">
                        {message}
                    </div>
                )}

                {/* Empty */}
                {events.length === 0 ? (
                    <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
                        <CalendarDays
                            size={45}
                            className="mx-auto text-slate-300"
                        />

                        <h3 className="mt-4 text-lg font-semibold text-slate-800">
                            Aucun événement
                        </h3>

                        <p className="text-slate-500 mt-1">
                            Aucun événement n'a été trouvé.
                        </p>
                    </div>
                ) : (

                    /* Events */
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

                        {events.map((event) => (

                            <div
                                key={event.id}
                                className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition"
                            >

                                {/* Card header */}
                                <div className="p-6">

                                    <div className="flex items-start justify-between gap-4">

                                        <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                                            <CalendarDays size={22} />
                                        </div>

                                        <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-medium">
                                            ID #{event.id}
                                        </span>

                                    </div>

                                    <h3 className="text-xl font-bold text-slate-900 mt-5">
                                        {event.title}
                                    </h3>

                                    <p className="text-sm text-slate-500 mt-2 line-clamp-3">
                                        {event.description}
                                    </p>

                                </div>

                                {/* Infos */}
                                <div className="px-6 pb-5 space-y-3">

                                    <div className="flex items-center gap-3 text-sm text-slate-600">
                                        <CalendarDays
                                            size={17}
                                            className="text-blue-500"
                                        />
                                        <span>{event.date}</span>
                                    </div>

                                    <div className="flex items-center gap-3 text-sm text-slate-600">
                                        <Clock
                                            size={17}
                                            className="text-blue-500"
                                        />
                                        <span>{event.time}</span>
                                    </div>

                                    <div className="flex items-center gap-3 text-sm text-slate-600">
                                        <MapPin
                                            size={17}
                                            className="text-blue-500"
                                        />
                                        <span>{event.location}</span>
                                    </div>

                                    <div className="flex items-center gap-3 text-sm text-slate-600">
                                        <Users
                                            size={17}
                                            className="text-blue-500"
                                        />
                                        <span>
                                            Capacité : {event.capacity}
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between pt-2">

                                        <span className="text-lg font-bold text-blue-600">
                                            {event.price} DH
                                        </span>

                                    </div>

                                </div>

                                {/* Actions */}
                                <div className="border-t border-slate-100 p-4 flex gap-3">

                                    <button
                                        onClick={() =>
                                            navigate(
                                                `/admin/events/${event.id}/edit`
                                            )
                                        }
                                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-50 text-blue-600 font-medium hover:bg-blue-100 transition"
                                    >
                                        <Pencil size={17} />
                                        Modifier
                                    </button>

                                    <button
                                        onClick={() =>
                                            handleDelete(event.id)
                                        }
                                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-red-50 text-red-600 font-medium hover:bg-red-100 transition"
                                    >
                                        <Trash2 size={17} />
                                        Supprimer
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>
                )}

            </main>
        </div>
    );
}

export default AdminEvents;