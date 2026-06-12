if (!window.TRANSLATIONS_EN) window.TRANSLATIONS_EN = {};

TRANSLATIONS_EN["music_theory"] = [
    {
        id: 1,
        title: "1. Basic Notes",
        content: "<p>There are 7 fundamental notes that form the most basic building blocks of music theory. In the digital and modern system, these notes are represented by letters of the alphabet. They are named C (Do), D (Re), E (Mi), F (Fa), G (Sol), A (La), and B (Si) respectively. Memorizing this letter system from the very beginning will make learning chords and scales much easier in the future. Every melody in the world is built upon these fundamental building blocks.</p>",
        detailedContent: "<p><b>Analogy:</b> Think of this like the days of the week. Just as the week doesn't end when we reach Sunday starting from Monday and we cycle back to Monday again, notes don't end when they reach B starting from C. After the B note, we transition to a C note again, but this time a higher (sharper) one, and this cycle continues infinitely across the keyboard.</p>",
        questions: [
            { q: "Which note does the letter C represent?", options: ["Do", "Re", "Mi"], a: "Do", e: "The note letters in order are: C=Do, D=Re, E=Mi, F=Fa, G=Sol, A=La, B=Si. C is always Do." },
            { q: "Which note does the letter A represent?", options: ["La", "Sol", "Fa"], a: "La", e: "The letter A represents the note La. The tuning reference frequency of 440 Hz is also the A (La) note." },
            { q: "What is the letter for the note Si (Ti)?", options: ["A", "B", "C"], a: "B", e: "The note Si is represented by the letter B. The order is: C-D-E-F-G-A-B, which is Do-Re-Mi-Fa-Sol-La-Si." }
        ]
    },
    {
        id: 2,
        title: "2. Notes & Rests Level 1",
        content: "<p>In music, it's not only important which note to play, but also how long to hold that note. The Whole note has the longest duration. The Half note is half of that, and the Quarter and Eighth notes represent progressively shorter durations. Additionally, there are moments of silence in music where nothing is played; these are called Rests and they work on the same principle as note durations.</p>",
        detailedContent: "<p><b>Analogy:</b> Imagine a Whole note as a full large pizza. If you make the note a Half note, you've cut the pizza in two. If you make it a Quarter note, you get 4 equal slices. Rests are the moments when you don't eat the pizza and just sit quietly at the table. These pauses are essential for the song to breathe.</p>",
        questions: [
            { q: "What is the symbol that indicates silence called?", options: ["Rest", "Note", "Sharp"], a: "Rest", e: "A Rest indicates moments of silence in music where no sound is played. While notes produce sound, Rests create silence." },
            { q: "Which note has the longest duration?", options: ["Whole Note", "Eighth Note", "Quarter Note"], a: "Whole Note", e: "The Whole note has the longest duration. The order is: Whole > Half > Quarter > Eighth. Each one is half the duration of the previous." },
            { q: "How many Quarter notes equal one Whole note?", options: ["4", "2", "8"], a: "4", e: "Whole note = 2 Half notes = 4 Quarter notes = 8 Eighth notes. At each step, the duration is halved." }
        ]
    },
    {
        id: 3,
        title: "3. Notes & Rests Level 2",
        content: "<p>When we go beyond basic notes, music can get much faster. 16th, 32nd, and even 64th notes represent very fast passages where multiple sounds are squeezed into fractions of a second. Additionally, there are Dotted notes. A small dot placed next to a note extends that note's duration by exactly half of its original value. This adds flexibility to the rhythm.</p>",
        detailedContent: "<p><b>Analogy:</b> Think of the dot as a bonus tax the note has to pay. For example, you have a Half note that lasts 2 beats. When you add a dot next to it, you add half of 2, which is 1 beat, to it. As a result, you need to hold that note for a total of 3 beats.</p>",
        questions: [
            { q: "How much does a dot extend a note's duration?", options: ["By half of its own value", "By double", "It doesn't extend"], a: "By half of its own value", e: "A dot adds half of the note's own value. For example, a dotted Quarter note = 1 + 0.5 = 1.5 beats." },
            { q: "Which is the fastest type of note?", options: ["64th note", "16th note", "Whole note"], a: "64th note", e: "The 64th note is the shortest duration note. It lasts 1/64th of a Whole note. It is used in very fast passages." },
            { q: "How many beats is a dotted Half note?", options: ["3", "2", "4"], a: "3", e: "Half note = 2 beats. The dot adds half: 2 + 1 = 3 beats." }
        ]
    },
    {
        id: 4,
        title: "4. Tuplets & Triplets",
        content: "<p>In music, rhythms are usually divided into 2 or 4, which is the natural flow of mathematics. However, sometimes we want to break this straight flow. Fitting 3 notes equally into a time span where only 2 notes would normally fit is called a Triplet. If you squeeze 5 notes into the same duration, it's called a Quintuplet. This technique gives the music a compressed, rounded, and flowing feel.</p>",
        detailedContent: "<p><b>Analogy:</b> Imagine an elevator with a capacity for exactly 2 people (normal rhythm). But you stubbornly squeeze 3 people (triplet) into this elevator at the same time. The elevator's travel time stays the same, but the sense of activity and compression inside has changed.</p>",
        questions: [
            { q: "What is it called when you fit 3 notes into the space of 2?", options: ["Triplet", "Duplet", "Rest"], a: "Triplet", e: "A Triplet squeezes 3 notes into the duration of 2 notes. It is frequently used in jazz and blues." },
            { q: "What is it called when you fit 5 notes?", options: ["Quintuplet", "Triplet", "Octave"], a: "Quintuplet", e: "A Quintuplet fits 5 notes into the normal duration. 'Quint' means 5 in Latin (triplet=3, quintuplet=5)." },
            { q: "What effect do triplets add to rhythm?", options: ["A compressed and rounded feel", "A flat and robotic feel", "Silence"], a: "A compressed and rounded feel", e: "Triplets break the straight binary division, adding a flowing, swinging, and rounded character to the music." }
        ]
    },
    {
        id: 5,
        title: "5. Treble & Bass Clefs",
        content: "<p>Notes are written on 5 parallel lines called the Staff. However, to understand which notes these lines correspond to, we need to place a Clef at the very beginning. The Treble Clef (G Clef) represents high-pitched sounds like the violin, female voice, or the right hand of the piano. The Bass Clef (F Clef) represents low-pitched sounds like the bass guitar, male voice, or the left hand of the piano.</p>",
        detailedContent: "<p><b>Analogy:</b> Think of the 5 lines called the Staff as a tall apartment building. The Treble Clef represents the upper floors of the building, where birds and high-pitched sounds reside. The Bass Clef represents the basement floors and foundation, where deeper, rumbling sounds dwell.</p>",
        questions: [
            { q: "What type of sounds is the Treble Clef used for?", options: ["High-pitched", "Low-pitched", "Silent"], a: "High-pitched", e: "The Treble Clef (G Clef) is for high-pitched sounds: violin, flute, female voice, and the right hand of the piano." },
            { q: "What is the other name for the Bass Clef?", options: ["F Clef", "G Clef", "C Clef"], a: "F Clef", e: "Bass Clef = F Clef (low sounds). Treble Clef = G Clef (high sounds). Their names come from the reference note they place on the staff." },
            { q: "How many lines does the Staff have?", options: ["5", "6", "4"], a: "5", e: "The Staff consists of 5 horizontal parallel lines and 4 spaces between them. It provides a total of 9 note positions." }
        ]
    },
    {
        id: 6,
        title: "6. Ledger Lines",
        content: "<p>Since the Staff only consists of 5 lines, it is physically impossible to fit all notes within it. When we need to write very high or very low notes, we extend beyond the staff and add small, short horizontal lines. These temporary lines are called Ledger Lines. They can be added both above and below the staff.</p>",
        detailedContent: "<p><b>Analogy:</b> It's like setting up temporary portable ladders above the roof or below the basement of the apartment building (staff) when its standard 5 floors are full. They only exist briefly to hold that particular note.</p>",
        questions: [
            { q: "What is drawn for notes that extend beyond the Staff?", options: ["Ledger Lines", "Dots", "Sharps"], a: "Ledger Lines", e: "The Staff has only 5 lines and cannot cover all notes. Temporary short lines (Ledger Lines) are added for notes outside the staff." },
            { q: "Why are Ledger Lines used?", options: ["To write very high or low notes", "To lower the volume", "To speed up"], a: "To write very high or low notes", e: "The Staff's 5 lines hold a limited number of notes. Ledger Lines are added to write very high (treble) or very low (bass) notes." },
            { q: "Where can Ledger Lines be found on the Staff?", options: ["Both above and below", "Only inside", "Only above"], a: "Both above and below", e: "Ledger Lines can be added both above (for high notes) and below (for low notes) the staff." }
        ]
    },
    {
        id: 7,
        title: "7. Alto & Tenor Clefs",
        content: "<p>Although the Treble and Bass clefs are the most common, there are certain instruments in orchestral music that play in mid-range frequencies. For example, the Viola has a sound that is neither very high nor very low. To avoid constantly reading Ledger Lines, the Alto and Tenor clefs (C Clef) are used, which target the mid-range frequencies directly. These are essential knowledge for orchestrators.</p>",
        detailedContent: "<p><b>Analogy:</b> These are like special elevator keys that open the hidden mezzanine floors or secret service floors between the normal floors (Treble) and the basement (Bass) of the apartment building. Only special people who work on those floors (Viola players) use them.</p>",
        questions: [
            { q: "By which letter are the Alto and Tenor clefs known?", options: ["C Clef", "G Clef", "F Clef"], a: "C Clef", e: "The C Clef targets mid-range frequencies. G Clef = Treble, F Clef = Bass." },
            { q: "Which instrument reads the Alto clef?", options: ["Viola", "Bass Guitar", "Flute"], a: "Viola", e: "The Viola uses the Alto (C) clef because it is neither very high nor very low. Bass guitar reads Bass Clef, flute reads Treble Clef." },
            { q: "Who generally needs to know these clefs?", options: ["Orchestrators", "Only Drummers", "Only Singers"], a: "Orchestrators", e: "Orchestrators write scores for all instruments, so they must know the Alto and Tenor clefs as well." }
        ]
    },
    {
        id: 8,
        title: "8. Dynamics",
        content: "<p>In music, beyond which note is played, how loudly or softly it is played is the most important element that determines the emotion. If the sheet music says Piano (p), it means the note should be played very softly and quietly. If it says Forte (f), it should be played powerfully and loudly. Gradually increasing the volume step by step is called Crescendo, and gradually fading away is called Diminuendo.</p>",
        detailedContent: "<p><b>Analogy:</b> Think of this like the volume button on your TV or phone. Piano (p) is pressing the button to turn the volume down. Crescendo is holding the '+' button and gradually raising the volume to its peak. It's the difference between whispering a secret and shouting to warn of danger.</p>",
        questions: [
            { q: "What does Piano (p) mean?", options: ["Play softly", "Play hard", "Play fast"], a: "Play softly", e: "Piano (p) means 'soft' in Italian. Dynamic markings are in Italian: pp=very soft, p=soft, mp=moderately soft." },
            { q: "What does Forte (f) mean?", options: ["Loud/Powerful", "Silent", "Slow"], a: "Loud/Powerful", e: "Forte (f) means 'strong' in Italian. ff=very loud, fff=extremely loud. It is the exact opposite of Piano." },
            { q: "What is it called when you gradually increase the volume?", options: ["Crescendo", "Diminuendo", "Legato"], a: "Crescendo", e: "Crescendo means gradually increasing the volume, Diminuendo means gradually decreasing it. Legato relates to articulation (connecting notes)." }
        ]
    },
    {
        id: 9,
        title: "9. Articulation",
        content: "<p>How we connect or detach notes from each other is the subject of Articulation. If you play notes smoothly connected to each other with no gaps, like a single breath, this is called Legato. If you suddenly cut the notes short, hold them very briefly, and play in a bouncing manner, this is called Staccato. This choice completely changes the mood of the song.</p>",
        detailedContent: "<p><b>Analogy:</b> Legato is like gliding on ice skates across a smooth, icy surface without ever stumbling. Staccato is like running barefoot on scorching hot sand in the summer heat; you pull your feet away as soon as they touch the sand to avoid burns (short, bouncing movements).</p>",
        questions: [
            { q: "What is it called when you play in short, detached bursts?", options: ["Staccato", "Legato", "Forte"], a: "Staccato", e: "Staccato means 'detached' in Italian. Notes are kept short with gaps between them. It is shown by a dot above the note." },
            { q: "What is it called when you connect notes smoothly?", options: ["Legato", "Staccato", "Tempo"], a: "Legato", e: "Legato means 'tied' in Italian. Notes are connected to each other in a flowing manner without gaps." },
            { q: "What does Articulation determine?", options: ["How notes are connected", "The speed of the song", "The volume"], a: "How notes are connected", e: "Articulation determines how notes are connected or separated. Speed = Tempo, Volume = Dynamics." }
        ]
    },
    {
        id: 10,
        title: "10. Timbre (Tone Color)",
        content: "<p>The reason different instruments in the world sound completely different to our ears even when playing the same note at the same volume is Timbre, or Tone Color. The wood and string structure inside a piano versus the air passing through a flute changes the shape of the sound wave. This way, even if the frequency (note) is the same, we can instantly distinguish the character of the sound.</p>",
        detailedContent: "<p><b>Analogy:</b> It's like your closest friend and your mother saying 'Hello' to you in the same tone while your eyes are closed. The word and volume are exactly the same, but the texture of their vocal cords leaves a personal fingerprint on the sound. The timbre of instruments is their fingerprint.</p>",
        questions: [
            { q: "What is the color of sound called?", options: ["Timbre", "Dynamics", "BPM"], a: "Timbre", e: "Timbre is the color of sound - it allows us to distinguish different instruments playing the same note. Dynamics is volume, BPM is tempo." },
            { q: "What does Timbre help us distinguish?", options: ["Which instrument is playing", "How many BPM the song is", "The length of the note"], a: "Which instrument is playing", e: "Each instrument has its own unique sound structure (harmonic series). That's why the same note sounds different on a piano and guitar." },
            { q: "Does a piano and guitar playing the same note produce the same timbre?", options: ["No", "Yes", "Sometimes"], a: "No", e: "No, because in a piano a steel string is struck with a hammer, while on a guitar the string is plucked with a finger. The difference in physical construction changes the shape of the sound wave." }
        ]
    },
    {
        id: 11,
        title: "11. Tempo & BPM",
        content: "<p>Tempo determines how fast music flows through time. In modern music, this speed is measured precisely with BPM (Beats Per Minute). In classical music, Italian terms are used to indicate this speed; for example, Adagio indicates that the piece should be played very slowly and heavily, while Allegro indicates it should be played cheerfully and quite fast.</p>",
        detailedContent: "<p><b>Analogy:</b> Think of this like the beating speed (pulse) of a human heart. When you're lying in bed sleeping, your pulse is around 60 BPM and everything is slow and calm. But when you get on a treadmill, your pulse rises to 130 BPM, the rhythm speeds up, and everything becomes more energetic.</p>",
        questions: [
            { q: "What does BPM stand for?", options: ["Beats Per Minute", "Basic Piano", "Blue Pentatonic"], a: "Beats Per Minute", e: "BPM = Beats Per Minute. It numerically determines the speed of the music." },
            { q: "How many beats per second is 120 BPM?", options: ["2", "1", "3"], a: "2", e: "120 beats / 60 seconds = 2 beats per second. 60 BPM is 1 beat per second (ticks like a clock)." },
            { q: "What kind of tempo is Allegro?", options: ["Fast", "Slow", "Stopped"], a: "Fast", e: "Allegro means 'cheerful/fast' in Italian (120-156 BPM). Adagio=slow, Andante=walking pace, Presto=very fast." }
        ]
    },
    {
        id: 12,
        title: "12. Simple Meters",
        content: "<p>The fractional numbers at the beginning of the sheet music are called Time Signatures. The top number indicates how many beats to count in each musical cycle (measure). Time signatures like 2/4, 3/4, and 4/4 are called Simple Meters because each beat within them can be divided exactly into two equal parts. Nearly all pop music is written in 4/4 time, counted as 1-2-3-4.</p>",
        detailedContent: "<p><b>Analogy:</b> Think of this as slicing a pizza. A 4/4 time signature means cutting the tray into exactly 4 equal slices. No more, no less. A 3/4 time signature (Waltz music) means cutting the pizza into 3 equal slices. When each tray is full, you move on to a new tray (measure).</p>",
        questions: [
            { q: "What does the top number indicate?", options: ["The number of beats", "The note type", "The speed"], a: "The number of beats", e: "In a time signature, the top number indicates how many beats per measure, and the bottom number indicates which note type counts as one beat." },
            { q: "What is the most popular time signature in music?", options: ["4/4", "3/4", "5/8"], a: "4/4", e: "4/4 (four Quarter note beats) is the standard time signature for pop, rock, and nearly all modern music. It is also known as 'Common Time'." },
            { q: "What time signature is a Waltz usually in?", options: ["3/4", "4/4", "6/8"], a: "3/4", e: "A Waltz is in 3/4 time - counted as ONE-two-three, ONE-two-three. The first beat is emphasized; it is a classic dance rhythm." }
        ]
    },
    {
        id: 13,
        title: "13. Compound Meters",
        content: "<p>Compound meters are time systems where, unlike simple meters, beats are divided into threes (in triplets) rather than twos. 6/8, 9/8, and 12/8 are the most well-known compound meters. In this system, music has a much more rounded, swaying, and gliding feel. The distinctive rhythm we hear in Blues, old R&B, and some Irish folk music comes from these meters.</p>",
        detailedContent: "<p><b>Analogy:</b> Imagine a horse galloping. The hoofbeats are heard in groups of three: 'da-da-dum, da-da-dum'. This rhythm, rather than a robotic march, lets you feel the horse's natural sway - that is the essence of compound meter.</p>",
        questions: [
            { q: "What category does 6/8 time fall into?", options: ["Compound", "Simple", "Asymmetrical"], a: "Compound", e: "6/8 is a compound meter because beats are grouped in threes (3+3). In simple meters (2/4, 3/4, 4/4), beats are divided into twos." },
            { q: "Into how many parts are beats divided in compound meters?", options: ["Three (3)", "Two (2)", "Four (4)"], a: "Three (3)", e: "In simple meters, each beat divides into two (1-and, 2-and). In compound meters, it divides into three (1-and-a, 2-and-a), which is why it sounds swaying." },
            { q: "How does a 12/8 blues rhythm feel?", options: ["Swaying/Triplet-based", "Flat and robotic", "Silent"], a: "Swaying/Triplet-based", e: "In 12/8, each beat divides into three (4 main beats x 3 = 12). This triplet feel gives blues its characteristic 'shuffle' groove." }
        ]
    },
    {
        id: 14,
        title: "14. Asymmetrical Meters",
        content: "<p>If the beats in a measure cannot be divided into equal groups (of 2s or 3s), it is called an Asymmetrical Meter. The most well-known are 5/8 and 7/8. For example, a 5-beat measure can only be mathematically divided as 2+3 or 3+2 in an asymmetrical way. These meters create the strange and hypnotic feel we often hear in Balkan music, Middle Eastern melodies, and Progressive Rock.</p>",
        detailedContent: "<p><b>Analogy:</b> Imagine that while walking at a steady pace, every fifth step you stumble slightly and rhythmically limp. It's not a straight walk, but this stumble has its own incredibly catchy, quirky dance-like feel.</p>",
        questions: [
            { q: "Which of these is an asymmetrical meter?", options: ["7/8", "4/4", "6/8"], a: "7/8", e: "7/8 is asymmetrical because 7 beats cannot be divided into equal groups of twos or threes (2+2+3 or 3+2+2). 4/4 is simple, 6/8 is compound." },
            { q: "How are asymmetrical meters divided?", options: ["Irregularly (2+3, etc.)", "Into equal halves", "Into equal thirds"], a: "Irregularly (2+3, etc.)", e: "In asymmetrical meters, beats are unequal: 5/8=2+3 or 3+2, 7/8=2+2+3 or 3+2+2. This irregularity creates the characteristic 'aksak' (limping) feel." },
            { q: "How is 5/8 time usually grouped?", options: ["3+2 or 2+3", "4+1", "5 equal beats"], a: "3+2 or 2+3", e: "5 beats cannot be evenly divided. They are grouped asymmetrically as 3+2 (long-short) or 2+3 (short-long). Common in Balkan and Turkish folk music." }
        ]
    },
    {
        id: 15,
        title: "15. Syncopation",
        content: "<p>In music, the listener generally expects accents to fall on strong beats (e.g., beats 1 and 3). However, when the composer deliberately shifts the accent from the strong beats to the weaker 'and' beats in between, this is called Syncopation. This rhythmic surprise that plays with the listener's expectations adds groove to the music and forms the very soul of Funk, Jazz, and Latin music.</p>",
        detailedContent: "<p><b>Analogy:</b> Imagine walking steadily and rhythmically when suddenly a friend taps your shoulder from behind and throws off your rhythm. That unexpected little stumble shakes you and wakes you up. In music, it is these unexpected jolts that make people dance.</p>",
        questions: [
            { q: "What is it called when you shift the accent to weak beats?", options: ["Syncopation", "Legato", "Arpeggio"], a: "Syncopation", e: "Syncopation is shifting the accent from the expected strong beat (1, 3) to the weak beat ('and' beats) or between measures." },
            { q: "What does Syncopation add to music?", options: ["Groove and a dance feel", "Sadness", "Silence"], a: "Groove and a dance feel", e: "Syncopation disrupts the listener's rhythmic expectation, adding movement, sway, and danceability to music. Funk's 'groove' feel comes from syncopation." },
            { q: "Which music genre is full of syncopation?", options: ["Jazz/Funk", "Classical Music", "Lullaby"], a: "Jazz/Funk", e: "Jazz and Funk are built on syncopation. James Brown's funk, jazz swing, and reggae's offbeat are all examples of syncopation." }
        ]
    },
    {
        id: 16,
        title: "16. Sharps & Flats",
        content: "<p>Not all sounds in nature consist of just 7 basic notes; there are half-step transitions between these notes. When we want to raise a note by a half step (make it higher), we use the Sharp (#) symbol, and when we want to lower it by a half step (make it deeper), we use the Flat (b) symbol. These are called Accidentals and they form the black keys on the piano.</p>",
        detailedContent: "<p><b>Analogy:</b> You're going up the floors in a standard apartment building. Between the 3rd and 4th floors there is normally no stop, but there is a mezzanine floor in between. Going up from 3 to the mezzanine is a Sharp, and coming down from 4 to the mezzanine is a Flat. Both actually take you to the same hidden room.</p>",
        questions: [
            { q: "What is the symbol that raises a note by a half step?", options: ["Sharp (#)", "Flat (b)", "Natural"], a: "Sharp (#)", e: "The Sharp (#) symbol raises a note by a half step (higher). On the piano, it's like moving from a white key to the black key to its right." },
            { q: "What does a Flat do?", options: ["Lowers by a half step", "Raises by a half step", "Mutes the sound"], a: "Lowers by a half step", e: "The Flat (b) symbol lowers a note by a half step. It works in the exact opposite direction of a Sharp." },
            { q: "Are C# and Db the same note?", options: ["Yes", "No", "Sometimes"], a: "Yes", e: "C# (C sharp) and Db (D flat) are enharmonic equivalents - the same black key is pressed on the piano. Different names, same frequency." }
        ]
    },
    {
        id: 17,
        title: "17. Key Signatures",
        content: "<p>If certain notes in a song need to be consistently played as sharps or flats, writing this next to every single note would make the sheet music very cluttered. Instead, these symbols are written collectively at the very beginning of the piece, right next to the clef; this is called the Key Signature. These collective markings show us which major or minor key the song is written in.</p>",
        detailedContent: "<p><b>Analogy:</b> It's like strict security rules posted at the entrance door of a building. If the building's door (Key Signature) has a rule saying 'All F notes shall be read as F# here,' then wherever you are in that building (song), you must play every F as F#.</p>",
        questions: [
            { q: "What is the collection of accidentals at the beginning of a song called?", options: ["Key Signature", "Time Signature", "Tempo"], a: "Key Signature", e: "The Key Signature is the collection of sharps or flats written at the beginning of a song. It determines which notes are automatically altered throughout the piece." },
            { q: "What does the Key Signature indicate?", options: ["The key/tonality of the song", "The speed of the song", "Who is playing"], a: "The key/tonality of the song", e: "The number and order of sharps/flats in the Key Signature shows which major or minor key the song is written in. It has nothing to do with tempo or dynamics." },
            { q: "If there are no sharps or flats, what key is it usually in?", options: ["C Major / A Minor", "D Major", "F Minor"], a: "C Major / A Minor", e: "If there are no accidentals in the Key Signature, the song is in C Major or its relative minor, A Minor. It is played using only white keys on the piano." }
        ]
    },
    {
        id: 18,
        title: "18. Major Scale",
        content: "<p>Scales are note ladders arranged according to specific rules. The Major scale always evokes a happy, bright, energetic, and hopeful feeling in the listener. The magical formula that creates this feeling is the order of intervals: Whole-Whole-Half-Whole-Whole-Whole-Half. If you start from C on the piano and play only the white keys up one octave, you will automatically have played the C Major scale.</p>",
        detailedContent: "<p><b>Analogy:</b> Think of the Major scale as a recipe for a very sweet cake loaded with sugar and vanilla. Mixing the ingredients (intervals) in this specific order guarantees that a happy creation that makes people smile always comes out of the oven.</p>",
        questions: [
            { q: "What are the first three intervals of the Major scale?", options: ["Whole-Whole-Half", "Whole-Half-Whole", "Half-Whole-Whole"], a: "Whole-Whole-Half", e: "Major scale formula: W-W-H-W-W-W-H. The first three steps are Whole-Whole-Half. This formula is the same for all major scales." },
            { q: "How does it sound?", options: ["Happy/Bright", "Dark", "Tense"], a: "Happy/Bright", e: "Major scales have a happy, bright, and cheerful character. Minor scales sound sad and dark." },
            { q: "What notes are in the C Major scale?", options: ["C D E F G A B", "C D E# F G A# B", "Only black keys"], a: "C D E F G A B", e: "The C Major scale is played using only white keys on the piano: C-D-E-F-G-A-B. It contains no sharps or flats." }
        ]
    },
    {
        id: 19,
        title: "19. Natural Minor Scale",
        content: "<p>The exact opposite of the Major scale, the Natural Minor Scale generally leaves the listener with a sad, melancholic, or dark feeling. Mathematically, when you lower the 3rd, 6th, and 7th notes of a major scale by a half step each, you get the natural minor scale. For example, if you start from A on the piano and play only the white keys, this is a perfect A Minor scale.</p>",
        detailedContent: "<p><b>Analogy:</b> The Natural Minor is like reducing the sugar in that happy sweet cake and adding dark chocolate or coffee instead. The cake is still delicious, but it now leaves a darker, more bittersweet, and deeper (sadder) taste on your palate.</p>",
        questions: [
            { q: "How does the Natural Minor sound?", options: ["Sad", "Very Happy", "Funny"], a: "Sad", e: "The Natural Minor scale has a sad, melancholic, and dark character. It is the exact opposite of the Major scale's happy mood." },
            { q: "What sharps are in the A Minor scale?", options: ["None", "Only F#", "C# and F#"], a: "None", e: "A Minor is the relative minor of C Major. It uses the same notes (A-B-C-D-E-F-G) and contains no sharps or flats." },
            { q: "Which scale degrees are lowered compared to Major?", options: ["3, 6, and 7", "1, 2, 3", "Only 5"], a: "3, 6, and 7", e: "To get the Natural Minor scale, we lower the 3rd, 6th, and 7th degrees of the Major scale by a half step each. These three notes create the minor's sad character." }
        ]
    },
    {
        id: 20,
        title: "20. Harmonic Minor Scale",
        content: "<p>Musicians in the classical era noticed that the last note of the Natural Minor was too weak in terms of gravitational pull toward the home chord. So they raised the 7th note of the Natural Minor scale by a half step, creating the Harmonic Minor scale. This small mathematical change instantly gives the scale a Middle Eastern flair, mystical, dramatic, and sometimes a tense heavy metal atmosphere.</p>",
        detailedContent: "<p><b>Analogy:</b> It's like suddenly sprinkling generous amounts of exotic Eastern spices on a sad dinner. The meal is still sad, but it now contains a mysterious, slightly tense, and much more powerful flavor (gravitational pull).</p>",
        questions: [
            { q: "Which note is raised in the Harmonic Minor compared to the Natural Minor?", options: ["The 7th note", "The 1st note", "The 4th note"], a: "The 7th note", e: "Harmonic Minor = Natural Minor + raised 7th degree. This single note change gives the scale its Middle Eastern-flavored mystical character." },
            { q: "What kind of feeling does it generally give?", options: ["Mystical / Middle Eastern", "Straight Pop", "Very cheerful jazz"], a: "Mystical / Middle Eastern", e: "The augmented 2nd interval between the 6th and 7th notes gives the Harmonic Minor its characteristic Middle Eastern/mystical feeling." },
            { q: "What is the purpose of raising the 7th note?", options: ["To strengthen the dominant chord", "To lower the volume", "To prevent the song from ending"], a: "To strengthen the dominant chord", e: "When the 7th note is raised, it becomes a leading tone and creates a strong pull to the tonic from a half step away. This strengthens the dominant (V) chord's resolution power." }
        ]
    },
    {
        id: 21,
        title: "21. Melodic Minor Scale",
        content: "<p>It was invented to smooth out the awkward Middle Eastern interval created by the Harmonic Minor and to achieve a smoother melody. Its rule is very interesting: when the scale is played ascending (going higher), the 6th and 7th notes are raised like the Major scale, but when descending (going lower), these notes revert back and the Natural Minor rules apply. It is very important for melodic fluidity in classical and jazz music.</p>",
        detailedContent: "<p><b>Analogy:</b> This scale is like a magical staircase. When you climb the stairs going up, your face smiles (the notes become major-like) and your steps open up. But the moment you start descending from the top, you feel the sky clouding over and you return home with sad (Natural Minor) steps.</p>",
        questions: [
            { q: "Which notes are raised when ascending in the Melodic Minor?", options: ["6 and 7", "2 and 3", "4 and 5"], a: "6 and 7", e: "In the Melodic Minor, the 6th and 7th degrees are raised when ascending - this eliminates the awkward augmented 2nd interval from the Harmonic Minor and makes the melody smooth." },
            { q: "What does the scale become when descending?", options: ["Natural Minor", "Major", "Harmonic Minor"], a: "Natural Minor", e: "The special rule of the Melodic Minor: the 6th and 7th are raised when ascending, but when descending they revert and the scale returns to Natural Minor." },
            { q: "In which music genre is it commonly seen?", options: ["Jazz", "Only Punk", "Only Rap"], a: "Jazz", e: "The Melodic Minor is heavily used in jazz music. Jazz musicians generally play the raised version both ascending and descending." }
        ]
    },
    {
        id: 22,
        title: "22. Chromatic Scale",
        content: "<p>The Chromatic Scale is the 12-note scale that progresses continuously in half-step intervals - the smallest interval in Western music - including every single black and white key on the piano in sequence. This scale does not have any emotional center (happy or sad). It is generally used to create tension, a sliding feel, or to build a bridge between two chords.</p>",
        detailedContent: "<p><b>Analogy:</b> This is the neutral, slippery state that results from mixing all the colors in the color palette together. Or it's like crawling up every single millimeter of a staircase without skipping any; a very smooth, emotionless, but mechanically flawless progression.</p>",
        questions: [
            { q: "How many notes does the Chromatic Scale consist of?", options: ["12", "7", "5"], a: "12", e: "The Chromatic Scale contains all 12 half steps in Western music (both black and white keys on the piano) in sequence." },
            { q: "What size are the steps?", options: ["All half steps", "Whole steps", "Two whole steps"], a: "All half steps", e: "In the Chromatic Scale, every step is a half step. This makes it the scale with the smallest intervals of all." },
            { q: "Is the Chromatic Scale in a specific major/minor key?", options: ["No, it contains all notes", "Only C Major", "Only A Minor"], a: "No, it contains all notes", e: "Since the Chromatic Scale contains all 12 notes, it has no specific tonal center. It is used for tension, sliding, or bridge effects." }
        ]
    },
    {
        id: 23,
        title: "23. Pentatonic Scale",
        content: "<p>In a normal 7-note scale (whether Major or Minor), some notes are very close to each other and create friction (dissonance) when played side by side. The Pentatonic Scale is a safe and universal scale created by removing these 2 'dangerous' notes and leaving only 5 notes that harmonize perfectly with each other. The Pentatonic scale exists in the music of virtually every culture in the world - Chinese, Japanese, Celtic, African, Blues, Rock.</p><p><b>Major Pentatonic:</b> We remove the 4th and 7th degrees from the normal Major scale. C Major Pentatonic example: C - D - E - G - A (F and B removed). Formula: Whole-Whole-1.5-Whole-1.5 steps. It sounds happy, open, and has a folk music quality. It is indispensable for country and folk guitar.</p><p><b>Minor Pentatonic:</b> We remove the 2nd and 6th degrees from the Natural Minor scale. A Minor Pentatonic example: A - C - D - E - G (B and F removed). Formula: 1.5-Whole-Whole-1.5-Whole steps. It sounds sad, gritty, and bluesy. 90% of rock and blues guitar solos are built on these 5 notes.</p><p>Interesting fact: A Minor Pentatonic and C Major Pentatonic contain the same 5 notes (A, C, D, E, G) - only the starting point (root note) is different. This is a relative relationship. The power of the Pentatonic lies in its simplicity: by knowing just 5 notes and playing them with rhythmic and dynamic variety, you can produce professional solos.</p>",
        detailedContent: "<p><b>Analogy:</b> Imagine you're bowling. With a normal 7-note scale, when you throw the ball, there's a risk of it falling into the gutters (playing a dissonant note). The Pentatonic Scale is the safety bumpers placed over those gutters - no matter how you throw the ball, you'll always hit a pleasant sound. The Major Pentatonic is a bright, cheerful bowling alley, while the Minor Pentatonic is a dimly lit bar bowling lane playing blues. Same game, different atmosphere.</p>",
        questions: [
            { q: "How many notes does the Pentatonic Scale have?", options: ["5", "7", "12"], a: "5", e: "'Penta' means 5 in Greek. The Pentatonic Scale is a universal 5-note scale created by removing 2 notes from a 7-note scale." },
            { q: "Why is it so widely preferred?", options: ["Low risk of mistakes, notes harmonize with each other", "It is very complex", "It is only used in classical music"], a: "Low risk of mistakes, notes harmonize with each other", e: "Since the dissonant intervals are removed from the Pentatonic Scale, the remaining 5 notes harmonize perfectly. This makes it ideal for improvisation." },
            { q: "Which degrees are removed from the Natural Minor for the Minor Pentatonic?", options: ["2nd and 6th", "1st and 5th", "3rd and 4th"], a: "2nd and 6th", e: "Minor Pentatonic = Natural Minor minus the 2nd and 6th degrees. For example, A Minor Pentatonic: A-C-D-E-G (B and F removed)." }
        ]
    },
    {
        id: 24,
        title: "24. Blues Scale",
        content: "<p>By adding just one extra note to the safe and risk-free Minor Pentatonic scale, we get that famous rebellious, gritty, and crying feel. This added tension note, lowered by a half step, is called the Blue Note (b5), and the scale grows to a total of 6 notes. This scale, which is the fundamental building block of Rock and Roll, Blues, and Heavy Metal, is the guitarists' favorite weapon.</p>",
        detailedContent: "<p><b>Analogy:</b> Imagine dripping just a single drop of extremely hot sauce (the Blue Note) onto a beautiful but ordinary dish. That one drop burns through the dish's safe character, stings your mouth a bit, but gives you that rebellious pleasure.</p>",
        questions: [
            { q: "What is the tension note in the Blues Scale called?", options: ["Blue Note", "Red Note", "Black Note"], a: "Blue Note", e: "The Blue Note is the flattened 5th degree (b5) that adds extra tension to the Blues Scale. It is the note that creates the rebellious character of blues and rock." },
            { q: "How many notes does the Blues Scale have?", options: ["6", "5", "7"], a: "6", e: "Blues Scale = Minor Pentatonic (5 notes) + Blue Note (b5). Total of 6 notes. Only 1 note is added to the Minor Pentatonic." },
            { q: "What note is the Blue Note theoretically?", options: ["b5 (Flat 5)", "M7 (Major 7)", "P4 (Perfect 4)"], a: "b5 (Flat 5)", e: "The Blue Note is the flattened 5th degree (b5 or #4). It creates a tritone interval, giving the scale its famous tense blues feel." }
        ]
    },
    {
        id: 25,
        title: "25. Whole Tone Scale",
        content: "<p>In this special scale, there are no half steps between any of the notes; every step is exactly 1 whole step apart. This symmetrical structure of 6 notes causes our brain to lose its sense of direction. Since there is no root note (center) to gravitate toward, it creates a feeling of floating in mid-air, dreaming, or being enchanted in the listener.</p>",
        detailedContent: "<p><b>Analogy:</b> It is that blurry staircase melody that plays in the background of old cartoons when a character falls asleep or suddenly remembers an old memory (flashback), feeling like a water wave.</p>",
        questions: [
            { q: "What are the intervals in the Whole Tone Scale?", options: ["All Whole Steps", "Whole-Half", "Only Half Steps"], a: "All Whole Steps", e: "In the Whole Tone Scale, every step is exactly 1 whole step. There are no half steps, which is why the sense of direction is lost." },
            { q: "What kind of feeling does it give?", options: ["Dreamy / Floating", "Very harsh and clear", "Middle Eastern"], a: "Dreamy / Floating", e: "Due to its symmetrical structure, the brain cannot establish a tonal center. This creates a floating, dreamy, and enchanted feeling." },
            { q: "How many notes does it consist of?", options: ["6", "7", "12"], a: "6", e: "The Whole Tone Scale consists of 6 notes. 6 x 2 half steps = 12 half steps = 1 octave. Since all intervals are equal, only 6 notes fit." }
        ]
    },
    {
        id: 26,
        title: "26. Church Modes",
        content: "<p>Modes involve changing only the starting point of a known scale without breaking its rules. For example, if you take the notes of the standard C Major scale (C-D-E-F-G-A-B) without changing anything, but start playing from D (D-E-F-G-A-B-C), you have entered a completely new and different-feeling Mode called Dorian.</p>",
        detailedContent: "<p><b>Analogy:</b> It's like looking at the same couch in the middle of a room from different angles, or wearing the same t-shirt inside out. The fabric (notes) is exactly the same, but since the viewpoint has changed, the pattern and style (feeling) projected outward has completely changed.</p>",
        questions: [
            { q: "What are Modes fundamentally?", options: ["Starting the same scale from a different note", "Entirely new notes", "Changing the BPM"], a: "Starting the same scale from a different note", e: "Modes change only the starting point (root note) of an existing scale without changing its notes. Each different starting point creates a different mode." },
            { q: "If you start the C Major scale from D, which mode is it?", options: ["D Dorian", "D Phrygian", "D Lydian"], a: "D Dorian", e: "Starting C Major notes from D gives D Dorian. Mode order: C=Ionian, D=Dorian, E=Phrygian, F=Lydian, G=Mixolydian, A=Aeolian, B=Locrian." },
            { q: "Which of the following is a mode name?", options: ["Mixolydian", "Fortissimo", "Staccato"], a: "Mixolydian", e: "The 7 church modes: Ionian, Dorian, Phrygian, Lydian, Mixolydian, Aeolian, Locrian. Fortissimo is a dynamic, Staccato is an articulation term." }
        ]
    },
    {
        id: 27,
        title: "27. Non-Western Modes",
        content: "<p>There are worlds far beyond the whole and half step system that forms the mathematical foundation of Western music. Turkish/Arabic Maqams, Indian Ragas, or traditional Japanese scales contain 'quarter tones' or 'microtones' hidden between the piano keys. Therefore, it is theoretically impossible to perfectly perform these modes on a standard piano or guitar.</p>",
        detailedContent: "<p><b>Analogy:</b> Think of Western music as a digital staircase with black and white keys. Non-Western modes have invisible micro-steps right between those steps that require stepping on air to proceed. A sliding violin bow or the human voice can easily produce these in-between tones.</p>",
        questions: [
            { q: "What is commonly found in non-Western music?", options: ["Quarter tones / Microtones", "Only piano", "Only whole steps"], a: "Quarter tones / Microtones", e: "Turkish/Arabic maqams and Indian ragas contain quarter tones (microtones) between the piano keys. These tones don't exist in Western music's 12-note system." },
            { q: "What is the scale/mode system in Indian music called?", options: ["Raga", "Fugue", "Rondo"], a: "Raga", e: "A Raga is the melodic framework system of Indian music. Each raga contains specific notes, rules, and emotional characters. Fugue is a Western form, Rondo is a song structure." },
            { q: "Can these modes be perfectly played on a piano?", options: ["No, the piano has no quarter tones", "Yes", "Only with black keys"], a: "No, the piano has no quarter tones", e: "A piano has only 12 equally tempered notes. Instruments without fixed frets, like the violin, oud, or the human voice, are needed to produce quarter tones." }
        ]
    },
    {
        id: 28,
        title: "28. Basic Intervals",
        content: "<p>In music, an Interval refers to the pitch (frequency) distance between two different notes. We find the name of the interval by counting on our fingers. For example, if we play C and then G, counting C-D-E-F-G gives us 5 steps, so it is called a 5th. When we go 8 notes away, we find the Octave, which is the higher or lower version of the same note.</p>",
        detailedContent: "<p><b>Analogy:</b> Think of intervals like centimeter marks on a ruler. Your starting point (0) is your root note. The number of steps you jump from there to the target determines the name of the interval. Intervals draw the width of music.</p>",
        questions: [
            { q: "What is the distance between two notes called?", options: ["Interval", "Chord", "Dynamics"], a: "Interval", e: "An Interval is the pitch difference between two notes. A chord is multiple notes played simultaneously, and dynamics is volume." },
            { q: "What is the higher or lower version of the same note called?", options: ["Octave (8th)", "2nd", "12th"], a: "Octave (8th)", e: "An Octave is the 12-half-step distance to the higher or lower version of the same named note. The frequency exactly doubles." },
            { q: "What interval is C to E?", options: ["3rd (C-D-E)", "5th", "2nd"], a: "3rd (C-D-E)", e: "Interval calculation: we count from the starting note. C(1)-D(2)-E(3) = a 3rd. C to G is C-D-E-F-G = a 5th." }
        ]
    },
    {
        id: 29,
        title: "29. Major, Minor & Perfect Intervals",
        content: "<p>Intervals have not only numerical sizes but also character (color) names. Intervals numbered 1, 4, 5, and 8 are structurally so unshakable that they are called Perfect. However, intervals 2, 3, 6, and 7 are variable; if they are a half step wider, they take on a Major (bright and happy) character, and if they are a half step narrower, they become Minor (small and sad).</p>",
        detailedContent: "<p><b>Analogy:</b> Perfect intervals are like the unshakable concrete main columns of a house. Major and Minor intervals are the wallpaper and paint applied inside those rooms. It's not the columns that determine whether the house looks cheerful or gloomy, but rather the paint (the 3rds, 6ths) that decides.</p>",
        questions: [
            { q: "Which intervals are called Perfect?", options: ["1, 4, 5, 8", "2, 3, 6, 7", "Only 3"], a: "1, 4, 5, 8", e: "Unison (1st), 4th, 5th, and Octave (8th) intervals are called Perfect. These intervals are very stable and unshakable in structure." },
            { q: "Which interval determines whether a chord sounds happy or sad?", options: ["3rd", "Octave", "Unison"], a: "3rd", e: "The 3rd interval determines the character of the chord: Major 3rd = happy, Minor 3rd = sad. This single note difference changes the entire chord's emotion." },
            { q: "What happens when a Major interval is lowered by a half step?", options: ["It becomes Minor", "It becomes Perfect", "It disappears"], a: "It becomes Minor", e: "When a Major interval is reduced by a half step, it becomes Minor. For example, Major 3rd (4 half steps) becomes Minor 3rd (3 half steps)." }
        ]
    },
    {
        id: 30,
        title: "30. Augmented & Diminished Intervals",
        content: "<p>If you force a solid Perfect interval or an already large Major interval to expand by a half step further, the resulting tense distance is called an Augmented interval. Conversely, if you force a Perfect or Minor interval to shrink, a Diminished interval is formed. The most famous of these is the Tritone, a Diminished 5th, which is extremely dissonant.</p>",
        detailedContent: "<p><b>Analogy:</b> The Tritone (Diminished 5th) interval creates such fear, discomfort, and tension in the listener that it is said to have been officially banned in medieval churches, referred to as 'Diabolus in Musica' (The Devil in Music).</p>",
        questions: [
            { q: "What happens when a Perfect 5th is lowered by a half step?", options: ["Diminished 5th", "Augmented 5th", "Major 5th"], a: "Diminished 5th", e: "When a Perfect interval is reduced, it becomes Diminished. Perfect 5th (7 half steps) becomes Diminished 5th (6 half steps = Tritone)." },
            { q: "What kind of effect does the Tritone interval create?", options: ["Tense and diabolical", "Peaceful", "Cheerful"], a: "Tense and diabolical", e: "The Tritone (6 half steps) is the most dissonant interval. In the Middle Ages, it was called 'Diabolus in Musica' (The Devil in Music) and its use was reportedly banned." },
            { q: "What name does an interval take when it is expanded by a half step?", options: ["Augmented", "Diminished", "Minor"], a: "Augmented", e: "Augmented = expanded. When a Perfect or Major interval is expanded by a half step, it becomes Augmented. The opposite (shrinking) is Diminished." }
        ]
    },
    {
        id: 31,
        title: "31. Major & Minor Triads",
        content: "<p>A Triad is the general name given to 3-note chords that form the cornerstone of Western music. Mathematically, it is formed by playing the Root note (1), a 3rd interval, and a 5th interval simultaneously. If the middle note is a Major 3rd, the chord is a happy-sounding Major Chord (e.g., C-E-G); if the middle note is a Minor 3rd, the chord is a sad-sounding Minor Chord (e.g., C-Eb-G).</p>",
        detailedContent: "<p><b>Analogy:</b> You can think of triads as three-wheeled bicycles. To ride safely (harmoniously) on the highway, all three wheels must touch the road at the same time. The middle steering wheel (the 3rd note) alone determines which direction (happy or sad) the bicycle will go.</p>",
        questions: [
            { q: "How many notes does a Triad consist of?", options: ["3", "4", "2"], a: "3", e: "Triad = three notes. Consisting of the Root (1), 3rd, and 5th - a total of 3 notes. 4-note chords are 7th chords." },
            { q: "What note makes the difference between a Major and Minor triad?", options: ["The middle 3rd note", "The root note at the bottom", "The 5th note on top"], a: "The middle 3rd note", e: "Major triad = Major 3rd + Minor 3rd (e.g., C-E-G). Minor triad = Minor 3rd + Major 3rd (e.g., C-Eb-G). The difference is in the middle 3rd note." },
            { q: "What are the notes of a C Major triad?", options: ["C-E-G", "C-Eb-G", "C-F-A"], a: "C-E-G", e: "C Major = C(root) + E(major 3rd) + G(perfect 5th). C-Eb-G is the C Minor triad (Eb = lowered 3rd)." }
        ]
    },
    {
        id: 32,
        title: "32. Chord Inversions",
        content: "<p>We don't always have to play a chord starting from its root note; we can rearrange the order of the notes that make up the chord. This is called a Chord Inversion. In the first inversion (1st Inversion), the bottom root note is moved to the top (instead of C-E-G, it becomes E-G-C). In the second inversion (2nd Inversion), the second note is also moved to the top. The chord's name never changes, but its tone becomes smoother.</p>",
        detailedContent: "<p><b>Analogy:</b> It's like rearranging the words in a sentence. Saying 'I love you' (Root Position) and 'You, I love' (Inversion) mean exactly the same thing and don't alter the feelings. However, the flow of the sentence, the way it sounds, and its poetic quality change. It makes transitions much smoother.</p>",
        questions: [
            { q: "Does playing E-G-C instead of C-E-G change the chord's name?", options: ["No", "Yes", "Sometimes"], a: "No", e: "An inversion changes the note order but the chord remains the same. E-G-C is still a C Major chord, just in 1st inversion." },
            { q: "What is the main purpose of using inversions?", options: ["To smooth out chord transitions", "To speed up the song", "To increase volume"], a: "To smooth out chord transitions", e: "With inversions, fingers use the shortest path between chords, voice leading improves, and the music sounds more flowing." },
            { q: "What is 2nd Inversion?", options: ["Root and 3rd moved to top (G-C-E)", "Only the 5th is deleted", "Everything is deleted"], a: "Root and 3rd moved to top (G-C-E)", e: "Root position: C-E-G. 1st inversion: E-G-C (root on top). 2nd inversion: G-C-E (root and 3rd on top, 5th on bottom)." }
        ]
    },
    {
        id: 33,
        title: "33. Arpeggio",
        content: "<p>If we press all the notes of a chord (e.g., the C, E, and G keys) at the same time in one stroke, this is called a Block Chord. However, if instead of pressing these notes simultaneously, we choose to play them one at a time in sequence with a specific rhythm, this is called an Arpeggio. Plucking guitar strings one by one or walking the fingers in sequence on the piano is a classic arpeggio, and it makes the music more melodic.</p>",
        detailedContent: "<p><b>Analogy:</b> Think of a massive multi-layered burger. Taking a single huge bite of the entire burger at once is playing a Block Chord. But if you take it apart and eat the bun first, then the cheese, then the patty one at a time in order, that is an Arpeggio.</p>",
        questions: [
            { q: "What is it called when you play chord notes in sequence?", options: ["Arpeggio", "Syncopation", "Staccato"], a: "Arpeggio", e: "An Arpeggio is playing chord notes one at a time rather than simultaneously. Syncopation is a rhythm technique, Staccato is a short and detached playing technique." },
            { q: "What does an Arpeggio add to music?", options: ["Melodic fluidity", "Explosive power", "Silence"], a: "Melodic fluidity", e: "An Arpeggio adds melodic fluidity and movement to music by playing block chord notes one at a time. Very common for guitar and piano." },
            { q: "What is it called when you press all notes at the same time?", options: ["Block Chord", "Arpeggio", "Scale"], a: "Block Chord", e: "Block chord = all notes at once. Arpeggio = notes in sequence. A scale is playing all notes of a scale in order." }
        ]
    },
    {
        id: 34,
        title: "34. Seventh Chords (7th Chords)",
        content: "<p>The flavor that normal 3-note Triad chords give to music is generally clean and simple. Musicians enriched these chords by adding the 7th note of the scale to create more complex 4-note structures. These are called Seventh Chords (7th Chords). They are categorized as Major 7th, Minor 7th, and Dominant 7th. They add a much more luxurious, deep, warm, and jazzy texture to the music.</p>",
        detailedContent: "<p><b>Analogy:</b> Think of classic 3-note chords as a solid three-wheeled bicycle. When you add a fourth wheel (the 7th note), you've essentially transformed it into a fully equipped, luxury, shock-absorbed automobile. The ride becomes much cooler and more comfortable.</p>",
        questions: [
            { q: "How many notes do Seventh Chords have?", options: ["4", "3", "5"], a: "4", e: "Seventh chords = triad (3 notes) + 7th degree = 4 notes. They offer richer and more complex harmony than triads." },
            { q: "How do they generally sound?", options: ["Rich, Jazzy, and Luxurious", "Very simple", "Primitive"], a: "Rich, Jazzy, and Luxurious", e: "7th chords are the fundamental building block of jazz music. They offer a much richer, deeper, and more sophisticated harmony compared to triads." },
            { q: "Which note turns a C Major chord into CMaj7?", options: ["B (Ti)", "A (La)", "D (Re)"], a: "B (Ti)", e: "CMaj7 = C-E-G-B. The 7th note of the C scale is B. The B note creates a Major 7th interval. If it were Bb, it would be a Dominant 7th." }
        ]
    },
    {
        id: 35,
        title: "35. Advanced Chords (9th, 11th, 13th & Sus)",
        content: "<p>These chords represent the peaks of music theory and are generally used by jazz masters. Sus (Suspended) chords remove the middle 3rd note that determines the chord's direction and replace it with the 2nd or 4th note, creating a feeling of suspension and indecision. 9th, 11th, and 13th chords continue stacking notes on top of 7th chords like building a skyscraper.</p>",
        detailedContent: "<p><b>Analogy:</b> Sus chords are like suspense scenes in movies; you don't know if the killer will open the door or leave, there's indecision in the air. 13th chords are like adding massive modifications to a luxury car - a spoiler, neon lights, and a nitrous tank - creating a very dense harmony.</p>",
        questions: [
            { q: "Which note is removed in Sus chords?", options: ["The middle 3rd", "The root note", "The 5th"], a: "The middle 3rd", e: "In Sus (Suspended) chords, the 3rd note is removed and replaced with the 2nd or 4th note (Sus2 or Sus4). Without a 3rd, the chord is neither major nor minor." },
            { q: "What does a Sus chord create?", options: ["Suspension / Tension", "A definite ending", "An octave"], a: "Suspension / Tension", e: "Sus chords create an unresolved tension because the major/minor direction is unclear. They typically resolve to a normal major or minor chord afterward." },
            { q: "In which genre are 13th chords most commonly found?", options: ["Jazz", "Lullaby", "March"], a: "Jazz", e: "9th, 11th, and 13th chords are fundamental building blocks of jazz music. A 13th chord contains 7 different notes and is an extremely rich harmony." }
        ]
    },
    {
        id: 36,
        title: "36. Basic Forms (Binary, Ternary)",
        content: "<p>In music, Form refers to how the sections of a song or piece are organized and structured. If a song consists of only two different parts, an A section and a B section (A-B), this is called Binary Form. If the song starts with section A, continues with section B, and then returns to the familiar section A to close (A-B-A), this is called Ternary Form.</p>",
        detailedContent: "<p><b>Analogy:</b> Ternary (A-B-A) form is like a person's daily routine. When you wake up in the morning, you're in your own home (A), then you go to work or school where different things happen (B), but at the end of the day, you return to the same home that feels safe (A) to rest.</p>",
        questions: [
            { q: "What is the A-B-A structure called?", options: ["Ternary", "Binary", "Rondo"], a: "Ternary", e: "Ternary = Three-part form (A-B-A). A theme is presented, a different section follows, then the first theme returns. Binary = A-B (two parts), Rondo = A-B-A-C-A (recurring)." },
            { q: "What is a form consisting of only A and B called?", options: ["Binary", "Fugue", "Verse"], a: "Binary", e: "Binary form = A-B. The simplest structure consisting of two different sections. Fugue is a complex polyphonic form, Verse is a section of a song." },
            { q: "What does Form (Song Structure) refer to?", options: ["The order of song sections", "The BPM", "The notes"], a: "The order of song sections", e: "Form refers to how the sections (A, B, C, etc.) of a musical work are ordered and structured. BPM is tempo, notes refer to pitch." }
        ]
    },
    {
        id: 37,
        title: "37. Advanced Forms 1 (Rondo, Sonata)",
        content: "<p>As section structures grow longer, Rondo form comes into play (A-B-A-C-A). Here, the main idea (A) is continuously repeated while new sections (B, C) are inserted between them; Beethoven's Fur Elise is a classic rondo. Sonata Allegro is a much more epic form; it progresses through the Exposition (Presentation of the main idea), Development (Where the idea is broken apart and battled), and Recapitulation (The triumphant return of the original idea).</p>",
        detailedContent: "<p><b>Analogy:</b> Rondo is like a classic pop song that keeps returning to the chorus. Sonata form is like a full-length superhero movie. First, we meet the hero and villain (Exposition), then they fight an epic battle for an hour (Development), and finally the hero wins (Recapitulation).</p>",
        questions: [
            { q: "What is the A-B-A-C-A form called?", options: ["Rondo", "Binary", "Fugue"], a: "Rondo", e: "In Rondo form, the main theme (A) keeps returning, with different sections (B, C) inserted between. A-B-A-C-A is the classic Rondo structure." },
            { q: "What is the battle/development section of Sonata form called?", options: ["Development", "Exposition", "Coda"], a: "Development", e: "Sonata form: Exposition, Development, Recapitulation. The Development is the dramatic section where themes are broken apart and explored." },
            { q: "What form is Fur Elise generally in?", options: ["Rondo", "Binary", "Blues"], a: "Rondo", e: "Beethoven's Fur Elise is in classic Rondo form (A-B-A-C-A). The familiar main theme continuously returns." }
        ]
    },
    {
        id: 38,
        title: "38. Advanced Forms 2 (Fugue)",
        content: "<p>It is the most mathematical and complex compositional form in music history. J.S. Bach is considered the master of this form. A Fugue is a dense polyphonic structure where a single melody called the Subject is played in sequence across different voices (first soprano, then alto, then bass), layering on top of each other as if chasing one another. Although the voices overlap, they never mathematically clash.</p>",
        detailedContent: "<p><b>Analogy:</b> It's like a Canon song sung in a large echo chamber. You start a sentence, and when you're in the middle of it, someone else begins the same sentence from the start, then a third person enters. The result is a wonderfully crowded yet harmonious cascade of words.</p>",
        questions: [
            { q: "What is the main theme in a Fugue called?", options: ["Subject", "Object", "Predicate"], a: "Subject", e: "In a Fugue, the main melody is called the 'Subject.' The Subject is repeated in sequence across different voices to create a polyphonic texture." },
            { q: "Who is the master of the Fugue form?", options: ["Bach", "Mozart", "Chopin"], a: "Bach", e: "J.S. Bach is considered the greatest master of the fugue form. 'The Art of Fugue' and 'The Well-Tempered Clavier' are the pinnacle of this form." },
            { q: "What is the texture of a Fugue?", options: ["Polyphonic (Multi-voiced)", "Monophonic", "Chordal"], a: "Polyphonic (Multi-voiced)", e: "A Fugue is entirely polyphonic in structure. Multiple independent melodic lines progress simultaneously. Monophonic = single voice, Chordal = vertical harmony." }
        ]
    },
    {
        id: 39,
        title: "39. Voice Leading",
        content: "<p>When transitioning from one chord to another in a song, rather than lifting your fingers off the piano and flinging them to the farthest point, Voice Leading is the art of finding the shortest path between notes, keeping common tones stationary, and sliding voices smoothly. Thanks to Voice Leading, the harmonic structure of the song flows like a smooth river rather than sounding choppy to the listener's ear.</p>",
        detailedContent: "<p><b>Analogy:</b> It's like driving from one end of the city to the other - instead of taking all the highways and making the trip longer, you open Google Maps and take the hidden shortcut through back streets. You reach the destination with minimal effort and maximum flow.</p>",
        questions: [
            { q: "What is the main purpose of Voice Leading?", options: ["To make transitions smooth and minimal in movement", "To play fast", "To jump far"], a: "To make transitions smooth and minimal in movement", e: "Voice Leading is the art of moving notes the shortest distance during chord transitions. The goal is: fluidity, minimum movement, and smooth voice flow." },
            { q: "What do you do when common tones are found?", options: ["Keep them stationary", "Change them immediately", "Delete them"], a: "Keep them stationary", e: "The fundamental rule of Voice Leading: if there is a common note between two chords, that note stays in place. This makes the transition as smooth as possible." },
            { q: "Which era's fundamental rule is it?", options: ["Baroque/Classical", "Techno", "Only Rock"], a: "Baroque/Classical", e: "Voice Leading rules were systematized in the Baroque and Classical periods (Bach, Mozart, Haydn). They still form the foundation of chord arrangements today." }
        ]
    },
    {
        id: 40,
        title: "40. Four-Part Writing (Part Writing)",
        content: "<p>In this discipline that forms the foundation of Classical era composition, music is written in 4 different horizontal lines: Soprano, Alto, Tenor, and Bass (SATB). While each of these four voices must create a beautiful melody on its own, they must also form perfect chords vertically. While doing this, voices making parallel 5ths or parallel octaves that overlap each other is strictly forbidden by definite rules.</p>",
        detailedContent: "<p><b>Analogy:</b> Think of this as 4 cars driving at 75 mph on a 4-lane highway. The cars (voices) can change lanes, speed up, or slow down, but they must never crash into each other (dissonance) or make unnecessary dangerous lane changes.</p>",
        questions: [
            { q: "What does SATB stand for in four-part writing?", options: ["Soprano, Alto, Tenor, Bass", "Just four drums", "Sol, A, Ti, B"], a: "Soprano, Alto, Tenor, Bass", e: "SATB = Soprano (highest female voice), Alto (lower female voice), Tenor (higher male voice), Bass (lowest male voice). It is the standard arrangement for choral and harmony writing." },
            { q: "Which movement is strictly forbidden in Part Writing?", options: ["Parallel 5ths and Octaves", "Contrary motion", "Inversions"], a: "Parallel 5ths and Octaves", e: "Parallel 5ths and octaves destroy the independence of voices - two voices sound like one. This is why they are forbidden in classical harmony rules." },
            { q: "What are the highest and lowest voices called?", options: ["Outer Voices", "Inner Voices", "Sus"], a: "Outer Voices", e: "Soprano (top) and Bass (bottom) are the outer voices. The ear hears these two voices the most, which is why they are the most important lines in voice leading." }
        ]
    },
    {
        id: 41,
        title: "41. Roman Numerals",
        content: "<p>When analyzing music, we express chords not with absolute letter names like C, F, G, but with Roman numerals like I, IV, V that indicate their mathematical position within the scale. This system allows us to understand the function of chords even when the song changes key. Major or Augmented chords are written with uppercase (I, IV, V), while Minor or Diminished chords are written with lowercase (ii, vi, vii°).</p>",
        detailedContent: "<p><b>Analogy:</b> Chord names (C, F) are like the personal names of company employees. Roman numerals represent their positions within the company (CEO, Intern). Even if the employee's name changes, the Number 1 Boss (I) of that company is always the most authoritative person. That's how the system works.</p>",
        questions: [
            { q: "What type are the I, IV, V chords generally?", options: ["Major", "Minor", "Diminished"], a: "Major", e: "In a Major key, the I, IV, and V degrees are Major chords. They form the skeleton of the song. ii, iii, vi are Minor, and vii° is Diminished." },
            { q: "What do lowercase Roman numerals (ii, vi) indicate?", options: ["Minor", "Major", "Augmented"], a: "Minor", e: "Roman numeral rule: UPPERCASE (I, IV, V) = Major chord. lowercase (ii, iii, vi) = Minor chord. The ° symbol = Diminished." },
            { q: "Which numeral represents the tonal center itself?", options: ["I (One)", "V (Five)", "VII"], a: "I (One)", e: "The I (Tonic) chord is like the home and center of the key. All musical tensions ultimately resolve to I. V (Dominant) is the chord that creates the strongest pull toward I." }
        ]
    },
    {
        id: 42,
        title: "42. Non-Chord Tones",
        content: "<p>A melody doesn't always have to be limited to the notes of the chord playing underneath it. Short-duration notes that don't belong to the chord but are used to embellish the melody are called Non-Chord Tones. For example, a note that passes between two chord tones is called a Passing Tone, one that touches the neighboring note and returns is a Neighbor Tone, and one that extends from the previous chord creating tension is called a Suspension.</p>",
        detailedContent: "<p><b>Analogy:</b> It's like walking on sidewalk tiles (chord tones) and briefly stepping on the grass beside the sidewalk (non-chord tone) for just a moment before continuing on the sidewalk. It adds color to your walk, but you can't stay on the grass for too long.</p>",
        questions: [
            { q: "What is a note that passes between two chord tones called?", options: ["Passing Tone", "Root note", "Octave"], a: "Passing Tone", e: "A Passing Tone is a transitional note that fills the gap between two chord tones. Think of it like a step: D is a passing tone when going from C to E." },
            { q: "What is a note that hangs over from the previous chord and creates tension called?", options: ["Suspension", "Passing Tone", "Rondo"], a: "Suspension", e: "A Suspension is when a note from the previous chord 'hangs over' into the new chord, creating tension. It then resolves to a chord tone." },
            { q: "What purpose do Non-Chord Tones serve?", options: ["They embellish and smooth out the melody", "They silence the song", "They destroy the chord"], a: "They embellish and smooth out the melody", e: "Non-Chord Tones add color, ornamentation, and fluidity to the melody. They are used briefly and don't disrupt the chord structure." }
        ]
    },
    {
        id: 43,
        title: "43. Cadences",
        content: "<p>Chord progressions that signal to the listener that a musical phrase has ended are called Cadences (Punctuation marks). If you make a very strong transition from the 5th chord to the 1st chord (V to I), this is a Perfect Cadence - like a definitive period (.) at the end of a sentence. But if you end the phrase on the V chord and leave it hanging there, this is a Half Cadence - like a comma (,), signaling that the story will continue.</p>",
        detailedContent: "<p><b>Analogy:</b> A Perfect Cadence (V to I) is like arriving home safely after a very long journey full of difficult adventures and obstacles. You relax because you're home, the music has ended. A Half Cadence is standing at the door but not going in.</p>",
        questions: [
            { q: "What is the transition from V (Fifth) to I (First) chord called?", options: ["Perfect Cadence", "Half Cadence", "Deceptive Cadence"], a: "Perfect Cadence", e: "V to I is a Perfect Cadence (also called Authentic Cadence). It creates the strongest sense of ending in music. Like a period (.) at the end of a sentence." },
            { q: "What stops on the V chord and feels unfinished?", options: ["Half Cadence", "Perfect Cadence", "Modulation"], a: "Half Cadence", e: "A Half Cadence stops on the V chord and feels incomplete/suspended. It's like a comma (,) - giving the feeling the story will continue." },
            { q: "Where are Cadences found?", options: ["At the end of sections or phrases", "At the beginning of the song", "Only in drums"], a: "At the end of sections or phrases", e: "Cadences occur at the end of musical phrases or sections. Think of them as punctuation marks that signal the end of a sentence." }
        ]
    },
    {
        id: 44,
        title: "44. Modal Interchange",
        content: "<p>This is an advanced harmony technique frequently used in popular music. While a song is progressing in a completely happy Major key, the composer suddenly plays a sad chord borrowed from the parallel minor scale with the same root, catching the listener off guard. For example, suddenly playing a sad F Minor (iv) chord in the middle of a very happy song in C Major will add an incredibly dramatic and intense emotion to the song.</p>",
        detailedContent: "<p><b>Analogy:</b> You're cooking at your own house (in a Major key) but you run out of salt. You go outside, knock on the neighbor's door across the street (the parallel minor key), and borrow a cup of salt (a different chord). That salt will add a brand new flavor (emotion) that your own house didn't have.</p>",
        questions: [
            { q: "What is it called when you borrow a chord from the parallel scale?", options: ["Modal Interchange", "Arpeggio", "Fugue"], a: "Modal Interchange", e: "Modal Interchange is borrowing a chord from the parallel scale with the same root (Major to Minor or vice versa). It is widely used for dramatic effect in pop music." },
            { q: "What kind of feeling does it create?", options: ["Surprise and drama", "Extreme joy", "Nothing"], a: "Surprise and drama", e: "Modal Interchange surprises the listener by suddenly playing a sad chord in a happy key. Radiohead and The Beatles used this technique extensively." },
            { q: "What happens when iv (lowercase 4) is played in C Major?", options: ["Modal Interchange occurs", "The song ends", "The tempo speeds up"], a: "Modal Interchange occurs", e: "In C Major, the IV chord is F Major. iv (lowercase) is F Minor - this is borrowed from C Minor. This is Modal Interchange." }
        ]
    },
    {
        id: 45,
        title: "45. Secondary Dominant",
        content: "<p>Normally, only the 5th chord of the scale (Dominant) strongly pulls us toward the 1st chord. However, with the Secondary Dominant technique, when we want to go to any target chord within the song (for example, the 6th chord), we temporarily play that target chord's own 5th to create an even stronger gravitational pull. This technique builds a bridge in music that creates an incredibly professional, compelling, and inevitable sense of progression.</p>",
        detailedContent: "<p><b>Analogy:</b> Think of the target chord as a very important VIP guest. Instead of the guest simply walking in, it's like rolling out a grand red carpet right before their arrival. The red carpet (Secondary Dominant) makes the guest's entrance spectacular.</p>",
        questions: [
            { q: "What is it called when you play the V of a target chord?", options: ["Secondary Dominant", "Modal Interchange", "Passing Tone"], a: "Secondary Dominant", e: "A Secondary Dominant is temporarily playing the V (dominant) chord of the target chord. It is notated as V/vi (the dominant of vi)." },
            { q: "What purpose does it serve?", options: ["It strengthens the pull of the transition", "It mutes the sound", "It slows the tempo"], a: "It strengthens the pull of the transition", e: "A Secondary Dominant dramatically increases the gravitational pull toward the target chord. It creates a compelling and inevitable progression instead of a normal transition." },
            { q: "What type are Secondary Dominant chords usually?", options: ["Major or Dominant 7th", "Diminished", "Only Minor"], a: "Major or Dominant 7th", e: "Secondary Dominants are always Major or Dominant 7th (V7) chords because the dominant function can only create strong pull with these structures." }
        ]
    },
    {
        id: 46,
        title: "46. Counterpoint",
        content: "<p>Literally meaning 'Note against note,' it is the backbone of polyphonic music. Counterpoint is the art of playing multiple independent melodies simultaneously in harmony with each other, following mathematical rules without friction. There are 5 types (Species) in total. The 1st Species is the simplest, where 1 note is played against 1 note. In advanced species, rhythms become complex and delays begin, but harmony is never broken.</p>",
        detailedContent: "<p><b>Analogy:</b> Imagine two friends walking side by side and talking about completely different topics, yet the words falling from their lips merge in the air to create a wonderful rhyming poem. The voices are independent, but the resulting whole is flawless.</p>",
        questions: [
            { q: "What does Counterpoint literally mean?", options: ["Note against note", "Keeping rhythm", "Silence"], a: "Note against note", e: "Counterpoint comes from the Latin 'punctus contra punctum' = note against note. It is the harmonious coexistence of multiple independent melodies." },
            { q: "How does the 1st Species (First Species) progress?", options: ["1 note against 1 note", "1 note against 4 notes", "With delays"], a: "1 note against 1 note", e: "First Species is the simplest counterpoint type: for every note in one melody, the other voice also plays 1 note. There are 5 Species total, becoming progressively more complex." },
            { q: "What type of music is it the foundation of?", options: ["Polyphonic (Multi-voiced)", "Monophonic", "Pop with chords"], a: "Polyphonic (Multi-voiced)", e: "Counterpoint is the foundation of polyphonic (multi-voiced) music. Multiple independent melodic lines progress simultaneously. It is the most important writing technique of the Baroque era." }
        ]
    },
    {
        id: 47,
        title: "47. Orchestration 1 (Families & Score Order)",
        content: "<p>Orchestration is the art of distributing a written musical work among over 100 musicians in a full symphony orchestra. To prevent chaos, there is a strict page layout called 'Score Order.' In the score that the conductor reads, instrument families are arranged from top to bottom in a standard order: Woodwinds (Flute, Oboe), Brass (Horn, Trumpet), Percussion, and at the bottom, Strings (Violins).</p>",
        detailedContent: "<p><b>Analogy:</b> Imagine the orchestrator as a master film director. They have a beautiful script (melody) in hand, but they decide whether to have a tough warrior or a crying child deliver those lines. The instrument choices define the atmosphere of the film.</p>",
        questions: [
            { q: "Which family is at the top of the score?", options: ["Woodwinds", "Strings", "Percussion"], a: "Woodwinds", e: "Standard Score Order: Woodwinds (top), Brass, Percussion, Strings (bottom). This order is standardized worldwide." },
            { q: "Who is at the bottom?", options: ["Strings", "Piano", "Brass"], a: "Strings", e: "Strings are at the bottom of the score. They are the largest family in the orchestra and carry the harmonic foundation." },
            { q: "What is the art of distributing notes among instruments called?", options: ["Orchestration", "Fugue", "Arpeggio"], a: "Orchestration", e: "Orchestration is the art of distributing a musical work among instruments and choosing colors/timbres. Fugue is a form, Arpeggio is a playing technique." }
        ]
    },
    {
        id: 48,
        title: "48. Orchestration 2 (Transposing Instruments)",
        content: "<p>The most confusing part of orchestration is Transposing Instruments. Instruments like the Clarinet, Horn, and Saxophone read the 'C' written on the page in their own physical language and produce a different note (such as Bb or F). Therefore, the orchestrator intentionally writes the notes shifted (wrong) for these instruments so that when played, they meet the rest of the orchestra at the correct pitch.</p>",
        detailedContent: "<p><b>Analogy:</b> These musicians are actors on set who speak an entirely foreign language (different alphabet). To have them say 'Hello' in English, you need to write the equivalent in their own language (the transposed version) in the script so they speak the common language on stage.</p>",
        questions: [
            { q: "What are instruments called that produce a different note than what's written?", options: ["Transposing Instruments", "Broken Instruments", "Atonal"], a: "Transposing Instruments", e: "Transposing instruments (clarinet, horn, saxophone) produce a different sound than what is written on the page. This stems from their physical construction, not a defect." },
            { q: "When a Bb Clarinet reads 'C,' what sound does it produce?", options: ["Bb (B flat)", "C", "G"], a: "Bb (B flat)", e: "A Bb Clarinet sounds exactly 1 whole step (2 half steps) lower than written. It reads 'C' but 'Bb' is heard. The orchestrator must account for this." },
            { q: "Whose job is it to ensure this alignment?", options: ["The Orchestrator/Arranger", "The Audience", "The Drummer"], a: "The Orchestrator/Arranger", e: "Transposition calculations are entirely the responsibility of the orchestrator/arranger. They must know the transposition difference for each instrument when writing the score." }
        ]
    },
    {
        id: 49,
        title: "49. Orchestration 3 (Instrument Capabilities)",
        content: "<p>A good orchestrator doesn't just distribute notes; they also know the physical capacity, strengths, and weaknesses of each instrument like the back of their hand. For example, a Flute can move very quickly but produces only one note at a time. A Harp gives a fairy-tale quality but cannot play chromatic passages quickly. A Trombone can perform an impressive glissando (slide) but spaces must be left in between for the player to breathe.</p>",
        detailedContent: "<p><b>Analogy:</b> It's like every car in a car race having different stats. A truck has a lot of power but can't take a Formula 1 corner at that speed. Writing very high, soaring violin solos for the Tuba instrument is physically impossible; every instrument has its limits.</p>",
        questions: [
            { q: "What should an orchestrator know about instruments?", options: ["Their limits and capabilities", "How much they cost", "Where they are manufactured"], a: "Their limits and capabilities", e: "A good orchestrator must know every instrument's range, speed capacity, strong/weak registers, and physical limitations." },
            { q: "Which instrument is famous for the glissando (slide)?", options: ["Trombone", "Piano", "Bell"], a: "Trombone", e: "The Trombone, thanks to its slide mechanism, is one of the rare instruments that can smoothly glide (glissando) between notes." },
            { q: "What is the biggest advantage for String instruments (Violin, etc.)?", options: ["They don't need to breathe", "They are very loud", "They can only play one note"], a: "They don't need to breathe", e: "String players use a bow, so they don't need to breathe. This allows them to play uninterrupted long melodies and infinite legato." }
        ]
    },
    {
        id: 50,
        title: "50. Atonal & Polytonal Harmony",
        content: "<p>This is the most extreme and modern point of music theory. In Atonal music (12-Tone System), there is no happy or sad home (Root note/Tonic) to resolve to, as in classical music. All 12 notes on the keyboard are completely equal and establishing a center is strictly forbidden. Polytonal harmony means one half of the orchestra plays in one key while the other half simultaneously plays in a completely different, opposing key.</p>",
        detailedContent: "<p><b>Analogy:</b> Classical Tonal music is like Earth with gravity; if you jump, you eventually fall back to the ground (the Root note). Atonal music is the weightless void of space; there is no down, no up, and no ground. There are only 12 equal directions floating in the void and complex mathematics.</p>",
        questions: [
            { q: "What is music without a tonal center called?", options: ["Atonal", "Tonal", "Modal"], a: "Atonal", e: "In Atonal music, there is no tonal center (root note). All 12 notes are completely equal. Schoenberg systematized this technique. Tonal = has a center, Modal = has a mode." },
            { q: "What is it called when two different keys are played simultaneously?", options: ["Polytonal", "Monotonal", "Arpeggio"], a: "Polytonal", e: "Polytonality is playing multiple keys simultaneously layered on top of each other. Stravinsky's 'Petrushka' is a famous polytonal example." },
            { q: "What technique is Atonality usually created with?", options: ["12-Tone Row", "Only 3 notes", "Only C Major"], a: "12-Tone Row", e: "In the 12-Tone technique (Serialism), all 12 notes are arranged in a specific order and used without any repetition. This prevents any tonal center from forming." }
        ]
    }
];
