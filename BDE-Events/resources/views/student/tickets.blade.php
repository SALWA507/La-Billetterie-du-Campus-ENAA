<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mes Billets</title>

    <script src="https://cdn.tailwindcss.com"></script>
</head>

<body class="bg-gray-100">

<header class="bg-blue-600 text-white shadow">

    <div class="max-w-7xl mx-auto flex justify-between items-center px-8 py-6">

        <div>

            <h1 class="text-3xl font-bold">
                🎫 Mes Billets
            </h1>

            <p class="text-blue-100">
                Retrouvez toutes vos réservations
            </p>

        </div>

        <a href="{{ route('student.events') }}"
           class="bg-white text-blue-600 px-5 py-2 rounded-lg font-semibold hover:bg-gray-100">
            ← Retour aux événements
        </a>

    </div>

</header>

<div class="max-w-6xl mx-auto py-10 px-6">

    @forelse($reservations as $reservation)

    <div class="bg-white rounded-2xl shadow-lg mb-8 overflow-hidden">

        <div class="bg-blue-600 text-white px-6 py-4">

            <h2 class="text-2xl font-bold">
                {{ $reservation->event->title }}
            </h2>

        </div>

        <div class="p-6 space-y-4">

            <div class="flex justify-between">
                <span>👤 Étudiant</span>
                <span class="font-semibold">
                    {{ $reservation->user->name }}
                </span>
            </div>

            <div class="flex justify-between">
                <span>📅 Date</span>
                <span class="font-semibold">
                    {{ $reservation->event->date }}
                </span>
            </div>

            <div class="flex justify-between">
                <span>🕒 Heure</span>
                <span class="font-semibold">
                    {{ $reservation->event->time }}
                </span>
            </div>

            <div class="flex justify-between">
                <span>📍 Lieu</span>
                <span class="font-semibold">
                    {{ $reservation->event->location }}
                </span>
            </div>

            <hr>

            <div class="bg-green-100 rounded-xl p-4 text-center">

                <p class="text-green-700 font-bold">
                    Numéro de réservation
                </p>

                <h3 class="text-2xl font-bold text-green-800 mt-2">
                    {{ $reservation->reservation_number }}
                </h3>

            </div>

        </div>

    </div>

    @empty

    <div class="bg-white rounded-2xl shadow-lg p-12 text-center">

        <h2 class="text-3xl font-bold text-gray-700">
            Aucun billet trouvé
        </h2>

        <p class="text-gray-500 mt-3">
            Vous n'avez encore réservé aucun événement.
        </p>

    </div>

    @endforelse

</div>

</body>
</html>
