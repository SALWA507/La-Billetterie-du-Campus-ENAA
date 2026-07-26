<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Modifier un événement</title>

    <script src="https://cdn.tailwindcss.com"></script>
</head>

<body class="bg-slate-950 text-white">

<div class="max-w-3xl mx-auto py-10">

    <div class="bg-slate-900 border border-slate-800 rounded-3xl shadow-xl overflow-hidden">

        <!-- Header -->
        <div class="bg-gradient-to-r from-violet-600 to-pink-600 px-8 py-6">

            <h1 class="text-3xl font-bold">
                ✏ Modifier un événement
            </h1>

            <p class="mt-2 text-violet-100">
                Modifiez les informations de votre événement.
            </p>

        </div>

        <!-- Form -->
        <div class="p-8">

            @if ($errors->any())

                <div class="bg-red-500/20 border border-red-500 text-red-300 p-4 rounded-xl mb-6">

                    <ul class="list-disc ml-5">

                        @foreach ($errors->all() as $error)

                            <li>{{ $error }}</li>

                        @endforeach

                    </ul>

                </div>

            @endif

            <form action="{{ route('events.update', $event) }}" method="POST">

                @csrf
                @method('PUT')

                <!-- Titre -->
                <div class="mb-5">

                    <label class="block font-semibold mb-2">
                        Titre
                    </label>

                    <input
                        type="text"
                        name="title"
                        value="{{ old('title', $event->title) }}"
                        class="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
                    >

                </div>

                <!-- Description -->
                <div class="mb-5">

                    <label class="block font-semibold mb-2">
                        Description
                    </label>

                    <textarea
                        name="description"
                        rows="4"
                        class="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
                    >{{ old('description', $event->description) }}</textarea>

                </div>

                <div class="grid md:grid-cols-2 gap-5">

                    <!-- Date -->
                    <div>

                        <label class="block font-semibold mb-2">
                            Date
                        </label>

                        <input
                            type="date"
                            name="date"
                            value="{{ old('date', $event->date) }}"
                            class="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
                        >

                    </div>

                    <!-- Heure -->
                    <div>

                        <label class="block font-semibold mb-2">
                            Heure
                        </label>

                        <input
                            type="time"
                            name="time"
                            value="{{ old('time', $event->time) }}"
                            class="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
                        >

                    </div>

                </div>

                <!-- Lieu -->
                <div class="mt-5">

                    <label class="block font-semibold mb-2">
                        Lieu
                    </label>

                    <input
                        type="text"
                        name="location"
                        value="{{ old('location', $event->location) }}"
                        class="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
                    >

                </div>

                <div class="grid md:grid-cols-2 gap-5 mt-5">

                    <!-- Prix -->
                    <div>

                        <label class="block font-semibold mb-2">
                            Prix (DH)
                        </label>

                        <input
                            type="number"
                            step="0.01"
                            name="price"
                            value="{{ old('price', $event->price) }}"
                            class="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
                        >

                    </div>

                    <!-- Capacité -->
                    <div>

                        <label class="block font-semibold mb-2">
                            Capacité
                        </label>

                        <input
                            type="number"
                            name="capacity"
                            value="{{ old('capacity', $event->capacity) }}"
                            class="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
                        >

                    </div>

                </div>

                <!-- Boutons -->
                <div class="flex justify-between mt-8">

                    <a href="{{ route('events.index') }}"
                       class="bg-slate-700 hover:bg-slate-600 text-white px-6 py-3 rounded-xl transition">
                        ← Retour
                    </a>

                    <button
                        type="submit"
                        class="bg-gradient-to-r from-violet-600 to-pink-600 hover:opacity-90 text-white px-8 py-3 rounded-xl font-semibold transition">
                        💾 Enregistrer
                    </button>

                </div>

            </form>

        </div>

    </div>

</div>

</body>
</html>
