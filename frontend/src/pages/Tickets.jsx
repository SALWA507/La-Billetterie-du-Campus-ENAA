import { useEffect, useState } from "react";
import api from "../services/api";

function Tickets() {
    const [tickets, setTickets] = useState([]);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getTickets();
    }, []);

    const getTickets = async () => {
        try {
            const response = await api.get("/user/tickets");

            setTickets(response.data.tickets || []);
        } catch (error) {
            console.error(error);

            setMessage(
                error.response?.data?.message ||
                "Impossible de récupérer vos tickets."
            );
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <h2>Chargement des tickets...</h2>;
    }

    return (
        <div>
            <h1>🎟️ Mes Tickets</h1>

            {message && <p>{message}</p>}

            {tickets.length === 0 ? (
                <p>Vous n'avez aucun ticket.</p>
            ) : (
                tickets.map((ticket) => (
                    <div key={ticket.id}>

                        <h2>🎟️ Ticket</h2>

                        <p>
                            <strong>Code :</strong>{" "}
                            {ticket.ticket_code}
                        </p>

                        <p>
                            <strong>Réservation :</strong>{" "}
                            {ticket.reservation_id}
                        </p>

                        <p>
                            <strong>Événement :</strong>{" "}
                            {ticket.event?.title || "Événement"}
                        </p>

                        <hr />

                    </div>
                ))
            )}
        </div>
    );
}

export default Tickets;