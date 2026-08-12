import { useState } from "react";
import api from "../services/api";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await api.post("/login", {
                email,
                password,
            });

            const { token, user } = response.data;

            localStorage.setItem("token", token);
            localStorage.setItem("user", JSON.stringify(user));

            setMessage(`Bienvenue ${user.name} !`);

            console.log("User:", user);
            console.log("Token:", token);

        } catch (error) {
            console.error(error);

            setMessage(
                error.response?.data?.message ||
                "Erreur de connexion."
            );
        }
    };

    return (
        <div>
            <h1>Connexion BDE Events</h1>

            <form onSubmit={handleLogin}>

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Mot de passe"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button type="submit">
                    Se connecter
                </button>

            </form>

            {message && <p>{message}</p>}
        </div>
    );
}

export default Login;