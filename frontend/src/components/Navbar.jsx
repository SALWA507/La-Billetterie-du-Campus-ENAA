import { Link, useNavigate } from "react-router-dom";

function Navbar() {
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user"));

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");
    };

    return (
        <nav>
            <div>
                <h2>BDE Events</h2>
            </div>

            <div>
                <span>
                    Bonjour {user?.name}
                </span>

                <Link to="/events">
                    Events
                </Link>

                <Link to="/tickets">
                    Mes Tickets
                </Link>

                <button onClick={handleLogout}>
                    Déconnexion
                </button>
            </div>
        </nav>
    );
}

export default Navbar;