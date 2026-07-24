<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Événements</title>

    <script src="https://cdn.tailwindcss.com"></script>
</head>

<body class="bg-gray-100">

<!-- Header -->
<header class="bg-blue-600 text-white shadow">

    <div class="max-w-7xl mx-auto px-8 py-6 flex justify-between items-center">

        <div>
            <h1 class="text-3xl font-bold">
                🎓 BDE Events
            </h1>

            <p class="text-blue-100">
                Liste des événements
            </p>
        </div>

       <div class="flex items-center gap-4">

    <a href="{{ route('tickets.index') }}"
       class="bg-white text-blue-600 hover:bg-gray-100 px-5 py-2 rounded-lg font-semibold">
        🎫 Mes Billets
    </a>

    <form action="{{ route('logout') }}" method="POST">
        @csrf

        <button
            type="submit"
            class="bg-red-600 hover:bg-red-700 px-5 py-2 rounded-lg text-white font-semibold">
            Déconnexion
        </button>
    </form>

</div>

    </div>

</header>

<div class="max-w-7xl mx-auto py-10 px-6">

    {{-- Messages --}}
    @if(session('success'))
        <div class="mb-6 bg-green-100 border border-green-300 text-green-700 px-5 py-4 rounded-xl shadow">
            {{ session('success') }}
        </div>
    @endif

    @if(session('error'))
        <div class="mb-6 bg-red-100 border border-red-300 text-red-700 px-5 py-4 rounded-xl shadow">
            {{ session('error') }}
        </div>
    @endif

    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">

        @forelse($events as $event)

            <div class="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">

                <div class="flex justify-between items-start">

                    <div>

                        <h2 class="text-2xl font-bold text-gray-800">
                            {{ $event->title }}
                        </h2>

                        <p class="text-gray-500 mt-2">
                            {{ $event->description }}
                        </p>

                    </div>

                    <span class="bg-green-100 text-green-700 px-4 py-2 rounded-full font-bold">
                        {{ number_format($event->price, 2) }} DH
                    </span>

                </div>

                <div class="mt-6 space-y-3 text-gray-700">

                    <p>
                        📅 <strong>Date :</strong>
                        {{ $event->date }}
                    </p>

                    <p>
                        🕒 <strong>Heure :</strong>
                        {{ $event->time }}
                    </p>

                    <p>
                        📍 <strong>Lieu :</strong>
                        {{ $event->location }}
                    </p>

                    <p>
                        👥 <strong>Capacité :</strong>
                        {{ $event->capacity }}
                    </p>

                </div>

                <div class="mt-8">

                    <form action="{{ route('reservations.store', $event) }}" method="POST">
                        @csrf

                        <button
                            type="submit"
                            class="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition">
                            S'inscrire
                        </button>

                    </form>

                </div>

            </div>

        @empty

            <div class="col-span-2">

                <div class="bg-white rounded-2xl shadow-lg p-12 text-center">

                    <h2 class="text-2xl font-bold text-gray-700">
                        Aucun événement disponible.
                    </h2>

                </div>

            </div>

        @endforelse

    </div>

</div>

</body>
</html>
