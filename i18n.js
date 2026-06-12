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
        professional: "Profesyonel",
        sectionQuiz: "Bolum Sinavi",
        fullQuiz: "Genel Sinav",
        fromLesson: "Ders",
        bigQuizComplete: "Sinav tamamlandi!",
        bigQuizScore: " soru dogru.",
        bigQuizPerfect: "Mukemmel! Tum sorulari dogru yanitladin!",
        backToLessons: "Derslere Don",
        questionCount: " soru",
        songAnalysis: "Sarki Analizi",
        songRequest: "Sarki Iste",
        songRequestTitle: "Sarki Istegi Gonder",
        songName: "Sarki Adi",
        artistName: "Sanatci",
        songComment: "Not (istege bagli)",
        sendRequest: "Gonder",
        requestSent: "Istegin gonderildi! Tesekkurler.",
        difficulty: "Zorluk",
        tempo: "Tempo",
        timeSignature: "Olcu",
        keyLabel: "Tonalite",
        chordsLabel: "Akor Ilerlemesi",
        relatedLessonsLabel: "Bu Sarkidaki Derslerimiz",
        goToLesson: "Derse Git",
        allSongs: "Tum Sarkilar",
        filterInstrument: "Enstruman",
        filterDifficulty: "Zorluk",
        allInstruments: "Tumunu Goster",
        allDifficulties: "Tumunu Goster",
        pendingRequests: "Bekleyen Istekler",
        noSongsFound: "Sarki bulunamadi.",
        songGenre: "Tur"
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
        professional: "Professional",
        sectionQuiz: "Section Quiz",
        fullQuiz: "Full Quiz",
        fromLesson: "Lesson",
        bigQuizComplete: "Quiz complete!",
        bigQuizScore: " correct.",
        bigQuizPerfect: "Perfect! You answered all questions correctly!",
        backToLessons: "Back to Lessons",
        questionCount: " questions",
        songAnalysis: "Song Analysis",
        songRequest: "Request a Song",
        songRequestTitle: "Submit a Song Request",
        songName: "Song Name",
        artistName: "Artist",
        songComment: "Note (optional)",
        sendRequest: "Send",
        requestSent: "Request sent! Thank you.",
        difficulty: "Difficulty",
        tempo: "Tempo",
        timeSignature: "Time Signature",
        keyLabel: "Key",
        chordsLabel: "Chord Progression",
        relatedLessonsLabel: "Our Lessons in This Song",
        goToLesson: "Go to Lesson",
        allSongs: "All Songs",
        filterInstrument: "Instrument",
        filterDifficulty: "Difficulty",
        allInstruments: "Show All",
        allDifficulties: "Show All",
        pendingRequests: "Pending Requests",
        noSongsFound: "No songs found.",
        songGenre: "Genre"
    },
    nl: {},
    es: {}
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
    nl: {},
    es: {}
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
    nl: {},
    es: {}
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
