<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Événements</title>

    <script src="https://cdn.tailwindcss.com"></script>
</head>

<body class="bg-slate-950 text-white">

<header class="bg-slate-900 border-b border-slate-800 shadow-lg">

    <div class="max-w-7xl mx-auto px-8 py-6 flex justify-between items-center">

        <div>
            <h1 class="text-3xl font-bold bg-gradient-to-r from-violet-500 to-pink-500 bg-clip-text text-transparent">
                🎓 BDE Events
            </h1>

            <p class="text-slate-400">
                Liste des événements
            </p>
        </div>

        <div class="flex items-center gap-4">

            <a href="{{ route('tickets.index') }}"
               class="bg-gradient-to-r from-violet-600 to-pink-600 text-white hover:opacity-90 px-5 py-2 rounded-xl font-semibold transition">
                Mes Billets
            </a>

            <form action="{{ route('logout') }}" method="POST">
                @csrf

                <button
                    type="submit"
                    class="bg-red-600 hover:bg-red-700 px-5 py-2 rounded-xl text-white font-semibold transition">
                    Déconnexion
                </button>

            </form>

        </div>

    </div>

</header>

<div class="max-w-7xl mx-auto py-10 px-6">

    @if(session('success'))
        <div class="mb-6 bg-emerald-500/20 border border-emerald-500 text-emerald-300 px-5 py-4 rounded-xl">
            {{ session('success') }}
        </div>
    @endif

    @if(session('error'))
        <div class="mb-6 bg-red-500/20 border border-red-500 text-red-300 px-5 py-4 rounded-xl">
            {{ session('error') }}
        </div>
    @endif

    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">

        @forelse($events as $event)

        <div class="bg-slate-900 border border-slate-800 rounded-3xl shadow-xl p-6">

            <div class="flex justify-between items-start">

                <div>

                    <h2 class="text-2xl font-bold text-white">
                        {{ $event->title }}
                    </h2>

                    <p class="text-slate-400 mt-2">
                        {{ $event->description }}
                    </p>

                </div>

                <span class="bg-gradient-to-r from-violet-600 to-pink-600 text-white px-4 py-2 rounded-full font-bold">
                    {{ number_format($event->price,2) }} DH
                </span>

            </div>

            <hr class="my-5 border-slate-700">

            <div class="space-y-4">

                <div class="flex justify-between">
                    <span class="text-slate-400"> Date</span>
                    <span>{{ $event->date }}</span>
                </div>

                <div class="flex justify-between">
                    <span class="text-slate-400">Heure</span>
                    <span>{{ $event->time }}</span>
                </div>

                <div class="flex justify-between">
                    <span class="text-slate-400"> Lieu</span>
                    <span>{{ $event->location }}</span>
                </div>

                <div class="flex justify-between">
                    <span class="text-slate-400"> Capacité</span>
                    <span>{{ $event->capacity }}</span>
                </div>

            </div>

            <div class="mt-8">

                <form action="{{ route('reservations.store', $event) }}" method="POST">
                    @csrf

                    <button
                        type="submit"
                        class="w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r from-violet-600 to-pink-600 hover:opacity-90 transition">
                         S'inscrire
                    </button>

                </form>

            </div>

        </div>

        @empty

        <div class="col-span-2">

            <div class="bg-slate-900 border border-slate-800 rounded-3xl py-16 text-center">

                <h2 class="text-3xl font-bold text-white">
                    Aucun événement disponible
                </h2>

                <p class="text-slate-400 mt-3">
                    Revenez plus tard.
                </p>

            </div>

        </div>

        @endforelse

    </div>

</div>

</body>
</html>
