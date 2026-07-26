<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard Admin</title>

    <script src="https://cdn.tailwindcss.com"></script>
</head>

<body class="bg-slate-950 text-white">

<header class="bg-gradient-to-r from-violet-900 via-slate-900 to-pink-900 border-b border-violet-700 shadow-xl">

    <div class="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

        <div>

            <h1 class="text-4xl font-bold bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
                🎓 Dashboard Admin
            </h1>

            <p class="text-slate-400 mt-2">
                Bienvenue dans l'espace d'administration
            </p>

        </div>

        <div class="flex gap-4">

            <a href="{{ route('events.index') }}"
               class="bg-gradient-to-r from-violet-600 to-pink-500 hover:from-violet-700 hover:to-pink-600 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg">
                 Gérer les événements
            </a>

            <form action="{{ route('logout') }}" method="POST">
                @csrf

                <button
                    type="submit"
                    class="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg">
                     Déconnexion
                </button>

            </form>

        </div>

    </div>

</header>

<div class="max-w-7xl mx-auto py-12 px-6">

    <div class="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-3xl shadow-2xl p-10">

        <h2 class="text-3xl font-bold text-white mb-4">
            Tableau de bord
        </h2>

       <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">

    <div class="bg-slate-800 border border-violet-700 rounded-2xl p-6">
        <p class="text-slate-400"> Événements</p>
        <h2 class="text-5xl font-bold text-violet-400 mt-4">
            {{ $eventsCount }}
        </h2>
    </div>

    <div class="bg-slate-800 border border-pink-700 rounded-2xl p-6">
        <p class="text-slate-400">Réservations</p>
        <h2 class="text-5xl font-bold text-pink-400 mt-4">
            {{ $reservationsCount }}
        </h2>
    </div>

    <div class="bg-slate-800 border border-fuchsia-700 rounded-2xl p-6">
        <p class="text-slate-400"> Étudiants</p>
        <h2 class="text-5xl font-bold text-fuchsia-400 mt-4">
            {{ $studentsCount }}
        </h2>
    </div>

</div>
 </div>
