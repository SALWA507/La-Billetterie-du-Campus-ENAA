<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mes Billets</title>

    <script src="https://cdn.tailwindcss.com"></script>
</head>

<body class="bg-slate-950 text-white">

<header class="bg-slate-900 border-b border-slate-800 shadow-lg">

    <div class="max-w-7xl mx-auto flex justify-between items-center px-8 py-6">

        <div>

            <h1 class="text-3xl font-bold bg-gradient-to-r from-violet-500 to-pink-500 bg-clip-text text-transparent">
                 Mes Billets
            </h1>

            <p class="text-slate-400 mt-1">
                Retrouvez toutes vos réservations
            </p>

        </div>

        <a href="{{ route('student.events') }}"
           class="bg-gradient-to-r from-violet-600 to-pink-600 hover:opacity-90 text-white px-5 py-3 rounded-xl font-semibold transition">
            ← Retour
        </a>

    </div>

</header>

<div class="max-w-6xl mx-auto py-10 px-6">

    @forelse($reservations as $reservation)

    <div class="bg-slate-900 border border-slate-800 rounded-3xl shadow-xl mb-8 overflow-hidden">

        <div class="bg-gradient-to-r from-violet-600 to-pink-600 px-6 py-5">

            <div class="flex justify-between items-center">

                <h2 class="text-2xl font-bold text-white">
                    {{ $reservation->event->title }}
                </h2>

                <span class="bg-white/20 px-4 py-2 rounded-full font-bold">
                    Billet
                </span>

            </div>

        </div>



        <div class="p-6">

            <div class="space-y-5">

                <div class="flex justify-between border-b border-slate-800 pb-3">
                    <span class="text-slate-400">Étudiant</span>
                    <span class="font-semibold text-white">
                        {{ $reservation->user->name }}
                    </span>
                </div>

                <div class="flex justify-between border-b border-slate-800 pb-3">
                    <span class="text-slate-400"> Date</span>
                    <span class="font-semibold text-white">
                        {{ $reservation->event->date }}
                    </span>
                </div>

                <div class="flex justify-between border-b border-slate-800 pb-3">
                    <span class="text-slate-400"> Heure</span>
                    <span class="font-semibold text-white">
                        {{ $reservation->event->time }}
                    </span>
                </div>

                <div class="flex justify-between border-b border-slate-800 pb-3">
                    <span class="text-slate-400"> Lieu</span>
                    <span class="font-semibold text-white">
                        {{ $reservation->event->location }}
                    </span>
                </div>

                <div class="flex justify-between pb-2">
                    <span class="text-slate-400"> Prix</span>
                    <span class="font-semibold text-white">
                        {{ number_format($reservation->event->price,2) }} DH
                    </span>
                </div>

            </div>



            <div class="mt-8 bg-slate-800 border border-violet-500 rounded-2xl p-6 text-center">
                <form action="{{ route('reservations.destroy', $reservation) }}"
      method="POST"
      class="mt-6">

    @csrf
    @method('DELETE')

    <button
        onclick="return confirm('Voulez-vous vraiment annuler cette réservation ?')"
        class="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-semibold transition">
        ❌ Annuler la réservation
    </button>

</form>

                <p class="text-violet-300 uppercase tracking-widest text-sm">
                    Numéro de réservation
                </p>

                <h3 class="text-3xl font-extrabold text-white mt-3 tracking-wider">
                    {{ $reservation->reservation_number }}
                </h3>

            </div>

        </div>

    </div>

    @empty

    <div class="bg-slate-900 border border-slate-800 rounded-3xl py-16 text-center">

        <h2 class="text-3xl font-bold text-white">
            Aucun billet trouvé
        </h2>

        <p class="text-slate-400 mt-3">
            Vous n'avez encore réservé aucun événement.
        </p>

        <a href="{{ route('student.events') }}"
           class="inline-block mt-8 bg-gradient-to-r from-violet-600 to-pink-600 hover:opacity-90 text-white px-8 py-3 rounded-xl font-semibold transition">
            Voir les événements
        </a>

    </div>

    @endforelse

</div>

</body>
</html>
