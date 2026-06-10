var currentLang = "tr";
try { currentLang = localStorage.getItem("siteLang") || "tr"; } catch(e) {}

var UI_STRINGS = {
    tr: {
        siteTitle: "Muzik Akademisi",
        searchPlaceholder: "Ders veya terim ara...",
        searchHint: "ESC ile kapat",
        searchBtn: "Ara...",
        detailButton: "Anlamadim (Daha Detayli Anlat)",
        quizTitle: "Sinav Zamani!",
        retryButton: "Tekrar Dene",
        nextButton: "Sonraki Ders",
        allCorrect: "Hepsi dogru! Sonraki derse gecebilirsin.",
        someCorrect: " dogru. Tekrar deneyebilirsin.",
        noResults: "Sonuc bulunamadi.",
        courseComplete: "Tebrikler! Bu kategorinin tamamini bitirdin!",
        beginner: "Baslangic",
        intermediate: "Orta Seviye",
        professional: "Profesyonel"
    },
    en: {
        siteTitle: "Music Academy",
        searchPlaceholder: "Search lessons or terms...",
        searchHint: "Press ESC to close",
        searchBtn: "Search...",
        detailButton: "I Don't Understand (Explain in Detail)",
        quizTitle: "Quiz Time!",
        retryButton: "Try Again",
        nextButton: "Next Lesson",
        allCorrect: "All correct! You can proceed to the next lesson.",
        someCorrect: " correct. You can try again.",
        noResults: "No results found.",
        courseComplete: "Congratulations! You've completed this entire category!",
        beginner: "Beginner",
        intermediate: "Intermediate",
        professional: "Professional"
    },
    nl: {
        siteTitle: "Muziekacademie",
        searchPlaceholder: "Zoek lessen of termen...",
        searchHint: "Druk ESC om te sluiten",
        searchBtn: "Zoeken...",
        detailButton: "Ik Begrijp Het Niet (Leg Uitgebreid Uit)",
        quizTitle: "Quiztijd!",
        retryButton: "Opnieuw Proberen",
        nextButton: "Volgende Les",
        allCorrect: "Alles correct! Je kunt doorgaan naar de volgende les.",
        someCorrect: " correct. Je kunt het opnieuw proberen.",
        noResults: "Geen resultaten gevonden.",
        courseComplete: "Gefeliciteerd! Je hebt deze hele categorie afgerond!",
        beginner: "Beginner",
        intermediate: "Gemiddeld",
        professional: "Professioneel"
    },
    es: {
        siteTitle: "Academia de Musica",
        searchPlaceholder: "Buscar lecciones o terminos...",
        searchHint: "Presiona ESC para cerrar",
        searchBtn: "Buscar...",
        detailButton: "No Entiendo (Explicar en Detalle)",
        quizTitle: "Hora del Examen!",
        retryButton: "Intentar de Nuevo",
        nextButton: "Siguiente Leccion",
        allCorrect: "Todo correcto! Puedes pasar a la siguiente leccion.",
        someCorrect: " correctas. Puedes intentarlo de nuevo.",
        noResults: "No se encontraron resultados.",
        courseComplete: "Felicitaciones! Has completado toda esta categoria!",
        beginner: "Principiante",
        intermediate: "Intermedio",
        professional: "Profesional"
    }
};

