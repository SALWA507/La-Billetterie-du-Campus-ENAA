<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Connexion - BDE Events</title>

    <script src="https://cdn.tailwindcss.com"></script>
</head>

<body class="bg-slate-950 flex items-center justify-center min-h-screen px-4">

<div class="w-full max-w-md bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-3xl shadow-2xl p-8">

    <div class="text-center mb-8">

        <h1 class="text-4xl font-bold bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
            🎓 BDE Events
        </h1>

        <p class="text-slate-400 mt-2">
            Plateforme de gestion des événements
        </p>

    </div>

    <h2 class="text-2xl font-semibold text-white text-center mb-8">
        Se connecter
    </h2>

    @if($errors->any())
        <div class="bg-red-500/20 border border-red-500 text-red-300 px-4 py-3 rounded-xl mb-6">
            {{ $errors->first() }}
        </div>
    @endif

    <form action="{{ url('/login') }}" method="POST">

        @csrf

        <div class="mb-5">

            <label class="block text-slate-300 font-medium mb-2">
                Email
            </label>

            <input
                type="email"
                name="email"
                value="{{ old('email') }}"
                placeholder="Votre email"
                required
                class="w-full bg-slate-800 border border-slate-700 text-white rounded-xl px-4 py-3
                       placeholder:text-slate-500
                       focus:outline-none
                       focus:ring-2
                       focus:ring-violet-500
                       focus:border-violet-500
                       transition">

        </div>

        <div class="mb-8">

            <label class="block text-slate-300 font-medium mb-2">
                Mot de passe
            </label>

            <input
                type="password"
                name="password"
                placeholder="********"
                required
                class="w-full bg-slate-800 border border-slate-700 text-white rounded-xl px-4 py-3
                       placeholder:text-slate-500
                       focus:outline-none
                       focus:ring-2
                       focus:ring-pink-500
                       focus:border-pink-500
                       transition">

        </div>

        <button
            type="submit"
            class="w-full bg-gradient-to-r from-violet-600 to-pink-500
                   hover:from-violet-700 hover:to-pink-600
                   text-white py-3 rounded-xl font-semibold
                   transition-all duration-300 shadow-lg">

            Se connecter

        </button>

    </form>

</div>

</body>
</html>
