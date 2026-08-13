import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, LogIn, Ticket } from "lucide-react";
import api from "../services/api";

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        setMessage("");
        setLoading(true);

        try {
            const response = await api.post("/login", {
                email,
                password,
            });

           const { token, user } = response.data;

localStorage.setItem("token", token);
localStorage.setItem("user", JSON.stringify(user));

console.log("User:", user);
console.log("Token:", token);

if (user.role === "admin") {
    window.location.href = "/admin/dashboard";
} else {
    window.location.href = "/events";
}
        } catch (error) {
            console.error(error);

            setMessage(
                error.response?.data?.message ||
                "Email ou mot de passe incorrect."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center px-6">

            <div className="w-full max-w-md">

                {/* Logo / Header */}
                <div className="text-center mb-8">

                    <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-200">
                        <Ticket
                            size={32}
                            className="text-white"
                        />
                    </div>

                    <h1 className="mt-5 text-3xl font-bold text-slate-900">
                        BDE<span className="text-blue-600">Events</span>
                    </h1>

                    <p className="mt-2 text-slate-500">
                        La billetterie du campus ENAA
                    </p>

                </div>

                {/* Login Card */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-xl shadow-slate-200/50 p-8">

                    <div className="mb-7">

                        <h2 className="text-2xl font-bold text-slate-900">
                            Connexion
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            Connectez-vous pour accéder aux événements.
                        </p>

                    </div>

                    <form
                        onSubmit={handleLogin}
                        className="space-y-5"
                    >

                        {/* Email */}
                        <div>

                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Adresse email
                            </label>

                            <div className="relative">

                                <Mail
                                    size={19}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                />

                                <input
                                    type="email"
                                    placeholder="exemple@email.com"
                                    value={email}
                                    onChange={(e) =>
                                        setEmail(e.target.value)
                                    }
                                    required
                                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition"
                                />

                            </div>

                        </div>

                        {/* Password */}
                        <div>

                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Mot de passe
                            </label>

                            <div className="relative">

                                <Lock
                                    size={19}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                />

                                <input
                                    type="password"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(e.target.value)
                                    }
                                    required
                                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition"
                                />

                            </div>

                        </div>

                        {/* Error message */}
                        {message && (
                            <div className="rounded-xl bg-red-50 border border-red-100 px-4 py-3 text-sm text-red-600">
                                {message}
                            </div>
                        )}

                        {/* Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-blue-200 transition-all"
                        >

                            {loading ? (
                                "Connexion..."
                            ) : (
                                <>
                                    <LogIn size={19} />
                                    Se connecter
                                </>
                            )}

                        </button>

                    </form>

                </div>

                {/* Footer */}
                <p className="text-center text-xs text-slate-400 mt-6">
                    © 2026 BDE Events · Campus ENAA
                </p>

            </div>

        </div>
    );
}

export default Login;