var COURSE_NAMES = {
    tr: {
        music_theory: "Muzik Teorisi",
        string_instruments: "Yayli Calgilar",
        wind_instruments: "Uflemeli Calgilar",
        percussion_instruments: "Vurmali Calgilar",
        keyboard_instruments: "Tuslu Calgilar",
        orchestra: "Orkestra",
        song_production: "Sarki Yapimi",
        rhythm: "Ritim",
        guitar: "Gitar",
        bass_guitar: "Bas Gitar",
        drums: "Bateri",
        vocals: "Vokal",
        piano: "Piyano",
        keyboard: "Klavye & Synth",
        tone_effects: "Ton Bulma / Efektler",
        recording: "Kayit Almak",
        publishing: "Yayinlamak",
        music_history: "Muzik Tarihi",
        ear_training: "Kulak Egitimi",
        songwriting: "Sarki Yazma"
    },
    en: {
        music_theory: "Music Theory",
        string_instruments: "String Instruments",
        wind_instruments: "Wind Instruments",
        percussion_instruments: "Percussion",
        keyboard_instruments: "Keyboard Instruments",
        orchestra: "Orchestra",
        song_production: "Songwriting & Production",
        rhythm: "Rhythm",
        guitar: "Guitar",
        bass_guitar: "Bass Guitar",
        drums: "Drums",
        vocals: "Vocals",
        piano: "Piano",
        keyboard: "Keyboard & Synth",
        tone_effects: "Tone & Effects",
        recording: "Recording",
        publishing: "Publishing",
        music_history: "Music History",
        ear_training: "Ear Training",
        songwriting: "Songwriting"
    },
    nl: {
        music_theory: "Muziektheorie",
        string_instruments: "Snaarinstrumenten",
        wind_instruments: "Blaasinstrumenten",
        percussion_instruments: "Slaginstrumenten",
        keyboard_instruments: "Toetsinstrumenten",
        orchestra: "Orkest",
        song_production: "Songwriting & Productie",
        rhythm: "Ritme",
        guitar: "Gitaar",
        bass_guitar: "Basgitaar",
        drums: "Drums",
        vocals: "Zang",
        piano: "Piano",
        keyboard: "Keyboard & Synth",
        tone_effects: "Toon & Effecten",
        recording: "Opnemen",
        publishing: "Publiceren",
        music_history: "Muziekgeschiedenis",
        ear_training: "Gehoortraining",
        songwriting: "Songwriting"
    },
    es: {
        music_theory: "Teoria Musical",
        string_instruments: "Instrumentos de Cuerda",
        wind_instruments: "Instrumentos de Viento",
        percussion_instruments: "Percusion",
        keyboard_instruments: "Instrumentos de Teclado",
        orchestra: "Orquesta",
        song_production: "Composicion y Produccion",
        rhythm: "Ritmo",
        guitar: "Guitarra",
        bass_guitar: "Bajo",
        drums: "Bateria",
        vocals: "Voz",
        piano: "Piano",
        keyboard: "Teclado & Sintetizador",
        tone_effects: "Tono y Efectos",
        recording: "Grabacion",
        publishing: "Publicacion",
        music_history: "Historia de la Musica",
        ear_training: "Entrenamiento Auditivo",
        songwriting: "Composicion"
    }
};

