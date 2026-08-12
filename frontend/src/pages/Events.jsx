import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

function Events() {
    const [events, setEvents] = useState([]);
    const [message, setMessage] = useState("");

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
        }
    };

    const handleReservation = async (eventId) => {
        try {
            const response = await api.post(
                `/events/${eventId}/reservations`
            );

            setMessage(response.data.message);

            getEvents();

        } catch (error) {
            console.error(error);

            setMessage(
                error.response?.data?.message ||
                "Erreur lors de la réservation."
            );
        }
    };

    return (
        <>
            <Navbar />

            <div>
                <h1>Événements BDE</h1>

                {message && <p>{message}</p>}

                {events.map((event) => (
                    <div key={event.id}>

                        <h2>{event.title}</h2>

                        <p>{event.description}</p>

                        <p>
                            📅 {event.date} — {event.time}
                        </p>

                        <p>
                            📍 {event.location}
                        </p>

                        <p>
                            💰 {event.price} DH
                        </p>

                        <p>
                            👥 Capacité : {event.capacity}
                        </p>

                        <button
                            onClick={() => handleReservation(event.id)}
                        >
                            Réserver
                        </button>

                        <hr />

                    </div>
                ))}
            </div>
        </>
    );
}

export default Events;