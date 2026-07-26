<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Gestion des événements</title>

    <script src="https://cdn.tailwindcss.com"></script>
</head>

<body class="bg-slate-950 text-white">

<header class="bg-gradient-to-r from-violet-900 via-slate-900 to-pink-900 border-b border-violet-700 shadow-xl">
    <div class="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

        <div>
            <h1 class="text-3xl font-bold bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
                🎓 BDE Events
            </h1>

            <p class="text-slate-400 mt-1">
                Tableau de bord des événements
            </p>
        </div>

        <a href="{{ route('events.create') }}"
           class="bg-gradient-to-r from-violet-600 to-pink-500 hover:scale-105 hover:shadow-lg hover:shadow-pink-500/30 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300">
            + Créer un événement
        </a>

    </div>
</header>

<div class="max-w-7xl mx-auto py-10 px-6">

    @if(session('success'))
    <div class="bg-violet-500/20 border border-violet-500 text-violet-300 p-4 rounded-xl mb-8 shadow">
        {{ session('success') }}
    </div>
    @endif

    <h2 class="text-4xl font-bold text-white mb-8">
        Liste des événements
    </h2>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">

        @forelse($events as $event)

       <div class="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-2xl shadow-xl">
            <div class="p-6">

                <div class="flex justify-between items-start">

                    <div>

                        <h3 class="text-2xl font-bold text-white">
                            {{ $event->title }}
                        </h3>

                        <p class="text-slate-400 mt-2">
                            {{ $event->description }}
                        </p>

                    </div>

                    <span class="bg-gradient-to-r from-violet-600 to-pink-500 text-white px-4 py-2 rounded-full font-bold shadow">
                        {{ number_format($event->price, 2) }} DH
                    </span>

                </div>

                <hr class="my-5 border-slate-700">

                <div class="space-y-4">

                    <div class="flex justify-between">
                        <span class="text-slate-400"> Date</span>
                        <span class="font-semibold text-white">{{ $event->date }}</span>
                    </div>

                    <div class="flex justify-between">
    <span class="text-slate-400"> Heure</span>
    <span class="font-semibold text-white">{{ $event->time }}</span>
</div>

<div class="flex justify-between">
    <span class="text-slate-400"> Lieu</span>
    <span class="font-semibold text-white">{{ $event->location }}</span>
</div>

<div class="flex justify-between">
    <span class="text-slate-400"> Capacité</span>
    <span class="font-semibold text-white">{{ $event->capacity }} places</span>
</div>

<div class="flex justify-between">
    <span class="text-slate-400">Réservations</span>
    <span class="font-semibold text-white">
        {{ $event->reservations_count }}
    </span>
</div>

<div class="flex justify-between">
    <span class="text-pink-400 font-bold">
        Places restantes
    </span>

    <span class="font-bold text-pink-400">
        {{ $event->capacity - $event->reservations_count }}
    </span>
</div>

</div>

<div class="mt-8 text-right">

    @if(($event->capacity - $event->reservations_count) > 0)

        <span class="inline-block bg-gradient-to-r from-violet-600 to-pink-500 text-white px-5 py-2 rounded-full font-semibold shadow-lg">
            Places disponibles
        </span>

    @else


        <span class="inline-block bg-gradient-to-r from-violet-600 to-pink-500 text-white px-5 py-2 rounded-full font-semibold shadow-lg">
             Complet
        </span>

    @endif

</div>
<div class="mt-6 flex gap-3">

    <!-- Modifier -->
    <a href="{{ route('events.edit', $event) }}"
       class="flex-1 text-center bg-gradient-to-r from-violet-600 to-pink-600 hover:opacity-90 text-white py-3 rounded-xl font-semibold transition">
        ✏ Modifier
    </a>

    <!-- Supprimer -->
    <form action="{{ route('events.destroy', $event) }}" method="POST" class="flex-1">
        @csrf
        @method('DELETE')

        <button
            onclick="return confirm('Voulez-vous vraiment supprimer cet événement ?')"
            class="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-semibold transition">
            🗑 Supprimer
        </button>
    </form>

</div>

</div>

</div>

@empty

<div class="col-span-2 bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-2xl shadow-xl py-16 text-center">

    <h2 class="text-3xl font-bold text-white">
        Aucun événement disponible
    </h2>

    <p class="text-slate-400 mt-3">
        Cliquez sur le bouton ci-dessous pour créer votre premier événement.
    </p>

    <a href="{{ route('events.create') }}"
       class="inline-block mt-8 bg-gradient-to-r from-violet-600 to-pink-500 hover:scale-105 hover:shadow-lg hover:shadow-pink-500/30 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300">
        + Créer un événement
    </a>

</div>

@endforelse

</div>

</div>

</body>
</html>