var CROSS_REF_TIPS = {
    tr: {},
    en: {
        "diyez": "A sharp (#) sign that raises a note by a half step. Creates the black keys on piano.",
        "bemol": "A flat (b) sign that lowers a note by a half step. Works in the opposite direction of sharps.",
        "tempo": "The speed of music. Measured in BPM (Beats Per Minute).",
        "staccato": "Playing notes short, detached and bouncy.",
        "legato": "Playing notes smoothly connected without gaps.",
        "crescendo": "Gradually increasing the volume.",
        "diminuendo": "Gradually decreasing the volume.",
        "forte": "Playing loudly and powerfully (f).",
        "treble clef": "G Clef. Used for high/treble sounds.",
        "bass clef": "F Clef. Used for low/bass sounds.",
        "senkop": "Shifting the accent from a strong beat to a weak beat. Creates groove.",
        "arpej": "Playing chord notes one after another instead of simultaneously.",
        "akor": "A cluster of three or more notes played simultaneously.",
        "vibrato": "Rapid back-and-forth finger movement on a string to add warmth to the sound.",
        "pizzicato": "Plucking the string with fingers instead of using a bow on string instruments.",
        "tremolo": "Creating vibration by moving the bow very rapidly on the same note.",
        "embouchure": "The position of lips, teeth and facial muscles on a wind instrument mouthpiece.",
        "triplet": "Fitting 3 notes into the time of 2. A triplet.",
        "kromatik": "A scale that plays all 12 semitones in sequence.",
        "oktav": "The 12-semitone distance between the high and low versions of the same note."
    },
    nl: {
        "diyez": "Een kruis (#) teken dat een noot een halve toon verhoogt. Vormt de zwarte toetsen op piano.",
        "bemol": "Een mol (b) teken dat een noot een halve toon verlaagt.",
        "tempo": "De snelheid van muziek. Gemeten in BPM (Beats Per Minute).",
        "staccato": "Noten kort, losgemaakt en springend spelen.",
        "legato": "Noten vloeiend en verbonden spelen zonder onderbrekingen.",
        "crescendo": "Geleidelijk het volume verhogen.",
        "diminuendo": "Geleidelijk het volume verlagen.",
        "forte": "Luid en krachtig spelen (f).",
        "treble clef": "G-sleutel. Gebruikt voor hoge/treble geluiden.",
        "bass clef": "F-sleutel. Gebruikt voor lage/bas geluiden.",
        "senkop": "Het accent verschuiven van een sterke tel naar een zwakke tel. Creëert groove.",
        "arpej": "Akkoordnoten na elkaar spelen in plaats van tegelijk.",
        "akor": "Een cluster van drie of meer noten die tegelijk worden gespeeld.",
        "vibrato": "Snelle heen-en-weer vingerbewegingen op een snaar om warmte aan het geluid toe te voegen.",
        "pizzicato": "De snaar met vingers tokkelen in plaats van met een strijkstok.",
        "tremolo": "Trillingen creëren door de strijkstok zeer snel op dezelfde noot te bewegen.",
        "triplet": "3 noten in de tijd van 2 passen. Een triool.",
        "kromatik": "Een toonladder die alle 12 halve tonen achter elkaar speelt.",
        "oktav": "De afstand van 12 halve tonen tussen de hoge en lage versie van dezelfde noot."
    },
    es: {
        "diyez": "Un signo sostenido (#) que sube una nota medio tono. Crea las teclas negras del piano.",
        "bemol": "Un signo bemol (b) que baja una nota medio tono.",
        "tempo": "La velocidad de la musica. Se mide en BPM (Beats Per Minute).",
        "staccato": "Tocar las notas cortas, separadas y saltando.",
        "legato": "Tocar las notas suavemente conectadas sin espacios.",
        "crescendo": "Aumentar gradualmente el volumen.",
        "diminuendo": "Disminuir gradualmente el volumen.",
        "forte": "Tocar fuerte y poderosamente (f).",
        "treble clef": "Clave de Sol. Usada para sonidos agudos.",
        "bass clef": "Clave de Fa. Usada para sonidos graves.",
        "senkop": "Desplazar el acento del tiempo fuerte al debil. Crea groove.",
        "arpej": "Tocar las notas del acorde una tras otra en lugar de simultaneamente.",
        "akor": "Un conjunto de tres o mas notas tocadas simultaneamente.",
        "vibrato": "Movimiento rapido de ida y vuelta del dedo en una cuerda para dar calidez al sonido.",
        "pizzicato": "Pulsar la cuerda con los dedos en lugar de usar el arco.",
        "tremolo": "Crear vibracion moviendo el arco muy rapido sobre la misma nota.",
        "triplet": "Encajar 3 notas en el tiempo de 2. Un tresillo.",
        "kromatik": "Una escala que toca los 12 semitonos en secuencia.",
        "oktav": "La distancia de 12 semitonos entre la version aguda y grave de la misma nota."
    }
};

function t(key) {
    return (UI_STRINGS[currentLang] && UI_STRINGS[currentLang][key]) || UI_STRINGS.tr[key] || key;
}

function getCourseName(courseKey) {
    return (COURSE_NAMES[currentLang] && COURSE_NAMES[currentLang][courseKey]) || COURSE_NAMES.tr[courseKey] || courseKey;
}

function getCrossRefTip(term) {
    if (currentLang !== "tr" && CROSS_REF_TIPS[currentLang] && CROSS_REF_TIPS[currentLang][term]) {
        return CROSS_REF_TIPS[currentLang][term];
    }
    return null;
}

function getTranslatedLesson(courseKey, lessonId) {
    if (currentLang === "tr") return null;
    var varName = "TRANSLATIONS_" + currentLang.toUpperCase();
    var translations = window[varName];
    if (!translations || !translations[courseKey]) return null;
    var lessons = translations[courseKey];
    for (var i = 0; i < lessons.length; i++) {
        if (lessons[i].id === lessonId) return lessons[i];
    }
    return null;
}
