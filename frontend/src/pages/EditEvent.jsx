import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, CalendarDays } from "lucide-react";
import api from "../services/api";

function EditEvent() {
    const navigate = useNavigate();
    const { id } = useParams();

    const [form, setForm] = useState({
        title: "",
        description: "",
        date: "",
        time: "",
        location: "",
        price: "",
        capacity: "",
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");

    // Charger l'événement
    useEffect(() => {
        getEvent();
    }, [id]);

    const getEvent = async () => {
        try {
            const response = await api.get(`/events/${id}`);

            console.log("Event:", response.data);

            const event = response.data.event || response.data;

            setForm({
                title: event.title || "",
                description: event.description || "",
                date: event.date || "",
                time: event.time || "",
                location: event.location || "",
                price: event.price || "",
                capacity: event.capacity || "",
            });

        } catch (error) {
            console.error(error);

            setMessage(
                error.response?.data?.message ||
                "Erreur lors du chargement de l'événement."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setSaving(true);

        try {
            await api.put(`/events/${id}`, {
                title: form.title,
                description: form.description,
                date: form.date,
                time: form.time,
                location: form.location,
                price: form.price,
                capacity: form.capacity,
            });

            navigate("/admin/events");

        } catch (error) {
            console.error(error);

            setMessage(
                error.response?.data?.message ||
                "Erreur lors de la modification."
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center">
                <p className="text-slate-500">
                    Chargement de l'événement...
                </p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50">

            {/* Header */}
            <header className="bg-white border-b border-slate-200">
                <div className="max-w-5xl mx-auto px-6 py-5">

                    <button
                        onClick={() => navigate("/admin/events")}
                        className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition"
                    >
                        <ArrowLeft size={18} />
                        Retour aux événements
                    </button>

                </div>
            </header>

            {/* Content */}
            <main className="max-w-3xl mx-auto px-6 py-10">

                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">

                    {/* Title */}
                    <div className="flex items-center gap-4 mb-8">

                        <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                            <CalendarDays size={24} />
                        </div>

                        <div>
                            <h1 className="text-2xl font-bold text-slate-900">
                                Modifier l'événement
                            </h1>

                            <p className="text-sm text-slate-500 mt-1">
                                Modifiez les informations de l'événement.
                            </p>
                        </div>

                    </div>

                    {/* Message */}
                    {message && (
                        <div className="mb-6 rounded-xl bg-red-50 border border-red-100 px-4 py-3 text-red-600">
                            {message}
                        </div>
                    )}

                    {/* Form */}
                    <form
                        onSubmit={handleSubmit}
                        className="space-y-5"
                    >

                        {/* Title */}
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Titre
                            </label>

                            <input
                                type="text"
                                name="title"
                                value={form.title}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 outline-none"
                            />
                        </div>

                        {/* Description */}
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Description
                            </label>

                            <textarea
                                name="description"
                                value={form.description}
                                onChange={handleChange}
                                required
                                rows="4"
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 outline-none"
                            />
                        </div>

                        {/* Date + Time */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    Date
                                </label>

                                <input
                                    type="date"
                                    name="date"
                                    value={form.date}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 outline-none"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    Heure
                                </label>

                                <input
                                    type="time"
                                    name="time"
                                    value={form.time}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 outline-none"
                                />
                            </div>

                        </div>

                        {/* Location */}
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Lieu
                            </label>

                            <input
                                type="text"
                                name="location"
                                value={form.location}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 outline-none"
                            />
                        </div>

                        {/* Price + Capacity */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    Prix (DH)
                                </label>

                                <input
                                    type="number"
                                    name="price"
                                    value={form.price}
                                    onChange={handleChange}
                                    min="0"
                                    step="0.01"
                                    required
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 outline-none"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    Capacité
                                </label>

                                <input
                                    type="number"
                                    name="capacity"
                                    value={form.capacity}
                                    onChange={handleChange}
                                    min="1"
                                    required
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 outline-none"
                                />
                            </div>

                        </div>

                        {/* Buttons */}
                        <div className="flex gap-4 pt-4">

                            <button
                                type="button"
                                onClick={() => navigate("/admin/events")}
                                className="flex-1 px-5 py-3 rounded-xl border border-slate-200 text-slate-600 font-semibold hover:bg-slate-50 transition"
                            >
                                Annuler
                            </button>

                            <button
                                type="submit"
                                disabled={saving}
                                className="flex-1 px-5 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:opacity-60 transition"
                            >
                                {saving
                                    ? "Modification..."
                                    : "Enregistrer les modifications"}
                            </button>

                        </div>

                    </form>

                </div>

            </main>
        </div>
    );
}

export default EditEvent;