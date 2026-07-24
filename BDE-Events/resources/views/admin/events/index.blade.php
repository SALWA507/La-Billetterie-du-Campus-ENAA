<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Gestion des événements</title>

    <script src="https://cdn.tailwindcss.com"></script>
</head>

<body class="bg-gray-100">

<!-- Header -->
<header class="bg-white shadow-md">
    <div class="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

        <div>
            <h1 class="text-3xl font-bold text-green-700">
                🎓 BDE Events
            </h1>

            <p class="text-gray-500 mt-1">
                Tableau de bord des événements
            </p>
        </div>

        <a href="{{ route('events.create') }}"
           class="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition">
            + Créer un événement
        </a>

    </div>
</header>

<div class="max-w-7xl mx-auto py-10 px-6">

    @if(session('success'))
        <div class="bg-green-100 border border-green-300 text-green-700 p-4 rounded-lg mb-8">
            {{ session('success') }}
        </div>
    @endif

    <h2 class="text-4xl font-bold text-gray-800 mb-8">
        Liste des événements
    </h2>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">

        @forelse($events as $event)

        <div class="bg-white rounded-2xl shadow-lg hover:shadow-xl transition duration-300">

            <div class="p-6">

                <div class="flex justify-between items-start">

                    <div>

                        <h3 class="text-2xl font-bold text-gray-800">
                            {{ $event->title }}
                        </h3>

                        <p class="text-gray-500 mt-2">
                            {{ $event->description }}
                        </p>

                    </div>

                    <span class="bg-green-100 text-green-700 px-4 py-2 rounded-full font-bold">
                        {{ number_format($event->price, 2) }} DH
                    </span>

                </div>

                <hr class="my-5">

                <div class="space-y-4">

                    <div class="flex justify-between">
                        <span class="text-gray-500">📅 Date</span>
                        <span class="font-semibold">{{ $event->date }}</span>
                    </div>

                    <div class="flex justify-between">
                        <span class="text-gray-500">🕒 Heure</span>
                        <span class="font-semibold">{{ $event->time }}</span>
                    </div>

                    <div class="flex justify-between">
                        <span class="text-gray-500">📍 Lieu</span>
                        <span class="font-semibold">{{ $event->location }}</span>
                    </div>

                    <div class="flex justify-between">
                        <span class="text-gray-500">👥 Capacité</span>
                        <span class="font-semibold">{{ $event->capacity }} places</span>
                    </div>

                    <div class="flex justify-between">
                        <span class="text-gray-500">🎟 Réservations</span>
                        <span class="font-semibold">
                            {{ $event->reservations_count }}
                        </span>
                    </div>

                    <div class="flex justify-between">
                        <span class="text-green-600 font-bold">
                            ✅ Places restantes
                        </span>

                        <span class="font-bold text-green-600">
                            {{ $event->capacity - $event->reservations_count }}
                        </span>
                    </div>

                </div>

                <div class="mt-6 text-right">

                    @if(($event->capacity - $event->reservations_count) > 0)

                        <span class="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-lg font-semibold">
                            🟢 Places disponibles
                        </span>

                    @else

                        <span class="inline-block bg-red-100 text-red-700 px-4 py-2 rounded-lg font-semibold">
                            🔴 Complet
                        </span>

                    @endif

                </div>

            </div>

        </div>

        @empty

        <div class="col-span-2 bg-white rounded-2xl shadow-lg py-16 text-center">

            <h2 class="text-3xl font-bold text-gray-700">
                Aucun événement disponible
            </h2>

            <p class="text-gray-500 mt-3">
                Cliquez sur le bouton ci-dessous pour créer votre premier événement.
            </p>

            <a href="{{ route('events.create') }}"
               class="inline-block mt-8 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold">
                + Créer un événement
            </a>

        </div>

        @endforelse

    </div>

</div>

</body>
</html>
