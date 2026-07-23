<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Créer un événement</title>

    <script src="https://cdn.tailwindcss.com"></script>
</head>

<body class="bg-gray-100">

<div class="max-w-3xl mx-auto py-10">

    <div class="bg-white shadow-lg rounded-2xl overflow-hidden">

        <!-- Header -->
        <div class="bg-blue-600 text-white px-8 py-6">

            <h1 class="text-3xl font-bold">
                Créer un événement
            </h1>

            <p class="mt-2 text-blue-100">
                Remplissez les informations de votre événement.
            </p>

        </div>

        <!-- Form -->
        <div class="p-8">

            @if ($errors->any())

                <div class="bg-red-100 border border-red-300 text-red-700 p-4 rounded-lg mb-6">

                    <ul class="list-disc ml-5">

                        @foreach ($errors->all() as $error)

                            <li>{{ $error }}</li>

                        @endforeach

                    </ul>

                </div>

            @endif

            <form action="{{ route('events.store') }}" method="POST">

                @csrf

                <!-- Titre -->
                <div class="mb-5">

                    <label class="block font-semibold mb-2">
                        Titre
                    </label>

                    <input
                        type="text"
                        name="title"
                        value="{{ old('title') }}"
                        class="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Ex : Soirée d'intégration"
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
                        class="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Décrivez votre événement..."
                    >{{ old('description') }}</textarea>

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
                            value="{{ old('date') }}"
                            class="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                            value="{{ old('time') }}"
                            class="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                        value="{{ old('location') }}"
                        class="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Ex : Campus ENAA"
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
                            value="{{ old('price') }}"
                            class="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="0"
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
                            value="{{ old('capacity') }}"
                            class="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="100"
                        >

                    </div>

                </div>

                <!-- Boutons -->
                <div class="flex justify-between mt-8">

                    <a href="{{ route('events.index') }}"
                       class="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg transition">
                        Retour
                    </a>

                    <button
                        type="submit"
                        class="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition">
                        Créer l'événement
                    </button>

                </div>

            </form>

        </div>

    </div>

</div>

</body>
</html>
