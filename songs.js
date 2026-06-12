var SONG_DATABASE = [
    {
        id: 1,
        title: "Smoke on the Water",
        artist: "Deep Purple",
        year: 1972,
        genre: "rock",
        difficulty: "beginner",
        tempo: "112 BPM",
        timeSignature: "4/4",
        key: "G minor",
        chords: "G5 - Bb5 - C5 - G5 - Bb5 - Db5 - C5",
        relatedLessons: [
            { courseKey: "guitar", lessonId: 20, note: "Power Chord kullanimi" },
            { courseKey: "guitar", lessonId: 9, note: "Strumming paterni" },
            { courseKey: "guitar", lessonId: 10, note: "Tab okuma becerisi" },
            { courseKey: "music_theory", lessonId: 1, note: "Temel notalar" },
            { courseKey: "music_theory", lessonId: 19, note: "Minor dizi kullanimi" },
            { courseKey: "rhythm", lessonId: 5, note: "4/4 olcu" },
            { courseKey: "rhythm", lessonId: 2, note: "Tempo kavrami" },
            { courseKey: "tone_effects", lessonId: 3, note: "Overdrive/Distortion" }
        ],
        instruments: {
            guitar: {
                info: "Standard Akor (E-A-D-G-B-e) | Distortion",
                sections: [
                    {
                        name: "Ana Riff",
                        tab: [
                            "e|--------------------------------------|",
                            "B|--------------------------------------|",
                            "G|--0--3--5----0--3--6b5----0--3--5--3--0--|",
                            "D|--0--3--5----0--3--6b5----0--3--5--3--0--|",
                            "A|--------------------------------------|",
                            "E|--------------------------------------|"
                        ].join("\n")
                    },
                    {
                        name: "Verse Ritmi",
                        tab: [
                            "  G5          Bb5         C5",
                            "e|--------------------------------------|",
                            "B|--------------------------------------|",
                            "G|--0-0-0-0----3-3-3-3----5-5-5-5------|",
                            "D|--0-0-0-0----3-3-3-3----5-5-5-5------|",
                            "A|--------------------------------------|",
                            "E|--------------------------------------|",
                            "",
                            "  Yukari-asagi strumming ile cal"
                        ].join("\n")
                    }
                ]
            },
            bass: {
                info: "Standard Akor (E-A-D-G)",
                sections: [
                    {
                        name: "Ana Bas Hatti",
                        tab: [
                            "G|--------------------------------------|",
                            "D|--------------------------------------|",
                            "A|--------------------------------------|",
                            "E|--3--6--8----3--6--9-8----3--6--8--6--3--|"
                        ].join("\n")
                    },
                    {
                        name: "Verse Bas",
                        tab: [
                            "G|--------------------------------------|",
                            "D|--------------------------------------|",
                            "A|--------------------------------------|",
                            "E|--3---3---3---6---6---6---8---8---8---|",
                            "",
                            "  Kok notalari takip et: G - Bb - C"
                        ].join("\n")
                    }
                ]
            },
            drums: {
                info: "Standart Rock Beat",
                sections: [
                    {
                        name: "Ana Beat",
                        tab: [
                            "CC|x---------------|",
                            "HH|--x-x-x-x-x-x-x|",
                            "SN|----o-------o---|",
                            "BD|o-------o-------|"
                        ].join("\n")
                    },
                    {
                        name: "Riff Eslik",
                        tab: [
                            "CC|x---------------|",
                            "HH|--x-x-x-x-x-x-x|",
                            "SN|----o-------o---|",
                            "BD|o---o---o---o---|"
                        ].join("\n")
                    }
                ]
            }
        }
    },

    {
        id: 2,
        title: "Seven Nation Army",
        artist: "The White Stripes",
        year: 2003,
        genre: "rock",
        difficulty: "beginner",
        tempo: "124 BPM",
        timeSignature: "4/4",
        key: "E minor",
        chords: "E5 - G5 - E5 - D5 - C5 - B5",
        relatedLessons: [
            { courseKey: "guitar", lessonId: 10, note: "Tab okuma" },
            { courseKey: "guitar", lessonId: 20, note: "Power Chord'lar" },
            { courseKey: "bass_guitar", lessonId: 6, note: "Kok nota calim" },
            { courseKey: "bass_guitar", lessonId: 7, note: "Temel groove kaliplari" },
            { courseKey: "music_theory", lessonId: 19, note: "Minor dizi" },
            { courseKey: "rhythm", lessonId: 5, note: "4/4 olcu" },
            { courseKey: "tone_effects", lessonId: 16, note: "Octaver efekti" }
        ],
        instruments: {
            guitar: {
                info: "Standard Akor | Octave Pedal ile bas tonu",
                sections: [
                    {
                        name: "Ana Riff",
                        tab: [
                            "e|--------------------------|",
                            "B|--------------------------|",
                            "G|--------------------------|",
                            "D|--------------------------|",
                            "A|--7--7--10--7--5--3--2----|",
                            "E|--------------------------|"
                        ].join("\n")
                    },
                    {
                        name: "Chorus Power Chords",
                        tab: [
                            "  E5    G5    E5    D5  C5  B5",
                            "e|-------------------------------|",
                            "B|-------------------------------|",
                            "G|--9----12----9---------4------|",
                            "D|--9----12----9----7----5---4---|",
                            "A|--7----10----7----5----3---2---|",
                            "E|-------------------------------|"
                        ].join("\n")
                    }
                ]
            },
            bass: {
                info: "Standard Akor (E-A-D-G)",
                sections: [
                    {
                        name: "Ana Riff (Bas Versiyonu)",
                        tab: [
                            "G|--------------------------|",
                            "D|--------------------------|",
                            "A|--7--7--10--7--5--3--2----|",
                            "E|--------------------------|"
                        ].join("\n")
                    }
                ]
            },
            drums: {
                info: "Minimalist Pattern",
                sections: [
                    {
                        name: "Ana Beat",
                        tab: [
                            "HH|----------------|",
                            "SN|--------o-------|",
                            "BD|o---o-------o---|",
                            "",
                            "  Sade ve guclu, kick odakli"
                        ].join("\n")
                    },
                    {
                        name: "Chorus",
                        tab: [
                            "CC|x---------------|",
                            "HH|--x-x-x-x-x-x-x|",
                            "SN|----o-------o---|",
                            "BD|o-------o-o-----|"
                        ].join("\n")
                    }
                ]
            }
        }
    },

    {
        id: 3,
        title: "Nothing Else Matters",
        artist: "Metallica",
        year: 1991,
        genre: "rock",
        difficulty: "intermediate",
        tempo: "69 BPM",
        timeSignature: "6/8",
        key: "E minor",
        chords: "Em - D - C - G - B7 - Am",
        relatedLessons: [
            { courseKey: "guitar", lessonId: 21, note: "Fingerpicking paterni" },
            { courseKey: "guitar", lessonId: 6, note: "Em, Am acik akorlari" },
            { courseKey: "guitar", lessonId: 7, note: "C ve G akorlari" },
            { courseKey: "guitar", lessonId: 8, note: "Akor gecisleri" },
            { courseKey: "music_theory", lessonId: 19, note: "Minor dizi" },
            { courseKey: "music_theory", lessonId: 31, note: "Akor yapilari" },
            { courseKey: "rhythm", lessonId: 12, note: "6/8 bilesik olcu" }
        ],
        instruments: {
            guitar: {
                info: "Standard Akor | Clean Ton | Fingerpicking",
                sections: [
                    {
                        name: "Intro (Ikonik Fingerpicking)",
                        tab: [
                            "e|-------0-----0-------0-----0------|",
                            "B|-----0-----0-------0-----0--------|",
                            "G|---0-----0-------0-----0----------|",
                            "D|-2-----------2-----------2--------|",
                            "A|-----------------------------------|",
                            "E|-0-----------0-----------0--------|",
                            "",
                            "  Serbest parmak stili, yavas ve duygusal"
                        ].join("\n")
                    },
                    {
                        name: "Verse Akorlari",
                        tab: [
                            "  Em                    D",
                            "e|--0--0--0--0--0--0----2--2--2--2--|",
                            "B|--0--0--0--0--0--0----3--3--3--3--|",
                            "G|--0--0--0--0--0--0----2--2--2--2--|",
                            "D|--2--2--2--2--2--2----0--0--0--0--|",
                            "A|--2--2--2--2--2--2----0-----------|",
                            "E|--0--0--0--0--0--0----0-----------|",
                            "",
                            "  C                     G     B7",
                            "e|--0--0--0--0--0--0----3-----2----|",
                            "B|--1--1--1--1--1--1----3-----0----|",
                            "G|--0--0--0--0--0--0----0-----2----|",
                            "D|--2--2--2--2--2--2----0-----1----|",
                            "A|--3--3--3--3--3--3----2-----2----|",
                            "E|--0--0--0--0--0--0----3---------|"
                        ].join("\n")
                    }
                ]
            },
            bass: {
                info: "Standard Akor",
                sections: [
                    {
                        name: "Verse Bas Hatti",
                        tab: [
                            "  Em              D",
                            "G|------------------------------|",
                            "D|------------------------------|",
                            "A|------------------------------|",
                            "E|--0---0---0------10---10------|",
                            "",
                            "  C               G       B7",
                            "G|------------------------------|",
                            "D|------------------------------|",
                            "A|--3---3---3------2-----------|",
                            "E|-----------------3-----------|"
                        ].join("\n")
                    }
                ]
            }
        }
    },

    {
        id: 4,
        title: "Another One Bites the Dust",
        artist: "Queen",
        year: 1980,
        genre: "funk-rock",
        difficulty: "beginner",
        tempo: "110 BPM",
        timeSignature: "4/4",
        key: "E minor",
        chords: "Em - Am - Em - Am - C - G - Am - B",
        relatedLessons: [
            { courseKey: "bass_guitar", lessonId: 7, note: "Funk groove temelleri" },
            { courseKey: "bass_guitar", lessonId: 8, note: "Sekizlik nota kaliplari" },
            { courseKey: "bass_guitar", lessonId: 11, note: "Ghost note'lar" },
            { courseKey: "guitar", lessonId: 22, note: "Senkoplu ritimler" },
            { courseKey: "drums", lessonId: 3, note: "Rock beat" },
            { courseKey: "rhythm", lessonId: 10, note: "Senkop" },
            { courseKey: "music_theory", lessonId: 15, note: "Senkop kavrami" }
        ],
        instruments: {
            bass: {
                info: "Standard Akor (E-A-D-G) | Parmak Stili",
                sections: [
                    {
                        name: "Ana Bas Riffi (Ikonik)",
                        tab: [
                            "G|------------------------------------|",
                            "D|------------------------------------|",
                            "A|------0--0-3--0--5--3--0------------|",
                            "E|--0-0-----------0------0--0--0------|",
                            "",
                            "  Staccato ve agresif parmak calimi"
                        ].join("\n")
                    },
                    {
                        name: "Chorus Bas",
                        tab: [
                            "  C            G            Am     B",
                            "G|------------------------------------|",
                            "D|------------------------------------|",
                            "A|--3---3---3--------0---0---2--------|",
                            "E|--------------3---3-----------2-----|"
                        ].join("\n")
                    }
                ]
            },
            guitar: {
                info: "Standard Akor | Muted Strumming",
                sections: [
                    {
                        name: "Verse Ritmi (Mute)",
                        tab: [
                            "  Em (muted strumming)",
                            "e|--x--x--x--x--x--x--x--x---|",
                            "B|--x--x--x--x--x--x--x--x---|",
                            "G|--x--x--x--x--x--x--x--x---|",
                            "D|--x--x--x--x--x--x--x--x---|",
                            "A|--x--x--x--x--x--x--x--x---|",
                            "E|--x--x--x--x--x--x--x--x---|",
                            "",
                            "  Sol elle telleri hafif bas, ses cikarma"
                        ].join("\n")
                    },
                    {
                        name: "Chorus",
                        tab: [
                            "  Am         C           G        Am  B",
                            "e|--0---------0-----------3--------0--2--|",
                            "B|--1---------1-----------3--------1--4--|",
                            "G|--2---------0-----------0--------2--4--|",
                            "D|--2---------2-----------0--------2--4--|",
                            "A|--0---------3-----------2--------0--2--|",
                            "E|---------------------3----------------|"
                        ].join("\n")
                    }
                ]
            },
            drums: {
                info: "Tight Funk Beat",
                sections: [
                    {
                        name: "Ana Beat",
                        tab: [
                            "HH|x-x-x-x-x-x-x-x|",
                            "SN|----o-------o---|",
                            "BD|o-o-----o-o-----|"
                        ].join("\n")
                    }
                ]
            }
        }
    },

    {
        id: 5,
        title: "Billie Jean",
        artist: "Michael Jackson",
        year: 1982,
        genre: "pop",
        difficulty: "intermediate",
        tempo: "117 BPM",
        timeSignature: "4/4",
        key: "F# minor",
        chords: "F#m - G#m/F# - F#m7 - G#m/F#",
        relatedLessons: [
            { courseKey: "bass_guitar", lessonId: 7, note: "Pop/Funk groove" },
            { courseKey: "bass_guitar", lessonId: 8, note: "Sekizlik nota patterns" },
            { courseKey: "drums", lessonId: 3, note: "Temel beat" },
            { courseKey: "drums", lessonId: 6, note: "Hi-hat teknikleri" },
            { courseKey: "piano", lessonId: 9, note: "Temel akorlar" },
            { courseKey: "rhythm", lessonId: 19, note: "Groove analizi" },
            { courseKey: "music_theory", lessonId: 19, note: "Minor tonalite" }
        ],
        instruments: {
            bass: {
                info: "Standard Akor | Parmak Stili",
                sections: [
                    {
                        name: "Ana Bas Hatti (Ikonik)",
                        tab: [
                            "  F#m",
                            "G|-------------------------------|",
                            "D|-------------------------------|",
                            "A|---2---2---2--4--2-------------|",
                            "E|-2---2---2----------2--0--2----|",
                            "",
                            "  Bu riff pop muzik tarihinin en ikonik bas",
                            "  hatlarindan biridir"
                        ].join("\n")
                    }
                ]
            },
            drums: {
                info: "Ikonik Pop Beat",
                sections: [
                    {
                        name: "Ana Beat",
                        tab: [
                            "HH|x-x-x-x-x-x-x-x|",
                            "SN|----o-------o---|",
                            "BD|o-------o-------|",
                            "",
                            "  Kick vurusu: 1 ve 3 uzerinde",
                            "  Snare: 2 ve 4 uzerinde (backbeat)"
                        ].join("\n")
                    }
                ]
            },
            piano: {
                info: "Synth/Keyboard",
                sections: [
                    {
                        name: "Ana Klavye Riffi",
                        tab: [
                            "  F#m                    G#m/F#",
                            "  Sol El:  F#2            F#2",
                            "  Sag El:  F#4-A4-C#5    G#4-B4-D#5",
                            "",
                            "  Tekrarlayan synth arpej paterni:",
                            "  F# - A - C# | G# - B - D#",
                            "",
                            "  Ritmik olarak sekizlik nota hissiyati"
                        ].join("\n")
                    }
                ]
            }
        }
    },

    {
        id: 6,
        title: "Let It Be",
        artist: "The Beatles",
        year: 1970,
        genre: "pop-rock",
        difficulty: "beginner",
        tempo: "71 BPM",
        timeSignature: "4/4",
        key: "C major",
        chords: "C - G - Am - F | C - G - F - C",
        relatedLessons: [
            { courseKey: "piano", lessonId: 9, note: "Temel akorlar (C, F, G, Am)" },
            { courseKey: "piano", lessonId: 15, note: "Eslik kaliplari" },
            { courseKey: "piano", lessonId: 7, note: "Iki el koordinasyonu" },
            { courseKey: "guitar", lessonId: 7, note: "C ve G akorlari" },
            { courseKey: "guitar", lessonId: 6, note: "Am akoru" },
            { courseKey: "guitar", lessonId: 8, note: "Akor gecisleri" },
            { courseKey: "guitar", lessonId: 9, note: "Strumming paterni" },
            { courseKey: "music_theory", lessonId: 18, note: "Major dizi" },
            { courseKey: "music_theory", lessonId: 31, note: "Akor yapilari" }
        ],
        instruments: {
            piano: {
                info: "Akustik Piyano | Baslangic Seviye",
                sections: [
                    {
                        name: "Intro / Verse",
                        tab: [
                            "  C              G              Am             F",
                            "  Sol:  C3       G2              A2            F2",
                            "  Sag:  C4-E4-G4  G3-B3-D4      A3-C4-E4     F3-A3-C4",
                            "",
                            "  Ritim: Her akor bir olcu (4 vurus)",
                            "",
                            "  |  C     |  G     |  Am    |  F     |",
                            "  |1 2 3 4 |1 2 3 4 |1 2 3 4 |1 2 3 4 |"
                        ].join("\n")
                    },
                    {
                        name: "Chorus",
                        tab: [
                            "  Am             G              F              C",
                            "  Sol:  A2       G2              F2            C3",
                            "  Sag:  A3-C4-E4  G3-B3-D4      F3-A3-C4     C4-E4-G4",
                            "",
                            "  |  Am    |  G     |  F     |  C     |"
                        ].join("\n")
                    }
                ]
            },
            guitar: {
                info: "Standard Akor | No Capo | Acik Akorlar",
                sections: [
                    {
                        name: "Verse Akorlari",
                        tab: [
                            "  C              G",
                            "e|--0--0--0--0----3--3--3--3----|",
                            "B|--1--1--1--1----0--0--0--0----|",
                            "G|--0--0--0--0----0--0--0--0----|",
                            "D|--2--2--2--2----0--0--0--0----|",
                            "A|--3--3--3--3----2--2--2--2----|",
                            "E|----------------3--3--3--3----|",
                            "",
                            "  Am             F",
                            "e|--0--0--0--0----1--1--1--1----|",
                            "B|--1--1--1--1----1--1--1--1----|",
                            "G|--2--2--2--2----2--2--2--2----|",
                            "D|--2--2--2--2----3--3--3--3----|",
                            "A|--0--0--0--0----3--3--3--3----|",
                            "E|----------------1--1--1--1----|",
                            "",
                            "  Asagi-yukari strumming paterni"
                        ].join("\n")
                    }
                ]
            },
            bass: {
                info: "Standard Akor",
                sections: [
                    {
                        name: "Verse Bas Hatti",
                        tab: [
                            "  C          G           Am         F",
                            "G|-----------------------------------------|",
                            "D|-----------------------------------------|",
                            "A|--3---3-----------0---0---0---1---1------|",
                            "E|----------3---3-----------------------1--|",
                            "",
                            "  Kok notalari: C(3) - G(3) - A(0) - F(1)"
                        ].join("\n")
                    }
                ]
            }
        }
    },

    {
        id: 7,
        title: "Imagine",
        artist: "John Lennon",
        year: 1971,
        genre: "pop",
        difficulty: "beginner",
        tempo: "75 BPM",
        timeSignature: "4/4",
        key: "C major",
        chords: "C - Cmaj7 - F | C - Cmaj7 - F | Am/E - Dm/F - C/G - G",
        relatedLessons: [
            { courseKey: "piano", lessonId: 9, note: "Temel akorlar" },
            { courseKey: "piano", lessonId: 13, note: "Akor cevrimleri" },
            { courseKey: "piano", lessonId: 15, note: "Eslik kaliplari" },
            { courseKey: "piano", lessonId: 16, note: "Dinamik kontrol" },
            { courseKey: "music_theory", lessonId: 31, note: "Akor yapilari" },
            { courseKey: "music_theory", lessonId: 18, note: "Major dizi" }
        ],
        instruments: {
            piano: {
                info: "Akustik Piyano | Yavas ve Duygusal",
                sections: [
                    {
                        name: "Intro ve Verse",
                        tab: [
                            "  C                    Cmaj7",
                            "  Sol:  C3-G3 (ceyrek)   C3-G3",
                            "  Sag:  E4-G4-C5         E4-G4-B4",
                            "",
                            "  F",
                            "  Sol:  F2-C3",
                            "  Sag:  F4-A4-C5",
                            "",
                            "  Pattern: Sol el kok+5li, Sag el akor",
                            "  Her akor yavasca kirilarak (arpej hissi)"
                        ].join("\n")
                    },
                    {
                        name: "Chorus",
                        tab: [
                            "  F              G             C       Cmaj7  E",
                            "  Sol:  F2-C3    G2-D3         C3-G3          E2-B2",
                            "  Sag:  F4-A4-C5 G4-B4-D5     C4-E4-G4       E4-G#4-B4",
                            "",
                            "  F              G             C",
                            "  Sol:  F2-C3    G2-D3         C3-G3",
                            "  Sag:  F4-A4-C5 G4-B4-D5     C4-E4-G4"
                        ].join("\n")
                    }
                ]
            }
        }
    },

    {
        id: 8,
        title: "Enter Sandman",
        artist: "Metallica",
        year: 1991,
        genre: "metal",
        difficulty: "intermediate",
        tempo: "123 BPM",
        timeSignature: "4/4",
        key: "E minor",
        chords: "E5 - F5 - E5 - G5 - F#5",
        relatedLessons: [
            { courseKey: "guitar", lessonId: 20, note: "Palm mute ve power chord" },
            { courseKey: "guitar", lessonId: 18, note: "Hammer-on ve pull-off" },
            { courseKey: "guitar", lessonId: 10, note: "Tab okuma" },
            { courseKey: "guitar", lessonId: 29, note: "Gitar tonu ve ekipman" },
            { courseKey: "drums", lessonId: 11, note: "Double bass drum" },
            { courseKey: "drums", lessonId: 5, note: "Fill'ler ve gecisler" },
            { courseKey: "tone_effects", lessonId: 3, note: "Distortion" },
            { courseKey: "tone_effects", lessonId: 7, note: "Wah-wah pedali" },
            { courseKey: "rhythm", lessonId: 7, note: "Onaltilik nota kaliplari" }
        ],
        instruments: {
            guitar: {
                info: "Standard Akor | Heavy Distortion | Wah Intro",
                sections: [
                    {
                        name: "Intro Riff (Clean + Wah)",
                        tab: [
                            "e|----------------------------------------------0---|",
                            "B|-------------------------------------------0------|",
                            "G|----------------------------------------------0---|",
                            "D|-------------------------------------------0------|",
                            "A|----------------------------------------------0---|",
                            "E|--0--0--0--0--0--0--0--0--1--0--0--0--0----------|",
                            "",
                            "  Yavas arpej ile basla, wah pedali ile"
                        ].join("\n")
                    },
                    {
                        name: "Ana Riff (Palm Mute)",
                        tab: [
                            "  (PM = Palm Mute)",
                            "e|--------------------------------------|",
                            "B|--------------------------------------|",
                            "G|--------------------------------------|",
                            "D|---2---2---2---2---2---2---2---2------|",
                            "A|---2---2---2---2---2---2---2---2------|",
                            "E|---0---0---0---0---0---0---0---0------|",
                            "     PM...................................",
                            "",
                            "  E5 power chord palm mute ile"
                        ].join("\n")
                    },
                    {
                        name: "Verse Riff",
                        tab: [
                            "e|--------------------------------------|",
                            "B|--------------------------------------|",
                            "G|--------------------------------------|",
                            "D|---2-------2-------3-------2---------|",
                            "A|---2-------2-------3-------2---------|",
                            "E|---0--0-0--0--0-0--1--1-0--0---------|",
                            "     E5        E5     F5       E5",
                            "     PM.  . .  PM. .  PM.  .   PM"
                        ].join("\n")
                    }
                ]
            },
            bass: {
                info: "Standard Akor | Distortion",
                sections: [
                    {
                        name: "Ana Riff",
                        tab: [
                            "G|--------------------------------------|",
                            "D|--------------------------------------|",
                            "A|--------------------------------------|",
                            "E|---0--0-0--0--0-0--1--1-0--0---------|",
                            "     PM.  . .  PM. .  PM.  .   PM"
                        ].join("\n")
                    }
                ]
            },
            drums: {
                info: "Guclu Metal Beat | Double Bass",
                sections: [
                    {
                        name: "Ana Beat",
                        tab: [
                            "CC|x---------------|",
                            "HH|--x-x-x-x-x-x-x|",
                            "SN|----o-------o---|",
                            "BD|o-o-o-o-o-o-o-o-|",
                            "",
                            "  Hizli double bass drum"
                        ].join("\n")
                    },
                    {
                        name: "Intro (Yavas)",
                        tab: [
                            "RD|x---x---x---x---|",
                            "SN|----------------|",
                            "BD|x-------x-------|",
                            "",
                            "  Yavas ve atmosferik"
                        ].join("\n")
                    }
                ]
            }
        }
    },

    {
        id: 9,
        title: "Sweet Child O' Mine",
        artist: "Guns N' Roses",
        year: 1987,
        genre: "rock",
        difficulty: "intermediate",
        tempo: "128 BPM",
        timeSignature: "4/4",
        key: "D major / G major",
        chords: "D - C - G - D (Verse) | A - C - D (Chorus)",
        relatedLessons: [
            { courseKey: "guitar", lessonId: 10, note: "Tab okuma" },
            { courseKey: "guitar", lessonId: 18, note: "Hammer-on pull-off" },
            { courseKey: "guitar", lessonId: 19, note: "Slide teknigi" },
            { courseKey: "guitar", lessonId: 15, note: "Pentatonik minor dizi (solo)" },
            { courseKey: "guitar", lessonId: 30, note: "Dogaclama (solo)" },
            { courseKey: "bass_guitar", lessonId: 6, note: "Kok nota calim" },
            { courseKey: "rhythm", lessonId: 5, note: "4/4 olcu" },
            { courseKey: "tone_effects", lessonId: 3, note: "Overdrive" },
            { courseKey: "tone_effects", lessonId: 5, note: "Delay efekti" }
        ],
        instruments: {
            guitar: {
                info: "Standard Akor | Hafif Overdrive | Slash'in Tonu",
                sections: [
                    {
                        name: "Intro Riff (Ikonik)",
                        tab: [
                            "e|--------------------12--15--12------------|",
                            "B|-12--13--12----12--------------13--12----|",
                            "G|----------------12-----------------------|",
                            "D|-14----------14-----------14-------------|",
                            "A|-----------------------------------------|",
                            "E|-----------------------------------------|",
                            "",
                            "e|--------------------12--15--12------------|",
                            "B|-12--13--12----12--------------13--12----|",
                            "G|----------------12-----------------------|",
                            "D|-12----------14-----------12-------------|",
                            "A|-----------------------------------------|",
                            "E|-----------------------------------------|"
                        ].join("\n")
                    },
                    {
                        name: "Verse Ritimleri",
                        tab: [
                            "  D                              C",
                            "e|--2--2--2--2--2--2--2--2----0--0--0--0----|",
                            "B|--3--3--3--3--3--3--3--3----1--1--1--1----|",
                            "G|--2--2--2--2--2--2--2--2----0--0--0--0----|",
                            "D|--0--0--0--0--0--0--0--0----2--2--2--2----|",
                            "A|--------------------------------3--3------|",
                            "E|------------------------------------------|",
                            "",
                            "  G                              D",
                            "e|--3--3--3--3--3--3--3--3----2--2--2--2----|",
                            "B|--0--0--0--0--0--0--0--0----3--3--3--3----|",
                            "G|--0--0--0--0--0--0--0--0----2--2--2--2----|",
                            "D|--0--0--0--0--0--0--0--0----0--0--0--0----|",
                            "A|--2--2--2--2--2--2--2--2------------------|",
                            "E|--3--3--3--3--3--3--3--3------------------|"
                        ].join("\n")
                    }
                ]
            },
            bass: {
                info: "Standard Akor",
                sections: [
                    {
                        name: "Verse Bas Hatti",
                        tab: [
                            "  D              C              G            D",
                            "G|--------------------------------------------|",
                            "D|--0---0---0-----2---2---2------------------0|",
                            "A|-----------------------3---3---2---2---2----|",
                            "E|----------------------------------3---3-----|"
                        ].join("\n")
                    }
                ]
            },
            drums: {
                info: "Driving Rock Beat",
                sections: [
                    {
                        name: "Ana Beat",
                        tab: [
                            "HH|x-x-x-x-x-x-x-x|",
                            "SN|----o-------o---|",
                            "BD|o------o-o------|"
                        ].join("\n")
                    }
                ]
            }
        }
    },

    {
        id: 10,
        title: "We Will Rock You",
        artist: "Queen",
        year: 1977,
        genre: "rock",
        difficulty: "beginner",
        tempo: "81 BPM",
        timeSignature: "4/4",
        key: "Vurma Ritim / E major (solo)",
        chords: "Beden Perkusyonu (Verse) | A - D - E (Guitar Solo)",
        relatedLessons: [
            { courseKey: "drums", lessonId: 1, note: "Kit parcalari" },
            { courseKey: "drums", lessonId: 4, note: "Vurus siddeti" },
            { courseKey: "rhythm", lessonId: 8, note: "Beden perkusyonu" },
            { courseKey: "rhythm", lessonId: 1, note: "Ritim nedir" },
            { courseKey: "guitar", lessonId: 20, note: "Power chord'lar (solo)" },
            { courseKey: "vocals", lessonId: 10, note: "Belting teknigi" },
            { courseKey: "vocals", lessonId: 13, note: "Harmony / cok sesli" }
        ],
        instruments: {
            drums: {
                info: "Beden Perkusyonu + Kit",
                sections: [
                    {
                        name: "Verse (Stomp-Stomp-Clap)",
                        tab: [
                            "CLAP|--------x-------|--------x-------|",
                            "STMP|x---x-----------|x---x-----------|",
                            "",
                            "  Ayak - Ayak - Alkis pattern'i",
                            "  Muzik tarihinin en taninmis ritmi"
                        ].join("\n")
                    }
                ]
            },
            guitar: {
                info: "Brian May Tonu | Red Special",
                sections: [
                    {
                        name: "Solo / Outro",
                        tab: [
                            "  A              D              E",
                            "e|--5---5---5-----7---7---7-----9---9---9--|",
                            "B|--5---5---5-----7---7---7-----9---9---9--|",
                            "G|--6---6---6-----7---7---7-----9---9---9--|",
                            "D|--7---7---7-----7---7---7-----9---9---9--|",
                            "A|--7---7---7-----5---5---5-----7---7---7--|",
                            "E|--5---5---5-----------------------------|",
                            "",
                            "  Power chord'lar ile agresif strumming"
                        ].join("\n")
                    }
                ]
            },
            vocals: {
                info: "Bas-Bariton Aralik | Korolu",
                sections: [
                    {
                        name: "Verse Melodisi",
                        tab: [
                            "  \"Buddy you're a boy make a big noise\"",
                            "  Notalar: E4 - E4 - E4 - E4 - E4 - D4 - C4 - A3",
                            "",
                            "  Koro ile beraber soylenir",
                            "  Herkes katilabilecek basit melodi"
                        ].join("\n")
                    }
                ]
            }
        }
    },

    {
        id: 11,
        title: "Knockin' on Heaven's Door",
        artist: "Bob Dylan / Guns N' Roses",
        year: "1973 / 1987",
        genre: "folk-rock",
        difficulty: "beginner",
        tempo: "70 BPM",
        timeSignature: "4/4",
        key: "G major",
        chords: "G - D - Am | G - D - C",
        relatedLessons: [
            { courseKey: "guitar", lessonId: 6, note: "Am, D acik akorlari" },
            { courseKey: "guitar", lessonId: 7, note: "C ve G akorlari" },
            { courseKey: "guitar", lessonId: 8, note: "Akor gecisleri" },
            { courseKey: "guitar", lessonId: 9, note: "Strumming paterni" },
            { courseKey: "guitar", lessonId: 12, note: "Ilk sarkilar - 3-4 akor" },
            { courseKey: "music_theory", lessonId: 18, note: "Major dizi" },
            { courseKey: "music_theory", lessonId: 31, note: "Akor yapilari" }
        ],
        instruments: {
            guitar: {
                info: "Standard Akor | No Capo | Baslangic Sarkisi",
                sections: [
                    {
                        name: "Tum Sarki (4 Akor)",
                        tab: [
                            "  Verse:  G - D - Am (her akor 2 vurus)",
                            "  Chorus: G - D - C  (her akor 2 vurus)",
                            "",
                            "  G                D                Am",
                            "e|--3--3--3--3------2--2--2--2------0--0--0--0--|",
                            "B|--0--0--0--0------3--3--3--3------1--1--1--1--|",
                            "G|--0--0--0--0------2--2--2--2------2--2--2--2--|",
                            "D|--0--0--0--0------0--0--0--0------2--2--2--2--|",
                            "A|--2--2--2--2------0--0--0--0------0--0--0--0--|",
                            "E|--3--3--3--3--------------------------0--0---|",
                            "",
                            "  Strumming: D  D  U  U  D  U",
                            "  (D=asagi, U=yukari)"
                        ].join("\n")
                    }
                ]
            },
            bass: {
                info: "Standard Akor | Basit Kok Notalar",
                sections: [
                    {
                        name: "Verse & Chorus Bas",
                        tab: [
                            "  G          D          Am/C",
                            "G|---------------------------------|",
                            "D|---------------------------------|",
                            "A|---------0---0---0---0--0---0----|",
                            "E|--3---3---------0----------------|",
                            "",
                            "  Kok notalari basitce takip et"
                        ].join("\n")
                    }
                ]
            }
        }
    },

    {
        id: 12,
        title: "Zombie",
        artist: "The Cranberries",
        year: 1994,
        genre: "rock",
        difficulty: "beginner",
        tempo: "83 BPM",
        timeSignature: "4/4",
        key: "E minor",
        chords: "Em - C - G - D/F#",
        relatedLessons: [
            { courseKey: "guitar", lessonId: 6, note: "Em acik akoru" },
            { courseKey: "guitar", lessonId: 7, note: "C ve G akorlari" },
            { courseKey: "guitar", lessonId: 9, note: "Strumming paterni" },
            { courseKey: "guitar", lessonId: 20, note: "Palm mute (verse)" },
            { courseKey: "vocals", lessonId: 8, note: "Pitch kontrolu" },
            { courseKey: "vocals", lessonId: 9, note: "Vibrato teknigi" },
            { courseKey: "vocals", lessonId: 10, note: "Belting" },
            { courseKey: "rhythm", lessonId: 5, note: "4/4 olcu" },
            { courseKey: "music_theory", lessonId: 19, note: "Minor tonalite" }
        ],
        instruments: {
            guitar: {
                info: "Standard Akor | Clean/Overdrive",
                sections: [
                    {
                        name: "Verse (Palm Mute)",
                        tab: [
                            "  Em             C              G             D/F#",
                            "e|--0--0--0--0----0--0--0--0----3--3--3--3----2--2--|",
                            "B|--0--0--0--0----1--1--1--1----0--0--0--0----3--3--|",
                            "G|--0--0--0--0----0--0--0--0----0--0--0--0----2--2--|",
                            "D|--2--2--2--2----2--2--2--2----0--0--0--0----0--0--|",
                            "A|--2--2--2--2----3--3--3--3----2--2--2--2---------|",
                            "E|--0--0--0--0-----------------3--3--3--3----2--2--|",
                            "  PM...........  PM...........  PM...........",
                            "",
                            "  Verse'te hafif palm mute ile calinir"
                        ].join("\n")
                    },
                    {
                        name: "Chorus (Acik ve Guclu)",
                        tab: [
                            "  Em             C              G             D/F#",
                            "e|--0-----------0-----------3-----------2----------|",
                            "B|--0-----------1-----------0-----------3----------|",
                            "G|--0-----------0-----------0-----------2----------|",
                            "D|--2-----------2-----------0-----------0----------|",
                            "A|--2-----------3-----------2-----------------------|",
                            "E|--0-----------------------3-----------2----------|",
                            "",
                            "  Tam strumming, guclu ve agresif"
                        ].join("\n")
                    }
                ]
            },
            bass: {
                info: "Standard Akor",
                sections: [
                    {
                        name: "Ana Bas Hatti",
                        tab: [
                            "  Em         C          G          D",
                            "G|-------------------------------------|",
                            "D|-------------------------------------|",
                            "A|--7---7----3---3---2---2---5---5-----|",
                            "E|--0---0---------3---3---3------------|"
                        ].join("\n")
                    }
                ]
            },
            drums: {
                info: "Askeri Stil Beat",
                sections: [
                    {
                        name: "Verse",
                        tab: [
                            "HH|x-x-x-x-x-x-x-x|",
                            "SN|o-o-o-o-o-o-o-o-|",
                            "BD|o-------o--------|",
                            "",
                            "  Surekli snare roll - askeri hissiyat"
                        ].join("\n")
                    },
                    {
                        name: "Chorus",
                        tab: [
                            "CC|x---------------|",
                            "HH|--x-x-x-x-x-x-x|",
                            "SN|----o-------o---|",
                            "BD|o---o---o---o---|"
                        ].join("\n")
                    }
                ]
            },
            vocals: {
                info: "Alto-Soprano Aralik | Dolores O'Riordan Stili",
                sections: [
                    {
                        name: "Chorus Melodisi",
                        tab: [
                            "  \"Zo-om-bie, zo-om-bie, zo-om-bi-eh-eh-eh\"",
                            "  Notalar: E5-D5-E5, E5-D5-E5, E5-D5-C5-B4-A4",
                            "",
                            "  Guclu belting + vibrato",
                            "  Yodel benzeri ses gecisleri"
                        ].join("\n")
                    }
                ]
            }
        }
    },

    {
        id: 13,
        title: "Stairway to Heaven",
        artist: "Led Zeppelin",
        year: 1971,
        genre: "rock",
        difficulty: "professional",
        tempo: "63-98 BPM (degisken)",
        timeSignature: "4/4",
        key: "A minor",
        chords: "Am - G#/B - C/G - D/F# - Fmaj7 - G/B - Am",
        relatedLessons: [
            { courseKey: "guitar", lessonId: 21, note: "Fingerpicking" },
            { courseKey: "guitar", lessonId: 27, note: "Fingerstyle duzenleme" },
            { courseKey: "guitar", lessonId: 15, note: "Pentatonik minor (solo)" },
            { courseKey: "guitar", lessonId: 19, note: "Slide ve bend (solo)" },
            { courseKey: "guitar", lessonId: 30, note: "Dogaclama (solo)" },
            { courseKey: "music_theory", lessonId: 43, note: "Kadanslar" },
            { courseKey: "music_theory", lessonId: 33, note: "Arpej" },
            { courseKey: "music_theory", lessonId: 46, note: "Kontrpuan" },
            { courseKey: "rhythm", lessonId: 17, note: "Metric modulation (tempo degisimi)" }
        ],
        instruments: {
            guitar: {
                info: "Standard Akor | Akustik Intro + Elektrik Solo",
                sections: [
                    {
                        name: "Intro (Akustik Fingerpicking)",
                        tab: [
                            "  Am         G#+/B      C/G        D/F#",
                            "e|---5---5-------5---5-------5---5-------5---5--|",
                            "B|-----5---5-------5---5-------5---5-------5---|",
                            "G|-------5---5-------5---5-------5---5---------|",
                            "D|-7-----------6-----------5-----------4-------|",
                            "A|-----------------------------------0---------|",
                            "E|-----------------------------------------------|",
                            "",
                            "  Fmaj7                G/B        Am",
                            "e|---1---1-------0---0-------0---0-------0---0--|",
                            "B|-----1---1-------1---1-------1---1-------1---|",
                            "G|-------2---2-------0---0-------2---2---------|",
                            "D|-3-----------0-----------2-----------2-------|",
                            "A|-----------------------------------0---------|",
                            "E|--------------------------------------------|",
                            "",
                            "  Cok yavas ve dikkatlice cal"
                        ].join("\n")
                    },
                    {
                        name: "Solo Bolumu (Notalar)",
                        tab: [
                            "  Am pentatonik pozisyon 1 (5. perde)",
                            "e|------8--5-----------8--5-----------|",
                            "B|--5h8-------5h8--5h8------8b10-----|",
                            "G|------------------------------------|",
                            "D|------------------------------------|",
                            "A|------------------------------------|",
                            "E|------------------------------------|",
                            "",
                            "  h=hammer-on, b=bend",
                            "  Muzik tarihinin en iyi gitar solosu"
                        ].join("\n")
                    }
                ]
            },
            bass: {
                info: "Standard Akor",
                sections: [
                    {
                        name: "Intro (Bas Yok - Sonradan Girer)",
                        tab: [
                            "  Bas gitar sarkinin ortasinda girer (yaklasik 4:18)",
                            "",
                            "  A              G              F              G",
                            "G|---------------------------------------------|",
                            "D|---------------------------------------------|",
                            "A|--0---0---0-----------1---1------3-----------|",
                            "E|--------------3---3-----------1---3----------|"
                        ].join("\n")
                    }
                ]
            }
        }
    },

    {
        id: 14,
        title: "Back in Black",
        artist: "AC/DC",
        year: 1980,
        genre: "rock",
        difficulty: "intermediate",
        tempo: "92 BPM",
        timeSignature: "4/4",
        key: "E minor / A major",
        chords: "E5 - D5 - A5 | A5 - E5 - B5 - A5",
        relatedLessons: [
            { courseKey: "guitar", lessonId: 20, note: "Power chord + palm mute" },
            { courseKey: "guitar", lessonId: 9, note: "Strumming paterni" },
            { courseKey: "guitar", lessonId: 15, note: "Pentatonik dizi (solo)" },
            { courseKey: "drums", lessonId: 3, note: "Rock beat" },
            { courseKey: "drums", lessonId: 5, note: "Fill'ler (ikonik intro)" },
            { courseKey: "rhythm", lessonId: 10, note: "Senkop" },
            { courseKey: "tone_effects", lessonId: 12, note: "Amfi turleri (Marshall)" }
        ],
        instruments: {
            guitar: {
                info: "Standard Akor | Marshall Crunch Tonu",
                sections: [
                    {
                        name: "Intro Riff",
                        tab: [
                            "  E5    D5     A5",
                            "e|--------------------------------------|",
                            "B|--------------------------------------|",
                            "G|--9-----7-----------2---2---2---------|",
                            "D|--9-----7-----7-----2---2---2---------|",
                            "A|--7-----5-----7-----0---0---0---------|",
                            "E|---------------5-----------------------|"
                        ].join("\n")
                    },
                    {
                        name: "Ana Riff",
                        tab: [
                            "e|--------------------------------------|",
                            "B|--------------------------------------|",
                            "G|--------------------------------------|",
                            "D|--2-------2-------2---2-----2---------|",
                            "A|--0---0-0-0---0-0-0---0-0h2-0---------|",
                            "E|--------------------------------------|",
                            "",
                            "  h = hammer-on"
                        ].join("\n")
                    }
                ]
            },
            bass: {
                info: "Standard Akor",
                sections: [
                    {
                        name: "Ana Bas Hatti",
                        tab: [
                            "G|--------------------------------------|",
                            "D|--------------------------------------|",
                            "A|--0---0-0-0---0-0-0---0-0-------------|",
                            "E|--------------------------5---5---3---|"
                        ].join("\n")
                    }
                ]
            },
            drums: {
                info: "Phil Rudd Stili | Ikonik Intro",
                sections: [
                    {
                        name: "Ikonik Drum Intro",
                        tab: [
                            "CC|----------------|",
                            "HH|x---x---x---x---|",
                            "SN|----o--o----o---|",
                            "BD|o----------o----|",
                            "",
                            "HH|x---x---x---x---|",
                            "SN|----o--o-o--o-o-|",
                            "BD|o-------o-------|"
                        ].join("\n")
                    },
                    {
                        name: "Ana Beat",
                        tab: [
                            "HH|x-x-x-x-x-x-x-x|",
                            "SN|----o-------o---|",
                            "BD|o------o-o------|"
                        ].join("\n")
                    }
                ]
            }
        }
    },

    {
        id: 15,
        title: "Come As You Are",
        artist: "Nirvana",
        year: 1991,
        genre: "grunge",
        difficulty: "beginner",
        tempo: "120 BPM",
        timeSignature: "4/4",
        key: "F# minor / E minor",
        chords: "F#m - A - F#m - A (intro) | Em - D - Em - D (chorus)",
        relatedLessons: [
            { courseKey: "guitar", lessonId: 10, note: "Tab okuma" },
            { courseKey: "guitar", lessonId: 18, note: "Hammer-on" },
            { courseKey: "guitar", lessonId: 6, note: "Em akoru" },
            { courseKey: "tone_effects", lessonId: 6, note: "Chorus efekti" },
            { courseKey: "tone_effects", lessonId: 1, note: "Ton kavrami" },
            { courseKey: "bass_guitar", lessonId: 6, note: "Kok nota calim" },
            { courseKey: "rhythm", lessonId: 5, note: "4/4 olcu" }
        ],
        instruments: {
            guitar: {
                info: "Standard Akor | Clean + Chorus Efekti",
                sections: [
                    {
                        name: "Ana Riff",
                        tab: [
                            "e|------------------------------------|",
                            "B|--0---0---0---0---0---0---0---0-----|",
                            "G|------------------------------------|",
                            "D|------------------------------------|",
                            "A|------------------------------------|",
                            "E|--0---0---2---2---1---1---2---2-----|",
                            "",
                            "  Clean ton + chorus pedali"
                        ].join("\n")
                    },
                    {
                        name: "Chorus",
                        tab: [
                            "  Em                    D",
                            "e|--0--0--0--0--0--0----2--2--2--2--|",
                            "B|--0--0--0--0--0--0----3--3--3--3--|",
                            "G|--0--0--0--0--0--0----2--2--2--2--|",
                            "D|--2--2--2--2--2--2----0--0--0--0--|",
                            "A|--2--2--2--2--2--2----0-----------|",
                            "E|--0--0--0--0--0--0----0-----------|",
                            "",
                            "  Distortion ile guclu strumming"
                        ].join("\n")
                    }
                ]
            },
            bass: {
                info: "Standard Akor",
                sections: [
                    {
                        name: "Intro Bas (Gitari Takip Eder)",
                        tab: [
                            "G|------------------------------------|",
                            "D|------------------------------------|",
                            "A|------------------------------------|",
                            "E|--0---0---2---2---1---1---2---2-----|"
                        ].join("\n")
                    }
                ]
            },
            drums: {
                info: "Dave Grohl Stili",
                sections: [
                    {
                        name: "Verse Beat",
                        tab: [
                            "HH|x-x-x-x-x-x-x-x|",
                            "SN|----o-------o---|",
                            "BD|o-------o-------|"
                        ].join("\n")
                    },
                    {
                        name: "Chorus (Guclu)",
                        tab: [
                            "CC|x---------------|",
                            "HH|--x-x-x-x-x-x-x|",
                            "SN|----o-------o---|",
                            "BD|o-o---o-o-o-----|"
                        ].join("\n")
                    }
                ]
            }
        }
    },

    {
        id: 16,
        title: "Hotel California",
        artist: "Eagles",
        year: 1977,
        genre: "rock",
        difficulty: "professional",
        tempo: "74 BPM",
        timeSignature: "4/4",
        key: "B minor",
        chords: "Bm - F# - A - E - G - D - Em - F#",
        relatedLessons: [
            { courseKey: "guitar", lessonId: 21, note: "Fingerpicking arpej" },
            { courseKey: "guitar", lessonId: 27, note: "Fingerstyle duzenleme" },
            { courseKey: "guitar", lessonId: 13, note: "Barre akorlar (Bm, F#)" },
            { courseKey: "guitar", lessonId: 14, note: "Barre akor sekilleri" },
            { courseKey: "guitar", lessonId: 28, note: "Ileri arpej calimi" },
            { courseKey: "bass_guitar", lessonId: 9, note: "Walking bass" },
            { courseKey: "music_theory", lessonId: 19, note: "Minor tonalite" },
            { courseKey: "music_theory", lessonId: 33, note: "Arpej kavrami" },
            { courseKey: "music_theory", lessonId: 43, note: "Kadanslar" }
        ],
        instruments: {
            guitar: {
                info: "Standard Akor | Acik + 12-Telli | Fingerpicking",
                sections: [
                    {
                        name: "Intro Arpej (Gitar 1 - Nylon)",
                        tab: [
                            "  Bm                         F#",
                            "e|-----2-------2-------2-----2-------2-------2----|",
                            "B|---3---3---3---3---3---3---2---2---2---2---2---2--|",
                            "G|-4-------4-------4-------3-------3-------3------|",
                            "D|-4-----------------------------4----------------|",
                            "A|-2--------------------------------------------|",
                            "E|----------------------------------------------|",
                            "",
                            "  A                          E",
                            "e|-----2-------2-------2-----0-------0-------0----|",
                            "B|---2---2---2---2---2---2---0---0---0---0---0---0--|",
                            "G|-2-------2-------2-------1-------1-------1------|",
                            "D|-2-----------------------------2----------------|",
                            "A|-0--------------------------------------------|",
                            "E|-----------------------0------------------------|"
                        ].join("\n")
                    },
                    {
                        name: "Solo Bolumu (Harmonize Guitar)",
                        tab: [
                            "  Ikili gitar harmonisi:",
                            "",
                            "  Gitar 1:",
                            "e|--12--14--15--14--12-------12--15--14--12--|",
                            "B|-----------------------------12-----------|",
                            "G|------------------------------------------|",
                            "",
                            "  Gitar 2 (3lu harmoni ustunde):",
                            "e|--15--17--19--17--15-------15--19--17--15--|",
                            "B|-----------------------------15-----------|",
                            "G|------------------------------------------|"
                        ].join("\n")
                    }
                ]
            },
            bass: {
                info: "Standard Akor | Melodik Bas",
                sections: [
                    {
                        name: "Intro Walking Bass",
                        tab: [
                            "  Bm             F#            A              E",
                            "G|-------------------------------------------------|",
                            "D|--4---4---4-----------2---2--2---2---2-----------|",
                            "A|--2---2---2---4---4---4---0---0---0---2---2---2---|",
                            "E|-------------------------------------------------|"
                        ].join("\n")
                    }
                ]
            }
        }
    },

    {
        id: 17,
        title: "Bohemian Rhapsody",
        artist: "Queen",
        year: 1975,
        genre: "rock",
        difficulty: "professional",
        tempo: "Degisken (72-150+ BPM)",
        timeSignature: "4/4",
        key: "Bb major (baslangic), Eb major, A major (opera)",
        chords: "Bb6 - C7 - F7 | Eb - Bb/D - Cm - F (verse) | cok fazla...",
        relatedLessons: [
            { courseKey: "piano", lessonId: 22, note: "Voicing - zengin akor duzenlemeleri" },
            { courseKey: "piano", lessonId: 20, note: "Polifoni" },
            { courseKey: "piano", lessonId: 16, note: "Dinamik kontrol" },
            { courseKey: "vocals", lessonId: 13, note: "Harmony - cok sesli" },
            { courseKey: "vocals", lessonId: 10, note: "Belting" },
            { courseKey: "vocals", lessonId: 11, note: "Falsetto / head voice" },
            { courseKey: "vocals", lessonId: 12, note: "Mix voice" },
            { courseKey: "guitar", lessonId: 30, note: "Dogaclama (Brian May solo)" },
            { courseKey: "music_theory", lessonId: 43, note: "Kadanslar" },
            { courseKey: "music_theory", lessonId: 46, note: "Kontrpuan (opera kismi)" },
            { courseKey: "rhythm", lessonId: 17, note: "Metric modulation" }
        ],
        instruments: {
            piano: {
                info: "Grand Piano | Freddie Mercury Stili",
                sections: [
                    {
                        name: "Intro (A Capella Sonrasi)",
                        tab: [
                            "  Bb6                    C7",
                            "  Sol:  Bb2              C3",
                            "  Sag:  D4-F4-Bb4-D5    E4-G4-Bb4-C5",
                            "",
                            "  F7                     Bb",
                            "  Sol:  F2               Bb2",
                            "  Sag:  A4-C5-Eb5-F5    Bb4-D5-F5"
                        ].join("\n")
                    },
                    {
                        name: "Ballad Verse",
                        tab: [
                            "  Eb              Bb/D           Cm",
                            "  Sol:  Eb2-Bb2   Bb2-D3        C3-G3",
                            "  Sag:  Eb4-G4-Bb4 D4-F4-Bb4   C4-Eb4-G4",
                            "",
                            "  Yumusak arpej hissiyati ile cal",
                            "  Dinamik: mp (orta-yumusak)"
                        ].join("\n")
                    },
                    {
                        name: "Opera Bolumu (Gallileo)",
                        tab: [
                            "  Hizli akor degisimleri:",
                            "  A - D - A - D - Bb - Eb - Bb - Eb",
                            "  Ab - Eb - Ab - Eb - Bb7 - Eb",
                            "",
                            "  Her akor agresif blok olarak calinir",
                            "  Dinamik: ff (cok guclu)"
                        ].join("\n")
                    }
                ]
            },
            guitar: {
                info: "Red Special | Brian May Harmonileri",
                sections: [
                    {
                        name: "Rock Bolumu Solo",
                        tab: [
                            "  Eb                       Bb",
                            "e|--11b13--11--8-----8--11--8--6---------|",
                            "B|-------------------8--------6---------|",
                            "G|---------------------------------------|",
                            "D|---------------------------------------|",
                            "A|---------------------------------------|",
                            "E|---------------------------------------|",
                            "",
                            "  b=bend  Brian May coklu harmoni"
                        ].join("\n")
                    }
                ]
            },
            vocals: {
                info: "Tenor-Soprano Aralik | 4+ Oktav | Korolu",
                sections: [
                    {
                        name: "Intro A Capella",
                        tab: [
                            "  \"Is this the real life, is this just fantasy\"",
                            "  Bas:     Bb3 - Bb3 - A3 - Bb3 - C4 - Bb3",
                            "  Melodi:  F4 - F4 - E4 - F4 - G4 - F4",
                            "",
                            "  4 sesli harmoni (SATB)",
                            "  Rubato (serbest zamanlama)"
                        ].join("\n")
                    },
                    {
                        name: "Opera Bolumu",
                        tab: [
                            "  \"Galileo\" notalar: Bb4 (alcak) -> Bb5 (tiz)",
                            "  Gittikce yukselen falsetto",
                            "",
                            "  Freddie'nin ses araligi: F2 - F6",
                            "  Bu bolum mix voice + belting + falsetto karisimi"
                        ].join("\n")
                    }
                ]
            }
        }
    },

    {
        id: 18,
        title: "Money",
        artist: "Pink Floyd",
        year: 1973,
        genre: "progressive-rock",
        difficulty: "professional",
        tempo: "120 BPM",
        timeSignature: "7/4 (verse) -> 4/4 (solo)",
        key: "B minor",
        chords: "Bm7 (verse) | Em - Bm (solo)",
        relatedLessons: [
            { courseKey: "bass_guitar", lessonId: 15, note: "Blues turunde bas" },
            { courseKey: "bass_guitar", lessonId: 7, note: "Groove kaliplari" },
            { courseKey: "rhythm", lessonId: 16, note: "Asimetrik olculer (7/4)" },
            { courseKey: "rhythm", lessonId: 17, note: "Metric modulation" },
            { courseKey: "drums", lessonId: 17, note: "Odd time signatures" },
            { courseKey: "guitar", lessonId: 17, note: "Blues dizisi (solo)" },
            { courseKey: "music_theory", lessonId: 15, note: "Senkop" },
            { courseKey: "tone_effects", lessonId: 5, note: "Delay (solo)" }
        ],
        instruments: {
            bass: {
                info: "Standard Akor | Parmak Stili | 7/4 Olcu!",
                sections: [
                    {
                        name: "Ana Riff (7/4 Olcu)",
                        tab: [
                            "  1  2  3  4  5  6  7",
                            "G|------------------------------|",
                            "D|--4---4---4---4---------------|",
                            "A|--2---2---2---2---4---2-------|",
                            "E|---------------------------0--|",
                            "",
                            "  7 vuruslu olcu! 4/4'ten farkli hissiyat",
                            "  Say: 1-2-3-4-5-6-7, 1-2-3-4-5-6-7..."
                        ].join("\n")
                    }
                ]
            },
            guitar: {
                info: "Standard Akor | Fuzz + Delay",
                sections: [
                    {
                        name: "Solo Bolumu (4/4'e Gecer)",
                        tab: [
                            "  Bm pentatonik:",
                            "e|--7--10--7----------10--7-----------|",
                            "B|-------------10--7--------10--7-----|",
                            "G|---------------------------------------|",
                            "D|---------------------------------------|",
                            "A|---------------------------------------|",
                            "E|---------------------------------------|",
                            "",
                            "  Solo kisminda 7/4'ten 4/4'e gecer"
                        ].join("\n")
                    }
                ]
            },
            drums: {
                info: "7/4 Olcu | Nick Mason",
                sections: [
                    {
                        name: "Ana Beat (7/4)",
                        tab: [
                            "  1   2   3   4   5   6   7",
                            "HH|x-x-x-x-x-x-x-x-x-x-x-x-x-x|",
                            "SN|----o-------o-------o---------|",
                            "BD|o-------o-------o-------o-----|",
                            "",
                            "  7 vuruslu olcu - dikkatlice say!"
                        ].join("\n")
                    }
                ]
            }
        }
    },

    {
        id: 19,
        title: "Under Pressure",
        artist: "Queen & David Bowie",
        year: 1981,
        genre: "rock",
        difficulty: "intermediate",
        tempo: "115 BPM",
        timeSignature: "4/4",
        key: "D major",
        chords: "D - A/D - G/D - A/D",
        relatedLessons: [
            { courseKey: "bass_guitar", lessonId: 7, note: "Groove temelleri" },
            { courseKey: "bass_guitar", lessonId: 8, note: "Sekizlik nota kaliplari" },
            { courseKey: "bass_guitar", lessonId: 13, note: "Oktav calim" },
            { courseKey: "piano", lessonId: 14, note: "Arpej calimi" },
            { courseKey: "piano", lessonId: 15, note: "Eslik kaliplari" },
            { courseKey: "vocals", lessonId: 13, note: "Harmony / duet" },
            { courseKey: "vocals", lessonId: 10, note: "Belting" },
            { courseKey: "rhythm", lessonId: 5, note: "4/4 olcu" }
        ],
        instruments: {
            bass: {
                info: "Standard Akor | John Deacon'in Ikonik Hatti",
                sections: [
                    {
                        name: "Ana Bas Riffi (Ikonik)",
                        tab: [
                            "G|---------------------------------|",
                            "D|---0-0-0---0-0-0---0-0-0---0-0--|",
                            "A|---------------------------------|",
                            "E|---------------------------------|",
                            "",
                            "  D notasi uzerinde ritmik tekrar",
                            "  Dun-dun-dun da-da dun-dun"
                        ].join("\n")
                    },
                    {
                        name: "Verse Gelisimi",
                        tab: [
                            "G|---------------------------------|",
                            "D|---0-0-0---0-0-0---0------------|",
                            "A|--------------------0--2--3------|",
                            "E|---------------------------------|"
                        ].join("\n")
                    }
                ]
            },
            piano: {
                info: "Akustik Piyano | Arpej Pattern",
                sections: [
                    {
                        name: "Chorus Piyanoi",
                        tab: [
                            "  D              A/D",
                            "  Sol:  D3       D3",
                            "  Sag:  D4-F#4-A4  C#4-E4-A4",
                            "",
                            "  G/D            A/D",
                            "  Sol:  D3       D3",
                            "  Sag:  D4-G4-B4  C#4-E4-A4",
                            "",
                            "  Ritmik arpej paterni"
                        ].join("\n")
                    }
                ]
            },
            drums: {
                info: "Roger Taylor | Driving Beat",
                sections: [
                    {
                        name: "Ana Beat",
                        tab: [
                            "HH|x-x-x-x-x-x-x-x|",
                            "SN|----o-------o---|",
                            "BD|o---o---o---o---|"
                        ].join("\n")
                    }
                ]
            }
        }
    },

    {
        id: 20,
        title: "Wish You Were Here",
        artist: "Pink Floyd",
        year: 1975,
        genre: "progressive-rock",
        difficulty: "intermediate",
        tempo: "120 BPM",
        timeSignature: "4/4",
        key: "G major",
        chords: "Em - G - Em - G - Em - A - Em - A - G",
        relatedLessons: [
            { courseKey: "guitar", lessonId: 6, note: "Em, Am acik akorlari" },
            { courseKey: "guitar", lessonId: 7, note: "C ve G akorlari" },
            { courseKey: "guitar", lessonId: 9, note: "Strumming paterni" },
            { courseKey: "guitar", lessonId: 21, note: "Fingerpicking" },
            { courseKey: "guitar", lessonId: 15, note: "Pentatonik (intro solo)" },
            { courseKey: "guitar", lessonId: 19, note: "Slide ve bend" },
            { courseKey: "music_theory", lessonId: 18, note: "Major dizi" },
            { courseKey: "music_theory", lessonId: 31, note: "Akor yapilari" }
        ],
        instruments: {
            guitar: {
                info: "Standard Akor | Akustik 12-Telli + Elektrik",
                sections: [
                    {
                        name: "Intro Solo (Elektrik)",
                        tab: [
                            "e|---------12---12---12-----12---14b-12---|",
                            "B|--12b14---------12----12----------------|",
                            "G|----------------------------------------|",
                            "D|----------------------------------------|",
                            "A|----------------------------------------|",
                            "E|----------------------------------------|",
                            "",
                            "  b=bend  Duygusal ve yavas"
                        ].join("\n")
                    },
                    {
                        name: "Ana Akor Paterni (Akustik)",
                        tab: [
                            "  Em               G",
                            "e|--0--0--0--0------3--3--3--3----|",
                            "B|--0--0--0--0------0--0--0--0----|",
                            "G|--0--0--0--0------0--0--0--0----|",
                            "D|--2--2--2--2------0--0--0--0----|",
                            "A|--2--2--2--2------2--2--2--2----|",
                            "E|--0--0--0--0------3--3--3--3----|",
                            "",
                            "  C                D",
                            "e|--0--0--0--0------2--2--2--2----|",
                            "B|--1--1--1--1------3--3--3--3----|",
                            "G|--0--0--0--0------2--2--2--2----|",
                            "D|--2--2--2--2------0--0--0--0----|",
                            "A|--3--3--3--3------0--0--0--0----|",
                            "E|--------------------------0-----|"
                        ].join("\n")
                    }
                ]
            },
            bass: {
                info: "Standard Akor",
                sections: [
                    {
                        name: "Verse Bas",
                        tab: [
                            "  Em         G          C          D",
                            "G|--------------------------------------|",
                            "D|---------------------------0---0------|",
                            "A|--2---2---2--------3---3----------0---|",
                            "E|--0---0---0---3---3---3---------------|"
                        ].join("\n")
                    }
                ]
            }
        }
    },

    {
        id: 21,
        title: "Enjoy the Silence",
        artist: "Depeche Mode",
        year: 1990,
        genre: "pop",
        difficulty: "intermediate",
        tempo: "113 BPM",
        timeSignature: "4/4",
        key: "Eb major",
        chords: "Eb - Cm - Gm - Bb  (Capo 3: C - Am - Em - G)",
        relatedLessons: [
            { courseKey: "piano", lessonId: 9, note: "Temel akorlar (synth voicing)" },
            { courseKey: "piano", lessonId: 14, note: "Arpej calimi (synth riff)" },
            { courseKey: "piano", lessonId: 15, note: "Eslik kaliplari" },
            { courseKey: "keyboard", lessonId: 1, note: "Synth temelleri" },
            { courseKey: "guitar", lessonId: 21, note: "Fingerpicking / arpej" },
            { courseKey: "guitar", lessonId: 6, note: "Am, Em acik akorlari (capo ile)" },
            { courseKey: "guitar", lessonId: 7, note: "C ve G akorlari (capo ile)" },
            { courseKey: "tone_effects", lessonId: 6, note: "Chorus efekti (gitar)" },
            { courseKey: "tone_effects", lessonId: 5, note: "Delay efekti" },
            { courseKey: "drums", lessonId: 19, note: "Elektronik bateri" },
            { courseKey: "rhythm", lessonId: 22, note: "Elektronik muzik ritmi" },
            { courseKey: "music_theory", lessonId: 18, note: "Major dizi" },
            { courseKey: "music_theory", lessonId: 31, note: "Akor yapilari" },
            { courseKey: "vocals", lessonId: 8, note: "Pitch kontrolu" },
            { courseKey: "vocals", lessonId: 15, note: "Farkli turlerde vokal (pop)" }
        ],
        instruments: {
            piano: {
                info: "Synthesizer | Ikonik Synth Riff + Pad Akorlar",
                sections: [
                    {
                        name: "Intro Synth Melodisi (Ikonik Riff)",
                        tab: [
                            "  Bu riff sarki boyunca tekrarlar:",
                            "",
                            "  |  Eb          |  Cm          |",
                            "  |  Eb5-Bb4-G4  |  C5-G4-Eb4  |",
                            "",
                            "  |  Gm          |  Bb          |",
                            "  |  G4-D4-Bb3   |  Bb4-F4-D4  |",
                            "",
                            "  Ritim: Sekizlik notalarda yukari arpej",
                            "  Ses: Bright sawtooth synth veya brass pad"
                        ].join("\n")
                    },
                    {
                        name: "Verse Pad Akorlari",
                        tab: [
                            "  Eb                     Cm",
                            "  Sol:  Eb2-Bb2          C3-G3",
                            "  Sag:  Eb4-G4-Bb4       C4-Eb4-G4",
                            "",
                            "  Gm                     Bb",
                            "  Sol:  G2-D3            Bb2-F3",
                            "  Sag:  G4-Bb4-D5        Bb4-D5-F5",
                            "",
                            "  Ses: Yumusak string pad / warm synth",
                            "  Uzun sureli, her akor 2 olcu"
                        ].join("\n")
                    },
                    {
                        name: "Chorus Synth Bas + Arpej",
                        tab: [
                            "  Bas synth (sol el veya ayri kanal):",
                            "  Eb2 - Eb2 - Eb2 - Eb2 | C3 - C3 - C3 - C3",
                            "  G2 - G2 - G2 - G2     | Bb2 - Bb2 - Bb2 - Bb2",
                            "",
                            "  Sekizlik nota pattern, staccato hissi",
                            "  Sag el: Ayni arpej riff devam eder"
                        ].join("\n")
                    }
                ]
            },
            guitar: {
                info: "Capo 3 | Clean Ton + Chorus + Delay",
                sections: [
                    {
                        name: "Arpej Paterni (Capo 3. Perde)",
                        tab: [
                            "  Capo 3  (C seklinde calinir, Eb olarak duyulur)",
                            "",
                            "  C                          Am",
                            "e|----0-----------0--------0-----------0------|",
                            "B|------1---1-------1--------1---1-------1----|",
                            "G|--------0---0------0--------2---2-------2---|",
                            "D|--2-----------2--------2-----------2--------|",
                            "A|--3-----------------------0-----------------|",
                            "E|---------------------------------------------|",
                            "",
                            "  Em                         G",
                            "e|----0-----------0--------3-----------3------|",
                            "B|------0---0-------0--------0---0-------0----|",
                            "G|--------0---0------0--------0---0-------0---|",
                            "D|--2-----------2--------0-----------0--------|",
                            "A|-----------------------------------------------|",
                            "E|--0-----------------------3-----------------|"
                        ].join("\n")
                    },
                    {
                        name: "Chorus Strumming (Capo 3)",
                        tab: [
                            "  C              Am             Em             G",
                            "e|--0--0--0--0----0--0--0--0----0--0--0--0----3--3--3--3--|",
                            "B|--1--1--1--1----1--1--1--1----0--0--0--0----0--0--0--0--|",
                            "G|--0--0--0--0----2--2--2--2----0--0--0--0----0--0--0--0--|",
                            "D|--2--2--2--2----2--2--2--2----2--2--2--2----0--0--0--0--|",
                            "A|--3--3--3--3----0--0--0--0----2--2--2--2----2--2--2--2--|",
                            "E|-------------------------------0--0--0--0----3--3--3--3--|",
                            "",
                            "  Strumming: D  D  U  D  U",
                            "  Chorus'ta daha guclu, open strumming"
                        ].join("\n")
                    },
                    {
                        name: "Caposuz Versiyon (Barre Akorlar)",
                        tab: [
                            "  Eb             Cm             Gm             Bb",
                            "e|--6--6--6--6----3--3--3--3----3--3--3--3----1--1--1--1--|",
                            "B|--8--8--8--8----4--4--4--4----3--3--3--3----3--3--3--3--|",
                            "G|--8--8--8--8----5--5--5--5----3--3--3--3----3--3--3--3--|",
                            "D|--8--8--8--8----5--5--5--5----5--5--5--5----3--3--3--3--|",
                            "A|--6--6--6--6----3--3--3--3----5--5--5--5----1--1--1--1--|",
                            "E|-------------------------------3--3--3--3----1-----------|",
                            "",
                            "  Barre akor versiyonu (Capo olmadan)"
                        ].join("\n")
                    }
                ]
            },
            bass: {
                info: "Synth Bas (veya Bas Gitar Uyarlamasi)",
                sections: [
                    {
                        name: "Ana Bas Hatti",
                        tab: [
                            "  Eb             Cm             Gm             Bb",
                            "G|-----------------------------------------------------|",
                            "D|--1---1---1-----3---3---3-----5---5---5---3---3---3---|",
                            "A|--1---1---1-----3---3---3-----5---5---5---1---1---1---|",
                            "E|-----------------------------------------------------|",
                            "",
                            "  Sekizlik nota, staccato hissiyat",
                            "  Orijinalde synth bas kullanilir"
                        ].join("\n")
                    },
                    {
                        name: "Chorus (Daha Aktif)",
                        tab: [
                            "  Eb                           Cm",
                            "G|-------------------------------------------------|",
                            "D|--1---1---1---1---1---1---3---3---3---3---3---3---|",
                            "A|--1---1---1---1---1---1---3---3---3---3---3---3---|",
                            "E|-------------------------------------------------|",
                            "",
                            "  Gm                           Bb",
                            "G|-------------------------------------------------|",
                            "D|--5---5---5---5---5---5---3---3---3---3---3---3---|",
                            "A|--5---5---5---5---5---5---1---1---1---1---1---1---|",
                            "E|-------------------------------------------------|"
                        ].join("\n")
                    }
                ]
            },
            drums: {
                info: "Drum Machine | Elektronik Beat",
                sections: [
                    {
                        name: "Intro Beat (Minimal)",
                        tab: [
                            "HH|----x---x---x---|",
                            "SN|----------------|",
                            "BD|x-------x-------|",
                            "",
                            "  Sade, elektronik, acik hi-hat vurgulu"
                        ].join("\n")
                    },
                    {
                        name: "Verse / Chorus Beat",
                        tab: [
                            "HH|x-x-x-x-x-x-x-x|",
                            "CP|----x-------x---|",
                            "BD|x-------x-x-----|",
                            "",
                            "  CP = Clap (El Cirpma / Elektronik Clap)",
                            "  Snare yerine clap kullanilir",
                            "  Sade ama groove'lu elektronik pattern"
                        ].join("\n")
                    },
                    {
                        name: "Build-Up (Pre-Chorus)",
                        tab: [
                            "HH|x-x-x-x-x-x-x-x|",
                            "CP|----x-------x---|",
                            "BD|x-x-x-x-x-x-x-x|",
                            "",
                            "  Kick drum yogunlasir, enerji artar"
                        ].join("\n")
                    }
                ]
            },
            vocals: {
                info: "Bariton | Dave Gahan Stili | Bb2 - Bb4 Aralik",
                sections: [
                    {
                        name: "Verse Melodisi",
                        tab: [
                            "  \"Words like violence, break the silence\"",
                            "  Notalar: Bb3 - Bb3 - Ab3 - G3 - F3 - Eb3 - Eb3 - F3",
                            "",
                            "  Alcak ve karanlik tonlama",
                            "  Neredeyse konusma tonunda baslar"
                        ].join("\n")
                    },
                    {
                        name: "Chorus Melodisi",
                        tab: [
                            "  \"All I ever wanted, all I ever needed\"",
                            "  Notalar: Eb4 - Eb4 - D4 - Eb4 - F4 - Eb4 - D4 - C4",
                            "",
                            "  \"Is here, in my arms\"",
                            "  Notalar: Bb3 - G3 - Eb4 - D4",
                            "",
                            "  Chorus'ta ses yukselir, daha duygusal",
                            "  Hafif vibrato ile bitir"
                        ].join("\n")
                    }
                ]
            }
        }
    }
];

