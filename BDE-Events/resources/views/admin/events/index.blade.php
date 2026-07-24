<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Gestion des événements</title>

    <script src="https://cdn.tailwindcss.com"></script>
</head>

<body class="bg-slate-950 text-white">


<header class="bg-slate-900/95 backdrop-blur-md border-b border-slate-800 shadow-lg">
    <div class="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

        <div>
            <h1 class="text-3xl font-bold text-orange-500">
                🎓 BDE Events
            </h1>

           <p class="text-slate-400 mt-1">
                Tableau de bord des événements
            </p>
        </div>

        <a href="{{ route('events.create') }}"
           class="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-semibold transition duration-300">
            + Créer un événement
        </a>

    </div>
</header>

<div class="max-w-7xl mx-auto py-10 px-6">

    @if(session('success'))
    <div class="bg-emerald-500/20 border border-emerald-500 text-emerald-300 p-4 rounded-xl mb-8 shadow">
        {{ session('success') }}
    </div>
@endif

    <h2 class="text-4xl font-bold text-white mb-8">
        Liste des événements
    </h2>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">

        @forelse($events as $event)

       <div class="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl hover:shadow-orange-500/30 hover:-translate-y-2 transition-all duration-300">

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

                    <span class="bg-gradient-to-r from-orange-500 to-amber-500 text-white px-4 py-2 rounded-full font-bold shadow">
     {{ number_format($event->price, 2) }} DH
</span>
                </div>

                <hr class="my-5 border-slate-700">

                <div class="space-y-4">

                    <div class="flex justify-between">
                        <span class="text-slate-400">📅 Date</span>
                       <span class="font-semibold text-white">{{ $event->date }}</span>
                    </div>

                    <div class="flex justify-between">
                        <span class="text-slate-400">🕒 Heure</span>
                        <span class="font-semibold text-white">{{ $event->time }}</span>
                    </div>

                    <div class="flex justify-between">
                        <span class="text-slate-400">📍 Lieu</span>
                        <span class="font-semibold text-white">{{ $event->location }}</span>
                    </div>

                    <div class="flex justify-between">
                        <span class="text-slate-400">👥 Capacité</span>
                        <span class="font-semibold text-white">{{ $event->capacity }} places</span>
                    </div>

                    <div class="flex justify-between">
                        <span class="text-slate-400">🎟 Réservations</span>
                        <span class="font-semibold text-white">
                            {{ $event->reservations_count }}
                        </span>
                    </div>

                    <div class="flex justify-between">
                       <span class="text-orange-400 font-bold">
     Places restantes
</span>

<span class="font-bold text-orange-400">
    {{ $event->capacity - $event->reservations_count }}
</span>
                    </div>

                </div>

                <div class="mt-6 text-right">

                    @if(($event->capacity - $event->reservations_count) > 0)

                     <span class="inline-block bg-gradient-to-r from-orange-500 to-amber-500 text-white px-4 py-2 rounded-full font-semibold shadow">
     Places disponibles
</span>
                    @else


            <span class="inline-block bg-gradient-to-r from-orange-500 to-amber-500 text-white px-4 py-2 rounded-full font-semibold shadow">
    complete
        </span>
                    @endif

                </div>

            </div>

        </div>

        @empty

       <div class="col-span-2 bg-slate-900 border border-slate-800 rounded-2xl shadow-xl py-16 text-center">

            <h2 class="text-3xl font-bold text-white">
                Aucun événement disponible
            </h2>

            <p class="text-slate-400 mt-3">
                Cliquez sur le bouton ci-dessous pour créer votre premier événement.
            </p>

           <a href="{{ route('events.create') }}"
   class="inline-block mt-8 bg-gradient-to-r from-orange-500 to-amber-500 hover:scale-105 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg">
                + Créer un événement
            </a>

        </div>

        @endforelse

    </div>

</div>

</body>
</html>
