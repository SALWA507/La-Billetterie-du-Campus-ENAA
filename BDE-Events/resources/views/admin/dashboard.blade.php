<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard Admin</title>

    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-100">

<!-- Header -->
<header class="bg-blue-600 shadow-lg">
    <div class="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

        <div>
            <h1 class="text-3xl font-bold text-white">
                🎓 Dashboard Admin
            </h1>
            <p class="text-blue-100">
                Bienvenue dans l'espace d'administration
            </p>
        </div>

        <div class="flex gap-4">

            <a href="{{ route('events.index') }}"
               class="bg-white text-blue-600 px-5 py-2 rounded-lg font-semibold hover:bg-gray-100">
                Gérer les événements
            </a>

            <form action="{{ route('logout') }}" method="POST">
                @csrf

                <button
                    type="submit"
                    class="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg font-semibold">
                    Déconnexion
                </button>

            </form>

        </div>

    </div>
</header>

<!-- Contenu -->
<div class="max-w-7xl mx-auto mt-10">

    <div class="bg-white rounded-xl shadow-lg p-8">

        <h2 class="text-2xl font-bold text-gray-800">
            Tableau de bord
        </h2>

        <p class="text-gray-600 mt-3">
            Depuis cet espace, vous pouvez gérer les événements du BDE,
            consulter la liste des événements et en créer de nouveaux.
        </p>

    </div>

</div>

</body>
</html>
