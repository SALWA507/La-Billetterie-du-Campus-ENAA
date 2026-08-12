import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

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

    if (loading) {
        return <h2>Chargement des tickets...</h2>;
    }

    return (
        <>
            <Navbar />

            <div>
                <h1>🎟️ Mes Tickets</h1>

                {message && <p>{message}</p>}

                {tickets.length === 0 ? (
                    <p>Vous n'avez aucun ticket.</p>
                ) : (
                    tickets.map((ticket) => (
                        <div key={ticket.id}>

                            <h2>🎟️ {ticket.ticket_code}</h2>

                            <p>
                                Réservation : {ticket.reservation_id}
                            </p>

                            <p>
                                Événement :{" "}
                                {ticket.event?.title || "Non disponible"}
                            </p>

                            <p>
                                Date :{" "}
                                {ticket.event?.date || "Non disponible"}
                            </p>

                            <p>
                                Lieu :{" "}
                                {ticket.event?.location || "Non disponible"}
                            </p>

                            <hr />

                        </div>
                    ))
                )}
            </div>
        </>
    );
}

export default Tickets;