<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Créer un événement</title>

    <script src="https://cdn.tailwindcss.com"></script>
</head>

<body class="bg-slate-950 text-white">

<div class="max-w-3xl mx-auto py-10 px-6">

    <div class="bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden">

        <div class="bg-gradient-to-r from-violet-700 to-pink-600 px-8 py-6">

            <h1 class="text-3xl font-bold text-white">
                 Créer un événement
            </h1>

            <p class="mt-2 text-violet-100">
                Remplissez les informations de votre événement.
            </p>

        </div>

        <div class="p-8">

            @if ($errors->any())

                <div class="bg-red-500/20 border border-red-500 text-red-300 p-4 rounded-xl mb-6">

                    <ul class="list-disc ml-5 space-y-1">

                        @foreach ($errors->all() as $error)

                            <li>{{ $error }}</li>

                        @endforeach

                    </ul>

                </div>

            @endif

            <form action="{{ route('events.store') }}" method="POST">

                @csrf

                <div class="mb-5">

                    <label class="block text-slate-300 font-semibold mb-2">
                        Titre
                    </label>

                    <input
                        type="text"
                        name="title"
                        value="{{ old('title') }}"
                        placeholder="Ex : Soirée d'intégration"
                        class="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500"
                    >

                </div>

                <div class="mb-5">

                    <label class="block text-slate-300 font-semibold mb-2">
                        Description
                    </label>

                    <textarea
                        name="description"
                        rows="4"
                        placeholder="Décrivez votre événement..."
                        class="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500"
                    >{{ old('description') }}</textarea>

                </div>

                <div class="grid md:grid-cols-2 gap-5">

                    <div>

                        <label class="block text-slate-300 font-semibold mb-2">
                             Date
                        </label>

                        <input
                            type="date"
                            name="date"
                            value="{{ old('date') }}"
                            class="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500"
                        >

                    </div>

                    <div>

                        <label class="block text-slate-300 font-semibold mb-2">
                             Heure
                        </label>

                        <input
                            type="time"
                            name="time"
                            value="{{ old('time') }}"
                            class="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500"
                        >

                    </div>

                </div>

                <div class="mt-5">

                    <label class="block text-slate-300 font-semibold mb-2">
                         Lieu
                    </label>

                    <input
                        type="text"
                        name="location"
                        value="{{ old('location') }}"
                        placeholder="Ex : Campus ENAA"
                        class="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500"
                    >

                </div>

                <div class="grid md:grid-cols-2 gap-5 mt-5">

                    <div>

                        <label class="block text-slate-300 font-semibold mb-2">
                             Prix (DH)
                        </label>

                        <input
                            type="number"
                            step="0.01"
                            name="price"
                            value="{{ old('price') }}"
                            placeholder="0"
                            class="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500"
                        >

                    </div>

                    <div>

                        <label class="block text-slate-300 font-semibold mb-2">
                             Capacité
                        </label>

                        <input
                            type="number"
                            name="capacity"
                            value="{{ old('capacity') }}"
                            placeholder="100"
                            class="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500"
                        >

                    </div>

                </div>


                <div class="flex justify-between mt-8">

                    <a href="{{ route('events.index') }}"
                       class="px-6 py-3 rounded-xl bg-slate-700 hover:bg-slate-600 text-white font-semibold transition duration-300">
                        ← Retour
                    </a>

                    <button
                        type="submit"
                        class="bg-gradient-to-r from-violet-600 to-pink-600 hover:scale-105 transition duration-300 text-white px-8 py-3 rounded-xl font-bold shadow-lg">
                        Créer l'événement
                    </button>

                </div>

            </form>

        </div>

    </div>

</div>

</body>
</html>
