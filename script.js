var musicTheoryLessons = [
    {
        id: 1, title: "1. Temel Notalar (Basic Notes)",
        content: "<p>Müzik teorisinin en temel yapı taşı olan 7 ana nota bulunmaktadır. Dijital ve modern sistemde bu notalar alfabenin harfleriyle gösterilir. Sırasıyla C (Do), D (Re), E (Mi), F (Fa), G (Sol), A (La) ve B (Si) olarak adlandırılırlar. Bu harf sistemini en başından ezberlemek, gelecekte akorları ve dizileri öğrenirken işini çok kolaylaştıracaktır. Dünyadaki tüm melodiler bu temel taşların üzerine inşa edilir.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Bunu haftanın günleri gibi düşünebilirsin. Nasıl ki Pazartesi'den başlayıp Pazar'a ulaştığımızda hafta bitmiyor ve tekrar Pazartesi'ye dönüyorsak, notalar da C'den başlayıp B'ye geldiğinde bitmez. B notasından sonra tekrar, ama bu sefer daha ince (tiz) bir C notasına geçiş yapılır ve bu döngü klavye boyunca sonsuza kadar devam eder.</p>",
        questions: [
            { q: "C harfi hangi notadır?", options: ["Do", "Re", "Mi"], a: "Do", e: "Nota harfleri sırasıyla: C=Do, D=Re, E=Mi, F=Fa, G=Sol, A=La, B=Si. C her zaman Do'dur." },
            { q: "A harfi hangi notadır?", options: ["La", "Sol", "Fa"], a: "La", e: "A harfi La notasını temsil eder. Akort referansı olan 440 Hz frekansı da A (La) notasıdır." },
            { q: "Si notasının harfi nedir?", options: ["A", "B", "C"], a: "B", e: "Si notası B harfiyle gösterilir. Sıralama: C-D-E-F-G-A-B yani Do-Re-Mi-Fa-Sol-La-Si." }
        ]
    },
    {
        id: 2, title: "2. Notalar ve Esler Seviye 1 (Notes & Rests 1)",
        content: "<p>Müzikte sadece hangi notaya basacağımız değil, o notaya ne kadar süre basılı tutacağımız da çok önemlidir. Birlik (Whole) nota en uzun süreli olanıdır. İkilik (Half) nota onun yarısı, Dörtlük (Quarter) ve Sekizlik (Eighth) notalar ise giderek kısalan süreleri ifade eder. Ayrıca müziğin nefes aldığı, hiçbir şey çalınmayan sessizlik anları vardır; bunlara da Es (Rest) adı verilir ve nota süreleriyle aynı mantıkta çalışırlar.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Birlik notayı tam büyük bir pizza olarak hayal et. Eğer notayı ikilik yaparsan pizzayı ortadan ikiye bölmüş olursun. Dörtlük yaparsan 4 eşit dilim elde edersin. Esler (Rests) ise pizzayı yemeyip masada sessizce beklediğin anlardır. Şarkının nefes alması için bu boşluklar şarttır.</p>",
        questions: [
            { q: "Sessizliği belirten işarete ne denir?", options: ["Es (Rest)", "Nota", "Diyez"], a: "Es (Rest)", e: "Es (Rest), müzikte hiçbir sesin çalınmadığı sessizlik anlarını ifade eder. Nota ses çıkarırken, Es sessizlik yaratır." },
            { q: "En uzun süre çalınan nota hangisidir?", options: ["Birlik (Whole)", "Sekizlik (Eighth)", "Dörtlük (Quarter)"], a: "Birlik (Whole)", e: "Birlik (Whole) nota en uzun süreli notadır. Sıralama: Birlik > İkilik > Dörtlük > Sekizlik. Her biri bir öncekinin yarısı kadardır." },
            { q: "Birlik nota kaç dörtlük notaya eşittir?", options: ["4", "2", "8"], a: "4", e: "Birlik nota = 2 ikilik = 4 dörtlük = 8 sekizlik. Her adımda süre yarıya bölünür." }
        ]
    },
    {
        id: 3, title: "3. Notalar ve Esler Seviye 2 (Notes & Rests 2)",
        content: "<p>Temel notaların ötesine geçtiğimizde müzik çok daha hızlanabilir. 16'lık (16th), 32'lik (32nd) ve hatta 64'lük (64th) notalar, saniyeler içine birden fazla ses sığdırılan çok hızlı pasajları ifade eder. Bunun yanında bir de Noktalı (Dotted) notalar vardır. Bir notanın yanına konan küçük bir nokta, o notanın kendi süresinin tam yarısı kadar daha uzatılmasını sağlar. Bu ritme esneklik katar.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Nokta işaretini, notanın devlete ödediği ekstra bir vergi gibi düşün. Örneğin elinde 2 saniye sürecek bir ikilik nota var. Yanına nokta koyduğunda, 2'nin yarısı olan 1 saniyeyi de ona eklersin. Sonuç olarak o notayı tam 3 saniye boyunca uzatarak çalman gerekir.</p>",
        questions: [
            { q: "Nokta işareti notanın süresini ne kadar uzatır?", options: ["Kendi değerinin yarısı kadar", "İki katı", "Uzatmaz"], a: "Kendi değerinin yarısı kadar", e: "Nokta, notanın kendi değerinin yarısını ekler. Örneğin noktalı dörtlük = 1 + 0.5 = 1.5 vuruş." },
            { q: "En hızlı nota türü hangisidir?", options: ["64'lük", "16'lık", "Birlik"], a: "64'lük", e: "64'lük nota en kısa süreli notadır. Birlik notanın 1/64'ü kadar sürer. Çok hızlı pasajlarda kullanılır." },
            { q: "Noktalı ikilik nota kaç vuruştur?", options: ["3", "2", "4"], a: "3", e: "İkilik nota = 2 vuruş. Nokta yarısını ekler: 2 + 1 = 3 vuruş." }
        ]
    },
    {
        id: 4, title: "4. Tupletler ve Üçlemeler (Tuplets & Triplets)",
        content: "<p>Müzikte ritimler genellikle 2'ye veya 4'e bölünür, bu matematiğin doğal akışıdır. Ancak bazen bu düz akışı kırmak isteriz. Sadece 2 notanın sığması gereken bir zaman dilimine, eşit aralıklarla 3 nota sığdırmaya Üçleme (Triplet) denir. Eğer aynı süreye 5 nota sıkıştırırsak buna Quintuplet denir. Bu işlem müziğe sıkışık, yuvarlak ve dalgalı bir hissiyat kazandırır.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Bir asansör düşün, kapasitesi tam 2 kişiliktir (normal ritim). Ancak sen inatla bu asansöre 3 kişiyi (triplet) aynı anda bindirip sıkıştırırsın. Asansörün inme süresi aynı kalır ama içindeki hareketlilik ve sıkışıklık hissi değişmiştir.</p>",
        questions: [
            { q: "2 notalık süreye 3 nota sığdırmaya ne denir?", options: ["Triplet", "Duplet", "Rest"], a: "Triplet", e: "Triplet (üçleme), 2 notanın süresine 3 nota sıkıştırmaktır. Caz ve blues'ta sıkça kullanılır." },
            { q: "5 nota sığdırmaya ne ad verilir?", options: ["Quintuplet", "Triplet", "Octave"], a: "Quintuplet", e: "Quintuplet, normal süreye 5 nota sığdırmaktır. 'Quint' Latince 5 demektir (triplet=3, quintuplet=5)." },
            { q: "Üçlemeler ritme nasıl bir etki katar?", options: ["Sıkışık ve yuvarlak bir his", "Düz ve robotik", "Sessizlik"], a: "Sıkışık ve yuvarlak bir his", e: "Üçlemeler düz ikili bölünmeyi kırarak müziğe akıcı, sallanan ve yuvarlak bir karakter katar." }
        ]
    },
    {
        id: 5, title: "5. Treble ve Bass Anahtarları (Clefs)",
        content: "<p>Notalar, Porte (Staff) adı verilen 5 paralel çizgi üzerine yazılır. Ancak bu çizgilerin hangi notalara denk geldiğini anlamak için en başa bir Anahtar (Clef) koymamız gerekir. Treble Clef (Sol Anahtarı) keman, kadın sesi veya piyanonun sağ eli gibi ince ve tiz sesleri temsil eder. Bass Clef (Fa Anahtarı) ise bas gitar, erkek sesi veya piyanonun sol eli gibi kalın ve pes sesleri temsil eder.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Porte adı verilen 5 çizgiyi yüksek bir apartman olarak düşün. Treble Clef apartmanın üst katlarını temsil eder, burada kuşlar ve ince sesler vardır. Bass Clef ise apartmanın bodrum katlarını ve temellerini temsil eder, burada daha kalın ve gürleyen sesler barınır.</p>",
        questions: [
            { q: "Treble Clef hangi sesler için kullanılır?", options: ["İnce/Tiz", "Kalın/Pes", "Sessiz"], a: "İnce/Tiz", e: "Treble Clef (Sol Anahtarı) tiz sesler içindir: keman, flüt, kadın sesi, piyanonun sağ eli." },
            { q: "Bass Clef diğer adı nedir?", options: ["Fa Anahtarı", "Sol Anahtarı", "Do Anahtarı"], a: "Fa Anahtarı", e: "Bass Clef = Fa Anahtarı (pes sesler). Treble Clef = Sol Anahtarı (tiz sesler). İsimleri, porteye yerleştirdikleri referans notasından gelir." },
            { q: "Porte kaç çizgidir?", options: ["5", "6", "4"], a: "5", e: "Porte (Staff) 5 yatay paralel çizgiden ve aralarındaki 4 boşluktan oluşur. Toplam 9 nota pozisyonu sunar." }
        ]
    },
    {
        id: 6, title: "6. Ek Çizgiler (Ledger Lines)",
        content: "<p>Porte (Staff) sadece 5 çizgiden oluştuğu için tüm notaları içine sığdırmak fiziksel olarak imkansızdır. Klavyedeki çok ince veya çok kalın notaları yazmamız gerektiğinde, portenin dışına taşıp küçük, yatay ve kısa çizgiler ekleriz. Bu geçici çizgilere Ek Çizgi (Ledger Line) adı verilir. Çizgiler portenin hem üstüne hem de altına eklenebilir.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Apartmanın (porte) standart 5 katı dolduğunda, çatının üzerine veya bodrumun daha da altına eşya koyabilmek için geçici seyyar merdivenler kurmak gibidir. Sadece o notayı tutmak için kısa bir anlığına var olurlar.</p>",
        questions: [
            { q: "Porte dışına taşan notalara ne çizilir?", options: ["Ek Çizgi (Ledger Line)", "Nokta", "Diyez"], a: "Ek Çizgi (Ledger Line)", e: "Porte sadece 5 çizgidir ve tüm notaları kapsamaz. Porte dışındaki notalar için geçici kısa çizgiler (Ledger Line) eklenir." },
            { q: "Ledger Line neden kullanılır?", options: ["Çok ince/kalın sesleri yazmak için", "Sesi kısmak için", "Hızlandırmak için"], a: "Çok ince/kalın sesleri yazmak için", e: "Portenin 5 çizgisi sınırlı sayıda nota tutar. Çok tiz veya çok pes sesleri yazmak için ek çizgiler eklenir." },
            { q: "Ek çizgiler portenin neresinde bulunur?", options: ["Hem altında hem üstünde", "Sadece içinde", "Sadece üstünde"], a: "Hem altında hem üstünde", e: "Ek çizgiler portenin hem üstüne (tiz notalar) hem de altına (pes notalar) eklenebilir." }
        ]
    },
    {
        id: 7, title: "7. Alto ve Tenor Anahtarları (Alto & Tenor Clef)",
        content: "<p>Treble ve Bass anahtarları en yaygın olanlar olsa da, orkestra müziğinde orta frekanslarda çalan bazı özel enstrümanlar vardır. Örneğin Viyola, sesi ne tam olarak çok ince ne de tam olarak çok kalındır. Sürekli ek çizgi (Ledger line) okumalarını engellemek için tam orta frekansları hedef alan Alto ve Tenor anahtarları (C-Clef) kullanılır. Genellikle orkestratörler tarafından bilinmesi şarttır.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Bunlar, apartmandaki normal katlar (Treble) ile bodrum (Bass) arasına gizlenmiş olan asma katları veya gizli servis katlarını doğrudan açan özel asansör anahtarlarıdır. Sadece o katlarda işi olan özel kişiler (Viyola çalanlar) kullanır.</p>",
        questions: [
            { q: "Alto ve Tenor anahtarları hangi harfle bilinir?", options: ["C-Clef", "G-Clef", "F-Clef"], a: "C-Clef", e: "C-Clef (Do Anahtarı) orta frekansları hedef alır. G-Clef = Treble (Sol), F-Clef = Bass (Fa)." },
            { q: "Hangi enstrüman Alto anahtarı okur?", options: ["Viyola", "Bas Gitar", "Flüt"], a: "Viyola", e: "Viyola ne çok tiz ne çok pes olduğu için Alto (C) anahtarı kullanır. Bas gitar Bass Clef, flüt Treble Clef okur." },
            { q: "Bu anahtarlar genelde kimler için gereklidir?", options: ["Orkestratörler", "Sadece Bateristler", "Sadece Şarkıcılar"], a: "Orkestratörler", e: "Orkestratörler tüm enstrümanlar için partitür yazarlar, bu yüzden Alto ve Tenor anahtarlarını da bilmeleri şarttır." }
        ]
    },
    {
        id: 8, title: "8. Dinamikler (Dynamics)",
        content: "<p>Müzikte hangi notanın çalınacağının yanında, o notanın ne kadar şiddetli veya yumuşak çalınacağı duyguyu belirleyen en önemli unsurdur. Nota kağıdında Piano (p) yazıyorsa bu çok yumuşak ve kısık sesle çalınacak demektir. Forte (f) yazıyorsa güçlü ve yüksek sesle çalınmalıdır. Sesi yavaşça, adım adım artırmaya Crescendo, yavaşça ve eriyerek azaltmaya ise Diminuendo adı verilir.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Bunu televizyonun veya telefonun ses açma/kısma düğmesi gibi düşün. Piano (p) tuşuna basıp sesi kısmaktır. Crescendo ise elini '+' tuşuna basılı tutup sesi kademeli olarak zirveye ulaştırmaktır. Birine sır verirken fısıldamak ile tehlikeyi bağırarak haber vermek arasındaki farktır.</p>",
        questions: [
            { q: "Piano (p) ne anlama gelir?", options: ["Yumuşak çalmak", "Sert çalmak", "Hızlı çalmak"], a: "Yumuşak çalmak", e: "Piano (p) İtalyanca 'yumuşak' demektir. Dinamik işaretleri İtalyancadır: pp=çok yumuşak, p=yumuşak, mp=orta yumuşak." },
            { q: "Forte (f) ne demektir?", options: ["Güçlü/Yüksek ses", "Sessiz", "Yavaş"], a: "Güçlü/Yüksek ses", e: "Forte (f) İtalyanca 'güçlü' demektir. ff=çok güçlü, fff=son derece güçlü. Piano'nun tam zıttıdır." },
            { q: "Sesi yavaşça artırmaya ne denir?", options: ["Crescendo", "Diminuendo", "Legato"], a: "Crescendo", e: "Crescendo sesi kademeli artırmak, Diminuendo kademeli azaltmaktır. Legato ise artikülasyonla ilgilidir (notaları bağlama)." }
        ]
    },
    {
        id: 9, title: "9. Artikülasyon (Articulation)",
        content: "<p>Notaları birbirine nasıl bağladığımız veya onları nasıl kopardığımız Artikülasyon konusudur. Eğer notaları aralarında hiç boşluk kalmayacak şekilde, tek bir nefes gibi pürüzsüzce birbirine bağlayarak çalıyorsan buna Legato denir. Eğer notaları aniden kesiyor, çok kısa tutuyor ve zıplayarak çalıyorsan buna Staccato denir. Bu seçim şarkının ruh halini tamamen değiştirir.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Legato, düz ve buz gibi bir zeminde patenle hiç takılmadan kaymak gibidir. Staccato ise yazın öğlen sıcağında cayır cayır yanan kumlarda çıplak ayakla koşmak gibidir; ayakların yanmasın diye kuma basar basmaz hemen çekersin (kısa ve zıplayan hareketler).</p>",
        questions: [
            { q: "Kesik kesik çalmaya ne denir?", options: ["Staccato", "Legato", "Forte"], a: "Staccato", e: "Staccato İtalyanca 'ayrılmış' demektir. Notalar kısa tutulur ve aralarında boşluk bırakılır. Nota üstündeki nokta ile gösterilir." },
            { q: "Pürüzsüzce bağlamaya ne denir?", options: ["Legato", "Staccato", "Tempo"], a: "Legato", e: "Legato İtalyanca 'bağlı' demektir. Notalar aralarında boşluk olmadan akıcı şekilde birbirine bağlanır." },
            { q: "Artikülasyon neyi belirler?", options: ["Notaların bağlanma şeklini", "Şarkının hızını", "Ses şiddetini"], a: "Notaların bağlanma şeklini", e: "Artikülasyon notaların nasıl bağlandığını/ayrıldığını belirler. Hız = Tempo, Ses şiddeti = Dinamik konusudur." }
        ]
    },
    {
        id: 10, title: "10. Tını (Timbre)",
        content: "<p>Dünyadaki farklı enstrümanların aynı notayı, aynı ses şiddetiyle çalmalarına rağmen kulağımıza tamamen farklı gelmesinin sebebi Tını (Timbre) yani Sesin Rengi'dir. Bir piyanonun içindeki tahta ve tel yapısı ile, flütün içinden geçen havanın yapısı ses dalgasının şeklini değiştirir. Bu sayede frekans (nota) aynı olsa bile biz o sesin karakterini saniyesinde ayırt ederiz.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Gözlerin kapalıyken en yakın arkadaşın Ali ile annenin sana aynı ses tonuyla 'Merhaba' demesi gibidir. Söylenen kelime ve şiddet birebir aynıdır, ancak ses tellerinin dokusu o sese kişisel bir parmak izi bırakır. Enstrümanların tınısı onların parmak izidir.</p>",
        questions: [
            { q: "Sesin rengine ne ad verilir?", options: ["Tını (Timbre)", "Dinamik", "BPM"], a: "Tını (Timbre)", e: "Tını (Timbre) sesin rengidir — aynı notayı çalan farklı enstrümanları ayırt etmemizi sağlar. Dinamik ses şiddeti, BPM ise hızdır." },
            { q: "Tını sayesinde neyi ayırt ederiz?", options: ["Hangi enstrümanın çaldığını", "Şarkının kaç BPM olduğunu", "Notanın uzunluğunu"], a: "Hangi enstrümanın çaldığını", e: "Her enstrümanın kendine özgü bir ses yapısı (harmonik dizisi) vardır. Bu yüzden aynı nota bile piyano ve gitarda farklı duyulur." },
            { q: "Piyano ve gitarın aynı notayı çalması aynı tınıyı mı verir?", options: ["Hayır", "Evet", "Bazen"], a: "Hayır", e: "Hayır, çünkü piyanoda çeliç tel çekiçle vurulur, gitarda ise tel parmakla çekilir. Fiziksel yapı farkı ses dalgasının şeklini değiştirir." }
        ]
    },
    {
        id: 11, title: "11. Tempo ve BPM",
        content: "<p>Müziğin zaman içinde ne kadar hızlı akıp gittiğini Tempo belirler. Modern müzikte bu hız BPM (Beats Per Minute) yani Dakikadaki Vuruş Sayısı ile kesin olarak ölçülür. Klasik müzikte ise bu hızı belirtmek için İtalyanca terimler kullanılır; örneğin Adagio çok yavaş ve ağır çalınması gerektiğini, Allegro ise neşeli ve oldukça hızlı çalınması gerektiğini belirtir.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Bunu insan kalbinin atış hızı (nabız) gibi düşünebilirsin. Yatağında uyurken nabzın 60 BPM civarındadır ve her şey yavaş, sakindir. Ancak koşu bandına çıktığında nabzın 130 BPM'e yükselir, ritim hızlanır ve her şey daha enerjik bir hal alır.</p>",
        questions: [
            { q: "BPM neyin kısaltmasıdır?", options: ["Beats Per Minute", "Basic Piano", "Blue Pentatonic"], a: "Beats Per Minute", e: "BPM = Beats Per Minute = Dakikadaki Vuruş Sayısı. Müziğin hızını sayısal olarak belirler." },
            { q: "120 BPM saniyede kaç vuruştur?", options: ["2", "1", "3"], a: "2", e: "120 vuruş / 60 saniye = saniyede 2 vuruş. 60 BPM ise saniyede 1 vuruştur (saat gibi tıklar)." },
            { q: "Allegro nasıl bir tempodur?", options: ["Hızlı", "Yavaş", "Duran"], a: "Hızlı", e: "Allegro İtalyanca 'neşeli/hızlı' demektir (120-156 BPM). Adagio=yavaş, Andante=yürüyüş hızı, Presto=çok hızlı." }
        ]
    },
    {
        id: 12, title: "12. Basit Ölçüler (Simple Meters)",
        content: "<p>Nota kağıdının başında yer alan kesirli sayılara Ölçü İşareti denir. Üstteki sayı, her bir müzikal döngüde (ölçüde) kaça kadar sayacağımızı belirtir. 2/4, 3/4 ve 4/4 gibi ölçülere Basit Ölçüler denir çünkü içlerindeki her bir vuruş tam olarak iki eşit parçaya bölünebilir. Pop müziklerin neredeyse tamamı 1-2-3-4 diye sayılan 4/4'lük ölçüyle yazılır.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Bunu bir pizzayı dilimlemek olarak düşün. 4/4'lük ölçü, tepsiyi tam olarak 4 eşit dilime bölmek demektir. Ne eksik ne fazla. 3/4'lük ölçü (Vals müziği) ise pizzayı 3 eşit dilime bölmektir. Her tepsi dolduğunda yeni bir tepsiye (ölçüye) geçilir.</p>",
        questions: [
            { q: "Üstteki sayı neyi belirtir?", options: ["Vuruş sayısını", "Nota türünü", "Hızı"], a: "Vuruş sayısını", e: "Ölçü işaretinde üstteki sayı her ölçüde kaç vuruş olduğunu, alttaki sayı ise hangi nota türünün bir vuruş sayıldığını belirtir." },
            { q: "En popüler müzik ölçüsü nedir?", options: ["4/4", "3/4", "5/8"], a: "4/4", e: "4/4 (dörtlük vuruştan 4 tane) pop, rock ve neredeyse tüm modern müziğin standart ölçüsüdür. 'Common Time' olarak da bilinir." },
            { q: "Vals genelde hangi ölçüdedir?", options: ["3/4", "4/4", "6/8"], a: "3/4", e: "Vals 3/4'lük ölçüdedir — BİR-iki-üç, BİR-iki-üç şeklinde sayılır. İlk vuruş ağırlıklı, klasik dans ritmidir." }
        ]
    },
    {
        id: 13, title: "13. Bileşik Ölçüler (Compound Meters)",
        content: "<p>Bileşik ölçüler, basit ölçülerin aksine vuruşların ikiye değil, üçe (üçlemeler halinde) bölündüğü zaman sistemleridir. 6/8, 9/8 ve 12/8 en bilinen bileşik ölçülerdir. Bu sistemde müzik çok daha yuvarlak, sallantılı ve süzülüyormuş gibi bir hissiyat verir. Blues, eski R&B ve bazı İrlanda folk müziklerinin o kendine has ritmi bu ölçülerden gelir.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Dörtnala koşan bir atı hayal et. Ayak sesleri 'da-da-dam, da-da-dam' şeklinde üçlü gruplar halinde duyulur. Bu ritim, robotik bir yürüyüşten ziyade atın o doğal sallantısını hissetmeni sağlayan bileşik ölçünün ta kendisidir.</p>",
        questions: [
            { q: "6/8'lik ölçü hangi kategoriye girer?", options: ["Bileşik (Compound)", "Basit (Simple)", "Asimetrik"], a: "Bileşik (Compound)", e: "6/8 bileşik ölçüdür çünkü vuruşlar üçerli gruplanır (3+3). Basit ölçülerde (2/4, 3/4, 4/4) vuruşlar ikiye bölünür." },
            { q: "Bileşik ölçülerde vuruşlar kaça bölünür?", options: ["Üçe (3)", "İkiye (2)", "Dörde (4)"], a: "Üçe (3)", e: "Basit ölçülerde her vuruş ikiye bölünür (1-ve, 2-ve). Bileşik ölçülerde ise üçe bölünür (1-ve-a, 2-ve-a), bu yüzden sallantılı duyulur." },
            { q: "12/8'lik bir blues ritmi nasıl hissettirir?", options: ["Sallantılı/Üçlemeli", "Düz ve robotik", "Sessiz"], a: "Sallantılı/Üçlemeli", e: "12/8'de her vuruş üçe bölünür (4 ana vuruş × 3 = 12). Bu üçleme, blues'un karakteristik 'shuffle' hissini verir." }
        ]
    },
    {
        id: 14, title: "14. Asimetrik Ölçüler (Asymmetrical Meters)",
        content: "<p>Eğer bir ölçüdeki vuruşlar eşit gruplara (2'li veya 3'lü) bölünemiyorsa buna Asimetrik Ölçü denir. En bilinenleri 5/8 ve 7/8'dir. Örneğin 5 vuruşluk bir ölçüyü matematiksel olarak ancak 2+3 veya 3+2 şeklinde asimetrik şekilde ayırabilirsiniz. Bu ölçüler Balkan müziğinde, Orta Doğu ezgilerinde ve Progresif Rock müziğinde sıkça duyduğumuz o garip ve hipnotik hissiyatı yaratır.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Yolda yürürken her beşinci adımında bir ayağının takıldığını ve ritmik olarak hafifçe topalladığını düşün. Düz bir yürüyüş değildir ama bu topallamanın kendi içinde son derece akılda kalıcı, tuhaf bir dans hissi vardır.</p>",
        questions: [
            { q: "Hangisi asimetrik bir ölçüdür?", options: ["7/8", "4/4", "6/8"], a: "7/8", e: "7/8 asimetriktir çünkü 7 vuruş eşit ikili veya üçlü gruplara bölünemez (2+2+3 veya 3+2+2). 4/4 basit, 6/8 bileşik ölçüdür." },
            { q: "Asimetrik ölçüler nasıl bölünür?", options: ["Düzensiz (2+3 vb.)", "Eşit ikiye", "Eşit üçe"], a: "Düzensiz (2+3 vb.)", e: "Asimetrik ölçülerde vuruşlar eşit değildir: 5/8=2+3 veya 3+2, 7/8=2+2+3 veya 3+2+2. Bu düzensizlik karakteristik 'aksak' hissi yaratır." },
            { q: "5/8'lik ölçü genelde nasıl gruplanır?", options: ["3+2 veya 2+3", "4+1", "5 eşit vuruş"], a: "3+2 veya 2+3", e: "5 vuruş eşit bölünemez. 3+2 (uzun-kısa) veya 2+3 (kısa-uzun) şeklinde asimetrik gruplanır. Balkan ve Türk halk müziğinde yaygındır." }
        ]
    },
    {
        id: 15, title: "15. Senkop (Syncopation)",
        content: "<p>Müzikte genellikle dinleyici vurgunun güçlü zamanlarda (örneğin 1. ve 3. vuruşlarda) olmasını bekler. Ancak besteci bu vurguyu bilerek güçlü zamanlardan alıp aralardaki zayıf (ve) zamanlara kaydırırsa buna Senkop (Syncopation) denir. Dinleyicinin beklentisiyle oynayan bu ritmik şaşırtmaca, müziğe groove katar ve özellikle Funk, Caz ve Latin müziklerinin ruhunu oluşturur.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Düz ve tempolu bir şekilde yürürken aniden bir arkadaşının arkadan omuzuna dokunup seni ritimden çıkardığını düşün. Beklenmedik o küçük tökezleme hissi seni sarsar ve uyandırır. İşte müzikte insanı dans ettiren şey bu beklenmedik sarsıntılardır.</p>",
        questions: [
            { q: "Vurguyu zayıf zamanlara kaydırmaya ne denir?", options: ["Senkop (Syncopation)", "Legato", "Arpej"], a: "Senkop (Syncopation)", e: "Senkop, vurgunun beklenen güçlü vuruştan (1, 3) zayıf vuruşa ('ve' zamanları) veya ölçü arasına kaydırılmasıdır." },
            { q: "Senkop müziğe ne katar?", options: ["Groove ve dans hissi", "Hüzün", "Sessizlik"], a: "Groove ve dans hissi", e: "Senkop dinleyicinin ritmik beklentisini bozarak müziğe hareket, sallantı ve dans edilebilirlik katar. Funk'ın 'groove' hissi senkoptan gelir." },
            { q: "Hangi tür müzik senkop ile doludur?", options: ["Caz/Funk", "Klasik Müzik", "Ninni"], a: "Caz/Funk", e: "Caz ve Funk müzik senkop üzerine kuruludur. James Brown'ın funk'ı, caz swing'i ve reggae'nin offbeat'i hep senkop örnekleridir." }
        ]
    },
    {
        id: 16, title: "16. Diyez ve Bemol (Sharps & Flats)",
        content: "<p>Doğadaki tüm sesler 7 temel notadan ibaret değildir; bu notaların aralarında yarım seslik (half-step) ince geçişler bulunur. Bir temel notayı yarım ses inceleştirmek (tizleştirmek) istediğimizde Diyez (#) işaretini, yarım ses kalınlaştırmak (pesleştirmek) istediğimizde ise Bemol (b) işaretini kullanırız. Bunlara Arızi (Accidental) işaretler denir ve piyanodaki siyah tuşları oluştururlar.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Standart bir apartmanda katları çıkıyorsun. 3. kat ile 4. kat arasında normalde durulmaz, ancak arada bir asma kat vardır. 3'ten asma kata çıkarsan bu Diyez'dir, 4'ten asma kata inersen bu Bemol'dür. Aslında ikisi de seni aynı gizli odaya götürür.</p>",
        questions: [
            { q: "Yarım ses tizleştiren işaret nedir?", options: ["Diyez (#)", "Bemol (b)", "Naturel"], a: "Diyez (#)", e: "Diyez (#) işareti notayı yarım ses yukarı (tize) çeker. Piyanoda bir beyaz tuştan sağındaki siyah tuşa geçmek gibidir." },
            { q: "Bemol ne yapar?", options: ["Yarım ses pesleştirir", "Yarım ses tizleştirir", "Sesi kapatır"], a: "Yarım ses pesleştirir", e: "Bemol (b) işareti notayı yarım ses aşağı (pese) çeker. Diyezin tam tersi yönde çalışır." },
            { q: "C# ve Db aynı nota mıdır?", options: ["Evet", "Hayır", "Bazen"], a: "Evet", e: "C# (Do diyez) ve Db (Re bemol) enharmonik eşdeğerdir — piyanoda aynı siyah tuşa basılır. Farklı isim, aynı frekans." }
        ]
    },
    {
        id: 17, title: "17. Donanım (Key Signatures)",
        content: "<p>Bir şarkıda bazı notaların sürekli diyez veya bemol çalınması gerekiyorsa, bunu her notanın yanına tek tek yazmak nota kağıdını çok karmaşık hale getirir. Bunun yerine, şarkının en başında anahtarın hemen yanına bu işaretler topluca yazılır; buna Donanım (Key Signature) denir. Bu toplu işaretler bize şarkının hangi majör veya minör tonda (anahtarda) yazıldığını gösterir.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Bir binanın giriş kapısına asılmış kesin güvenlik kurallarıdır. Binanın kapısında 'Burada tüm F harfleri F# okunacaktır' kuralı (Donanım) asılıysa, sen o binanın (şarkının) neresinde olursan ol karşılaştığın her F'yi F# olarak çalmak zorundasın.</p>",
        questions: [
            { q: "Şarkının başındaki arızi işaret topluluğuna ne denir?", options: ["Donanım (Key Signature)", "Ölçü İşareti", "Tempo"], a: "Donanım (Key Signature)", e: "Donanım (Key Signature), şarkının başına yazılan diyez veya bemol topluluğudur. Şarkı boyunca hangi notaların otomatik olarak değişeceğini belirler." },
            { q: "Donanım neyi belirtir?", options: ["Şarkının tonunu/anahtarını", "Şarkının hızını", "Kimlerin çaldığını"], a: "Şarkının tonunu/anahtarını", e: "Donanımdaki diyez/bemol sayısı ve sırası, şarkının hangi majör veya minör tonda yazıldığını gösterir. Tempo veya dinamik ile ilgisi yoktur." },
            { q: "Hiç diyez/bemol yoksa genelde hangi tondur?", options: ["C Majör / A Minör", "D Majör", "F Minör"], a: "C Majör / A Minör", e: "Donanımda hiç arızi yoksa şarkı C Majör veya onun relatif minörü olan A Minör tonundadır. Piyanoda sadece beyaz tuşlarla çalınır." }
        ]
    },
    {
        id: 18, title: "18. Majör Dizi (Major Scale)",
        content: "<p>Diziler (Scales) belirli kurallara göre sıralanmış nota merdivenleridir. Majör dizi, dinleyicide her zaman mutlu, aydınlık, enerjik ve umut dolu bir his uyandırır. Bu hissi yaratan sihirli formül aralıkların sıralamasıdır: Tam-Tam-Yarım-Tam-Tam-Tam-Yarım. Eğer piyanoda C (Do) notasından başlayıp sadece beyaz tuşlara basarak bir oktav çıkarsan, otomatik olarak C Majör dizisini çalmış olursun.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Majör diziyi bol şekerli, vanilyalı çok tatlı bir kek tarifi gibi düşünebilirsin. Malzemelerin (aralıkların) bu spesifik sırayla karıştırılması, fırından her zaman insanların yüzünü güldüren mutlu bir yemeğin çıkmasını garanti eder.</p>",
        questions: [
            { q: "Majör dizinin ilk üç aralığı nedir?", options: ["Tam-Tam-Yarım", "Tam-Yarım-Tam", "Yarım-Tam-Tam"], a: "Tam-Tam-Yarım", e: "Majör dizi formülü: T-T-Y-T-T-T-Y. İlk üç adım Tam-Tam-Yarım'dır. Bu formül tüm majör dizilerde aynıdır." },
            { q: "Nasıl duyulur?", options: ["Mutlu/Parlak", "Karanlık", "Gergin"], a: "Mutlu/Parlak", e: "Majör diziler mutlu, aydınlık ve neşeli bir karakter taşır. Minör diziler ise hüzünlü ve karanlık duyulur." },
            { q: "C Majör dizisinde hangi notalar var?", options: ["CDEFGAB", "CDE#FGA#B", "Sadece siyahlar"], a: "CDEFGAB", e: "C Majör dizisi piyanoda sadece beyaz tuşlarla çalılır: C-D-E-F-G-A-B. Hiç diyez veya bemol içermez." }
        ]
    },
    {
        id: 19, title: "19. Doğal Minör Dizi (Natural Minor)",
        content: "<p>Majör dizinin tam zıttı olan Doğal Minör Dizi, genellikle dinleyicide hüzünlü, melankolik veya karanlık bir his bırakır. Matematiksel olarak, bir majör dizinin 3., 6. ve 7. notalarını yarımşar ses aşağı (pes) çektiğinizde doğal minör diziyi elde edersiniz. Örneğin, piyanoda A (La) notasından başlayıp sadece beyaz tuşları çalarsanız, bu mükemmel bir A Minör dizisidir.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Doğal minör, o mutlu şekerli kekin içinden şekeri biraz azaltıp yerine bitter çikolata veya kahve eklemek gibidir. Kek hala çok lezzetlidir ama artık damağında daha koyu, daha acımsı ve derin (hüzünlü) bir tat bırakır.</p>",
        questions: [
            { q: "Doğal minör nasıl duyulur?", options: ["Hüzünlü", "Çok Mutlu", "Komik"], a: "Hüzünlü", e: "Doğal minör dizi hüzünlü, melankolik ve karanlık bir karakter taşır. Majör dizinin mutlu havasının tam zıttıdır." },
            { q: "A Minör dizisinde hangi diyezler vardır?", options: ["Hiç yoktur", "Sadece F#", "C# ve F#"], a: "Hiç yoktur", e: "A Minör (La Minör), C Majör'ün relatif minörüdür. Aynı notaları kullanır (A-B-C-D-E-F-G) ve hiç diyez/bemol içermez." },
            { q: "Majör diziye göre hangi dereceler pesleşir?", options: ["3, 6 ve 7", "1, 2, 3", "Sadece 5"], a: "3, 6 ve 7", e: "Doğal minör diziyi elde etmek için majör dizinin 3., 6. ve 7. derecelerini yarımşar ses pesleştiririz. Bu üç nota minörün hüzünlü karakterini yaratır." }
        ]
    },
    {
        id: 20, title: "20. Harmonik Minör Dizi (Harmonic Minor)",
        content: "<p>Müzisyenler klasik dönemde doğal minörün son notasının hedef akora gitme (çekim) konusunda çok zayıf kaldığını fark ettiler. Bu yüzden doğal minör dizisinin 7. notasını yarım ses tizleştirerek (yukarı çekerek) Harmonik Minör dizisini yarattılar. Bu ufak matematiksel değişim, diziye anında Orta Doğu esintisi, mistik, dramatik ve bazen gerilimli bir metal müziği havası katar.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Hüzünlü bir akşam yemeğine aniden bolca egzotik doğu baharatı serpmek gibidir. Yemek hala hüzünlüdür ama artık içinde gizemli, hafif gerilimli ve çok daha kuvvetli bir aroma (çekim kuvveti) barındırır.</p>",
        questions: [
            { q: "Harmonik minörde doğal minöre göre hangi nota tizleşir?", options: ["7. nota", "1. nota", "4. nota"], a: "7. nota", e: "Harmonik minör = doğal minör + tizleştirilmiş 7. derece. Bu tek nota değişikliği diziye Orta Doğu esintili mistik bir karakter katar." },
            { q: "Genellikle hangi hissiyatı verir?", options: ["Mistik / Orta Doğu", "Dümdüz Pop", "Çok neşeli caz"], a: "Mistik / Orta Doğu", e: "6. ve 7. nota arasındaki artık 2'li (augmented 2nd) aralık, harmonik minöre karakteristik Orta Doğu/mistik hissiyatını verir." },
            { q: "7. notanın tizleşme amacı nedir?", options: ["Dominant akoru güçlendirmek", "Sesi kısmak", "Şarkıyı bitirmemek"], a: "Dominant akoru güçlendirmek", e: "7. nota tizleşince leading tone (yönlendirici nota) olur ve tonik akora yarım ses mesafeden güçlü bir çekim yaratır. Bu, dominant (V) akorunun çözülme gücünü artırır." }
        ]
    },
    {
        id: 21, title: "21. Melodik Minör Dizi (Melodic Minor)",
        content: "<p>Harmonik minörün getirdiği o tuhaf Orta Doğu aralığını düzeltmek ve daha yumuşak bir melodi elde etmek için icat edilmiştir. Kuralı çok ilginçtir: Dizi yukarı doğru (tizleşerek) çalınırken 6. ve 7. notalar majör gibi sivri çalınır, ancak geri dönüp aşağı (pesleşerek) inilirken bu notalar iptal olur ve doğal minör kuralları geçerli olur. Klasik ve caz müzikte melodi akıcılığı için çok önemlidir.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Bu dizi, sihirli bir merdiven gibidir. Merdivenleri yukarı çıkarken yüzün güler (majörleşen notalar) ve adımların açılır. Ancak zirveden aşağı inmeye başladığın an havanın bulutlandığını hisseder ve hüzünlü (doğal minör) adımlarla yuvaya geri dönersin.</p>",
        questions: [
            { q: "Melodik minörde yukarı çıkarken hangi notalar tizleşir?", options: ["6 ve 7", "2 ve 3", "4 ve 5"], a: "6 ve 7", e: "Melodik minörde yukarı çıkarken 6. ve 7. dereceler tizleşir — bu harmonik minördeki tuhaf artık 2'li aralığını giderir ve melodiyi akıcı yapar." },
            { q: "Aşağı inerken dizi neye dönüşür?", options: ["Doğal Minör", "Majör", "Harmonik Minör"], a: "Doğal Minör", e: "Melodik minörün özel kuralı: yukarı çıkarken 6 ve 7 tizleşir, ama aşağı inerken iptal olur ve dizi doğal minöre döner." },
            { q: "Hangi müzik türünde çok görülür?", options: ["Caz", "Sadece Punk", "Sadece Rap"], a: "Caz", e: "Melodik minör, özellikle caz müzikte çok kullanılır. Caz müzisyenler genellikle hem yukarı hem aşağı tizleştirilmiş versiyonu çalarlar." }
        ]
    },
    {
        id: 22, title: "22. Kromatik Dizi (Chromatic Scale)",
        content: "<p>Batı müziğindeki aralıkların en küçüğü olan yarım ses (half-step) adımlarıyla durmaksızın ilerleyen, piyasadaki hem siyah hem de beyaz tüm tuşları sırayla içeren 12 notalı diziye Kromatik Dizi denir. Bu dizi herhangi bir duygusal merkeze (mutlu veya hüzünlü) sahip değildir. Genellikle gerilim yaratmak, kayma hissi vermek veya iki akor arasına köprü kurmak için kullanılır.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Bu, renk paletindeki tüm renkleri birbirine karıştırdığınızda ortaya çıkan nötr ve kaygan durumdur. Ya da bir merdivenin her bir milimetresine hiç atlamadan sürünerek çıkmak gibidir; çok düz, duygusuz ama mekanik olarak kusursuz bir ilerleyiştir.</p>",
        questions: [
            { q: "Kromatik dizi kaç notadan oluşur?", options: ["12", "7", "5"], a: "12", e: "Kromatik dizi, Batı müziğindeki tüm 12 yarım sesi (piyanoda hem siyah hem beyaz tuşları) sırayla içerir." },
            { q: "Adımlar ne kadardır?", options: ["Sadece yarım ses (Half step)", "Tam ses", "İki tam ses"], a: "Sadece yarım ses (Half step)", e: "Kromatik dizide her adım yarım sestir (half step). Bu onu tüm dizilerin en küçük aralıklısı yapar." },
            { q: "Kromatik dizi belirli bir majör/minör tonda mıdır?", options: ["Hayır, tüm notaları içerir", "Sadece C Majör", "Sadece A Minör"], a: "Hayır, tüm notaları içerir", e: "Kromatik dizi 12 notanın hepsini içerdiği için belirli bir tonal merkeze sahip değildir. Gerilim, kayma veya köprü efektleri için kullanılır." }
        ]
    },
    {
        id: 23, title: "23. Pentatonik Dizi (Pentatonic Scale)",
        content: "<p>Normal 7 notalı bir dizide (ister Majör ister Minör) bazı notalar birbirine çok yakındır ve yan yana çalındığında sürtünme (dissonance) yaratır. Pentatonik dizi, bu 'tehlikeli' iki notayı çıkarıp sadece birbiriyle mükemmel uyum sağlayan 5 nota bırakarak oluşturulan güvenli ve evrensel bir dizidir. Dünyadaki hemen hemen her kültürün müziğinde — Çin, Japon, Kelt, Afrika, Blues, Rock — pentatonik dizi vardır.</p><p><b>Majör Pentatonik:</b> Normal Majör diziden 4. ve 7. dereceleri atarız. C Majör Pentatonik örneği: C - D - E - G - A (F ve B atıldı). Formül: Tam-Tam-1.5-Tam-1.5 ton. Kulağa mutlu, açık ve halk müziği tınısı verir. Country ve folk gitarın vazgeçilmezidir.</p><p><b>Minör Pentatonik:</b> Normal Doğal Minör diziden 2. ve 6. dereceleri atarız. A Minör Pentatonik örneği: A - C - D - E - G (B ve F atıldı). Formül: 1.5-Tam-Tam-1.5-Tam ton. Kulağa hüzünlü, sert ve blues'lu bir karakter verir. Rock ve blues gitar sololarının %90'ı bu 5 nota üzerine inşa edilmiştir.</p><p>İlginç gerçek: A Minör Pentatonik ile C Majör Pentatonik aynı 5 notayı içerir (A, C, D, E, G) — sadece başlangıç noktası (kök nota) farklıdır. Bu, relative (akraba) ilişkisidir. Pentatoniğin gücü basitliğindedir: sadece 5 nota bilip bu notaları ritmik ve dinamik çeşitlilikle çalarak profesyonel sololar üretebilirsin.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Bowling oynadığını hayal et. Normal 7 notalı dizide topu attığında yanlardaki oluklara düşüp puan kaybetme (uyumsuz nota basma) riskin vardır. Pentatonik dizi, o olukların üzerine çekilen güvenlik bariyerleridir — topu nasıl atarsan at, mutlaka güzel bir sese ulaşır. Majör Pentatonik parlak ve neşeli bir bowling salonu, Minör Pentatonik ise loş ışıklı ve blues çalan bir bar bowling'idir. Aynı oyun, farklı atmosfer.</p>",
        questions: [
            { q: "Pentatonik dizi kaç notalıdır?", options: ["5", "7", "12"], a: "5", e: "'Penta' Yunanca 5 demektir. Pentatonik dizi, 7 notalı diziden 2 nota çıkarılarak oluşturulan 5 notalı evrensel bir dizidir." },
            { q: "Neden çok tercih edilir?", options: ["Hata yapma riski düşüktür, notalar birbiriyle uyumludur", "Çok karmaşıktır", "Sadece klasik müzikte kullanılır"], a: "Hata yapma riski düşüktür, notalar birbiriyle uyumludur", e: "Pentatonik dizide sürtüşen (dissonant) aralıklar çıkarıldığı için kalan 5 nota birbiriyle mükemmel uyum sağlar. Bu yüzden doğaçlama için idealdir." },
            { q: "Minör pentatonik için Doğal Minör diziden kaçıncı notalar atılır?", options: ["2. ve 6.", "1. ve 5.", "3. ve 4."], a: "2. ve 6.", e: "Minör pentatonik = Doğal minör - 2. ve 6. dereceler. Örneğin A minör pentatonik: A-C-D-E-G (B ve F atıldı)." }
        ]
    },
    {
        id: 24, title: "24. Blues Dizisi (Blues Scale)",
        content: "<p>Güvenli ve risksiz olan minör pentatonik diziye sadece bir tek ekstra nota ekleyerek o meşhur isyankar, çamurlu ve ağlayan hissiyatı elde ederiz. Eklenen bu yarım ses pesleşmiş gerilimli notaya Blue Note (b5) denir ve dizi toplam 6 notaya çıkar. Rock and Roll, Blues ve Heavy Metal'in temel yapı taşı olan bu dizi gitaristlerin en sevdiği silahıdır.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Çok güzel ama sıradan bir yemeğin üzerine aniden sadece bir damla, ama aşırı derecede acı bir sos (Blue Note) damlattığını düşün. O bir damla, yemeğin tüm güvenli karakterini yakıp yıkar, ağzını biraz yakar ama sana o isyankar zevki verir.</p>",
        questions: [
            { q: "Blues dizisindeki gerilimli notanın adı nedir?", options: ["Blue Note", "Red Note", "Black Note"], a: "Blue Note", e: "Blue Note, blues dizisine ekstra gerilim katan pesleştirilmiş 5. derece (b5) notasıdır. Blues ve rock'ın o isyankar karakterini yaratan notadır." },
            { q: "Blues dizisi kaç notalıdır?", options: ["6", "5", "7"], a: "6", e: "Blues dizisi = minör pentatonik (5 nota) + Blue Note (b5). Toplam 6 nota. Minör pentatoniğe sadece 1 nota eklenir." },
            { q: "Blue Note teorik olarak hangi notadır?", options: ["b5 (Bemol 5)", "M7 (Majör 7)", "P4 (Tam 4)"], a: "b5 (Bemol 5)", e: "Blue Note, pesleştirilmiş 5. derece (b5 veya #4) notasıdır. Tritone aralığı yaratarak diziye o meşhur gerilimli blues hissini katar." }
        ]
    },
    {
        id: 25, title: "25. Tam Ses Dizisi (Whole Tone Scale)",
        content: "<p>Bu özel dizide içindeki hiçbir nota arasında yarım ses bulunmaz; her adım tam tamına 1 tam ses (whole step) mesafesindedir. Toplam 6 notadan oluşan bu simetrik yapı, beynimizin yön duygusunu kaybetmesine neden olur. Gidecek bir kök notası (merkezi) olmadığı için dinleyicide havada asılı kalmışlık, rüya görme veya büyülenme hissi yaratır.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Eski çizgi filmlerde bir karakter uykuya dalarken veya aniden eski bir anısını (flashback) hatırlarken arkaplanda çalan, su dalgası gibi hissettiren o bulanık merdiven melodisinin ta kendisidir.</p>",
        questions: [
            { q: "Tam ses dizisinde aralıklar nasıldır?", options: ["Hepsi Tam Ses", "Tam-Yarım", "Sadece Yarım"], a: "Hepsi Tam Ses", e: "Tam ses dizisinde her adım tam tamına 1 tam ses (whole step) mesafesindedir. Yarım ses hiç bulunmaz, bu yüzden yön duygusu kaybolur." },
            { q: "Nasıl bir hissiyat verir?", options: ["Rüya gibi / Havada asılı", "Çok sert ve net", "Orta Doğu gibi"], a: "Rüya gibi / Havada asılı", e: "Simetrik yapısı nedeniyle beyinde tonal merkez oluşturulamaz. Bu yüzden havada asılı, rüya gibi ve büyülenmiş bir hissiyat yaratır." },
            { q: "Kaç notadan oluşur?", options: ["6", "7", "12"], a: "6", e: "Tam ses dizisi 6 notadan oluşur. 6 × 2 yarım ses = 12 yarım ses = 1 oktav. Tüm aralıklar eşit olduğu için sadece 6 nota sığar." }
        ]
    },
    {
        id: 26, title: "26. Kilise Modları (Church Modes)",
        content: "<p>Modlar, bilinen bir dizinin kurallarını bozmadan sadece başlama noktasını değiştirmektir. Örneğin elindeki standart C Majör dizisinin notalarını (C-D-E-F-G-A-B) hiç değiştirmeden, ancak D notasından başlayarak (D-E-F-G-A-B-C) çalarsan, artık Majör değil, Dorian adı verilen yepyeni ve farklı hissettiren bir Moda (Dorian Mode) geçmiş olursun.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Odanın ortasında duran aynı koltuğa farklı açılardan bakmak veya aynı tişörtü ters yüz edip giymek gibidir. Kumaş (notalar) tamamen aynıdır ama duruş noktası değiştiği için dışarıya yansıyan desen ve tarz (hissiyat) tamamen değişmiştir.</p>",
        questions: [
            { q: "Modlar temelde nedir?", options: ["Aynı dizinin farklı notadan başlaması", "Tamamen yeni notalar", "BPM değiştirmek"], a: "Aynı dizinin farklı notadan başlaması", e: "Modlar, mevcut bir dizinin notalarını değiştirmeden sadece başlangıç noktasını (kök notayı) değiştirmektir. Her farklı başlangıç noktası farklı bir mod yaratır." },
            { q: "C Majör dizisini D'den başlatırsan hangi mod olur?", options: ["D Dorian", "D Phrygian", "D Lydian"], a: "D Dorian", e: "C Majör notalarını D'den başlatınca D Dorian olur. Mod sırası: C=Ionian, D=Dorian, E=Phrygian, F=Lydian, G=Mixolydian, A=Aeolian, B=Locrian." },
            { q: "Aşağıdakilerden hangisi bir mod adıdır?", options: ["Mixolydian", "Fortissimo", "Staccato"], a: "Mixolydian", e: "7 kilise modu: Ionian, Dorian, Phrygian, Lydian, Mixolydian, Aeolian, Locrian. Fortissimo bir dinamik, Staccato bir artikülasyon terimidir." }
        ]
    },
    {
        id: 27, title: "27. Batı Dışı Modlar (Non-Western Modes)",
        content: "<p>Batı müziğinin matematiksel temelini oluşturan tam ve yarım ses sisteminin çok ötesinde dünyalar vardır. Türk/Arap Makamları, Hint Ragaları veya geleneksel Japon dizileri, piyano tuşlarının arasında gizli kalmış 'çeyrek sesler' veya 'mikro tonlar' içerirler. Bu yüzden bu modları standart bir piyano veya gitar ile kusursuz bir şekilde icra etmek teorik olarak mümkün değildir.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Batı müziğini siyah ve beyaz tuşları olan dijital bir merdiven gibi düşün. Batı dışı modlar ise bu basamakların tam ortasına, havaya basarak ilerlemeyi gerektiren görünmez mikro basamaklara sahiptir. Düz bir çubukta kayan keman veya insan sesi bu ara sesleri kolayca verebilir.</p>",
        questions: [
            { q: "Batı dışı müziklerde genelde ne bulunur?", options: ["Çeyrek/Mikro sesler", "Sadece piyano", "Sadece tam sesler"], a: "Çeyrek/Mikro sesler", e: "Türk/Arap makamları ve Hint ragaları, piyano tuşlarının arasındaki çeyrek sesler (mikro tonlar) içerir. Bu sesler Batı'nın 12 notalı sisteminde bulunmaz." },
            { q: "Hint müziğindeki dizi/mod sistemine ne denir?", options: ["Raga", "Füg", "Rondo"], a: "Raga", e: "Raga, Hint müziğinin melodik çerçeve sistemidir. Her raga belirli notalar, kurallar ve duygusal karakterler içerir. Füg bir Batı formu, Rondo bir şarkı yapısıdır." },
            { q: "Bu modlar piyano ile kusursuz çalınabilir mi?", options: ["Hayır, piyanoda çeyrek ses yoktur", "Evet", "Sadece siyah tuşlarla"], a: "Hayır, piyanoda çeyrek ses yoktur", e: "Piyano sadece 12 eşit aralıklı notaya sahiptir. Çeyrek sesleri verebilmek için keman, ud veya insan sesi gibi sabit perdesi olmayan enstrümanlar gerekir." }
        ]
    },
    {
        id: 28, title: "28. Temel Aralıklar (Basic Intervals)",
        content: "<p>Müzikte Aralık (Interval), çalınan iki farklı nota arasındaki yükseklik (frekans) mesafesini ifade eder. Notaları parmakla sayarak bu aralığın adını buluruz. Örneğin C (Do) notasından G (Sol) notasını çalarsak, C-D-E-F-G sırasıyla 5 adım saydığımız için buna 5'li (5th) aralık denir. 8 nota sonrasına gittiğimizde ise aynı notanın ince veya kalın versiyonu olan Oktav (8th) aralığını buluruz.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Aralıkları bir cetvel üzerindeki santimetre işaretleri gibi düşün. Başlangıç noktan (0) senin kök notandır. Oradan hedefe doğru kaç parmak/basamak sıçradıysan o aralığın ismini o sayı belirler. Müziğin genişliğini aralıklar çizer.</p>",
        questions: [
            { q: "İki nota arası mesafeye ne denir?", options: ["Aralık (Interval)", "Akor", "Dinamik"], a: "Aralık (Interval)", e: "Aralık (Interval), iki nota arasındaki yükseklik farkıdır. Akor birden fazla notanın aynı anda çalınması, dinamik ise ses şiddetidir." },
            { q: "Aynı notanın bir ince veya kalın versiyonuna ne ad verilir?", options: ["Oktav (8th)", "2'li", "12'li"], a: "Oktav (8th)", e: "Oktav, aynı isimli notanın ince (tiz) veya kalın (pes) versiyonuna olan 12 yarım seslik mesafedir. Frekans tam 2 katına çıkar." },
            { q: "C ile E arası kaçlı aralıktır?", options: ["3'lü (C-D-E)", "5'li", "2'li"], a: "3'lü (C-D-E)", e: "Aralık hesabı: başlangıç notasından sayarız. C(1)-D(2)-E(3) = 3'lü aralık. C ile G arası ise C-D-E-F-G = 5'li olur." }
        ]
    },
    {
        id: 29, title: "29. Majör, Minör ve Tam Aralıklar",
        content: "<p>Aralıkların matematiksel olarak sadece sayısal büyüklükleri değil, aynı zamanda karakter (renk) isimleri vardır. 1, 4, 5 ve 8 numaralı aralıklar yapısal olarak son derece sarsılmaz oldukları için onlara Tam (Perfect) denir. Ancak 2, 3, 6 ve 7 numaralı aralıklar değişkendir; yarım ses yukarıdaysa Majör (Büyük ve Mutlu), yarım ses aşağıdaysa Minör (Küçük ve Hüzünlü) karakterini alırlar.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Tam (Perfect) aralıklar, bir evin betondan dökülmüş gri ve sarsılmaz ana kolonları gibidir. Majör ve Minör aralıklar ise o odaların içine çekilen duvar kağıdı ve boyalardır. Evin mutlu mu yoksa kasvetli mi görüneceğini kolonlar değil, bu boya (3'lü, 6'lı aralıklar) belirler.</p>",
        questions: [
            { q: "Hangi aralıklar Tam (Perfect) olarak adlandırılır?", options: ["1, 4, 5, 8", "2, 3, 6, 7", "Sadece 3"], a: "1, 4, 5, 8", e: "1'li (unison), 4'lü, 5'li ve 8'li (oktav) aralıklar Perfect (Tam) olarak adlandırılır. Bu aralıklar çok stabil ve sarsılmaz yapıdadır." },
            { q: "Akorun mutlu veya hüzünlü olmasını hangi aralık belirler?", options: ["3'lü (3rd)", "Octave", "Unison"], a: "3'lü (3rd)", e: "3'lü aralık akorun karakterini belirler: Majör 3'lü = mutlu, Minör 3'lü = hüzünlü. Bu tek nota farkı tüm akorun duygusunu değiştirir." },
            { q: "Majör aralık yarım ses pesleşirse ne olur?", options: ["Minör olur", "Tam olur", "Yok olur"], a: "Minör olur", e: "Majör aralık yarım ses küçülürse Minör olur. Örneğin Majör 3'lü (4 yarım ses) → Minör 3'lü (3 yarım ses)." }
        ]
    },
    {
        id: 30, title: "30. Artık ve Eksik Aralıklar (Augmented & Diminished)",
        content: "<p>Eğer sağlam bir Tam (Perfect) aralığı veya zaten büyük olan bir Majör aralığı zorla yarım ses daha büyütürseniz ortaya çıkan gerilimli mesafeye Artık (Augmented) aralık denir. Tam tersi, Perfect veya Minör bir aralığı zorla küçültürseniz Eksik (Diminished) aralık oluşur. Bunların içinde en meşhuru, Eksik 5'li olan Tritone aralığıdır ve aşırı derecede uyumsuzdur.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Tritone (Diminished 5th) aralığı, dinleyicide öyle bir korku, rahatsızlık ve gerilim yaratır ki, ortaçağ kiliselerinde bu aralığın çalınması 'Diabolus in Musica' (Müzikteki Şeytan) denilerek resmi olarak yasaklanmış olduğu rivayet edilir.</p>",
        questions: [
            { q: "Perfect 5th yarım ses pesleşirse ne olur?", options: ["Diminished 5th", "Augmented 5th", "Major 5th"], a: "Diminished 5th", e: "Perfect (Tam) aralık küçülürse Diminished (Eksik) olur. Perfect 5th (7 yarım ses) → Diminished 5th (6 yarım ses = Tritone)." },
            { q: "Tritone aralığı nasıl bir etki yaratır?", options: ["Gergin ve şeytani", "Huzurlu", "Neşeli"], a: "Gergin ve şeytani", e: "Tritone (6 yarım ses) en uyumsuz aralıktır. Ortaçağda 'Diabolus in Musica' (Müzikteki Şeytan) olarak adlandırılmış ve kullanımı yasaklanmıştır." },
            { q: "Bir aralık yarım ses büyürse ne adı alır?", options: ["Augmented (Artık)", "Diminished", "Minor"], a: "Augmented (Artık)", e: "Augmented = büyütülmüş. Perfect veya Majör aralık yarım ses genişletilirse Augmented olur. Tam tersi küçültme ise Diminished'dır." }
        ]
    },
    {
        id: 31, title: "31. Majör ve Minör Üçlüler (Triads)",
        content: "<p>Triad (Üçlü Akor), Batı müziğinin temel taşını oluşturan 3 notalı akorlara verilen genel isimdir. Matematiksel olarak Kök nota (1), bir 3'lü aralık ve bir 5'li aralığın aynı anda basılmasıyla oluşur. Eğer ortadaki nota Majör 3'lü ise akor mutlu tınlayan bir Majör Akor (örn: C-E-G), eğer ortadaki nota Minör 3'lü ise akor hüzünlü tınlayan bir Minör Akor (örn: C-Eb-G) olur.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Triadları üç tekerlekli bisikletlere benzetebiliriz. Otoyolda güvenle (uyumlu şekilde) ilerleyebilmek için bu üç tekerleğin de aynı anda yola basması gerekir. Ortadaki direksiyon tekerleği (3'lü nota) bisikletin hangi yöne (mutlu veya hüzünlü) gideceğini tek başına belirler.</p>",
        questions: [
            { q: "Triad akor kaç notadan oluşur?", options: ["3", "4", "2"], a: "3", e: "Triad = üçlü. Kök nota (1), 3'lü ve 5'li olmak üzere 3 notadan oluşur. 4 notalı akorlar ise 7'li akorlardır." },
            { q: "Majör ve Minör triad arasındaki fark hangi notadadır?", options: ["Ortadaki 3'lü notada", "En baştaki kök notada", "En üstteki 5'li notada"], a: "Ortadaki 3'lü notada", e: "Majör triad = Majör 3'lü + Minör 3'lü (örn: C-E-G). Minör triad = Minör 3'lü + Majör 3'lü (örn: C-Eb-G). Fark ortadaki 3'lü notadadır." },
            { q: "C Majör triadının notaları nedir?", options: ["C-E-G", "C-Eb-G", "C-F-A"], a: "C-E-G", e: "C Majör = C(kök) + E(majör 3'lü) + G(tam 5'li). C-Eb-G ise C Minör triadıdır (Eb = pesleştirilmiş 3'lü)." }
        ]
    },
    {
        id: 32, title: "32. Akor Çevrimleri (Inversions)",
        content: "<p>Bir akoru her zaman temel (kök) notasından başlayarak basmak zorunda değiliz; akoru oluşturan notaların sırasını alt-üst ederek değiştirebiliriz. Buna Akor Çevrimi (Inversion) denir. Birinci çevrimde (1st Inversion) en alttaki kök nota en üste alınır (C-E-G yerine E-G-C). İkinci çevrimde (2nd Inversion) ise ikinci nota da üste alınır. Akorun ismi asla değişmez ama tınısı yumuşar.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Kelimelerin yerini değiştirmektir. 'Ben seni seviyorum' (Kök Akor) demek ile 'Seviyorum seni ben' (Çevrim) demek anlam olarak birebir aynıdır, hisleri bozmaz. Ancak cümlenin akıcılığı, kulağa geliş tarzı ve şiirselliği değişir. Geçişleri çok pürüzsüzleştirir.</p>",
        questions: [
            { q: "C-E-G yerine E-G-C çalmak akorun adını değiştirir mi?", options: ["Hayır", "Evet", "Bazen"], a: "Hayır", e: "Çevrim nota sırasını değiştirir ama akor aynı kalır. E-G-C hâlâ C Majör akordur, sadece 1st inversion (birinci çevrim) halindedir." },
            { q: "Çevrim yapmanın temel amacı nedir?", options: ["Akor geçişlerini yumuşatmak", "Şarkıyı hızlandırmak", "Sesi açmak"], a: "Akor geçişlerini yumuşatmak", e: "Çevrimler sayesinde akorlar arası geçişte parmaklar en kısa yolu kullanır, voice leading iyileşir ve müzik daha akıcı duyulur." },
            { q: "2nd Inversion (İkinci çevrim) nedir?", options: ["Kök ve 3'lünün üste alınması (G-C-E)", "Sadece 5'linin silinmesi", "Hepsinin silinmesi"], a: "Kök ve 3'lünün üste alınması (G-C-E)", e: "Kök pozisyon: C-E-G. 1st inversion: E-G-C (kök üste). 2nd inversion: G-C-E (kök ve 3'lü üste, 5'li alta)." }
        ]
    },
    {
        id: 33, title: "33. Arpej (Arpeggio)",
        content: "<p>Eğer bir akoru oluşturan tüm notalara (örneğin C, E ve G tuşlarına) aynı anda tek hamlede basarsak buna Blok Akor denir. Ancak bu akorun içindeki notalara aynı anda basmak yerine, belirli bir ritimle ve teker teker sırayla basmayı tercih edersek buna Arpej (Arpeggio) denir. Gitar çalarken tellere tek tek vurmak veya piyano çalarken parmakları sırayla yürütmek klasik bir arpejdir ve müziği melodikleştirir.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Çok katlı devasa bir hamburgeri düşün. Bu hamburgeri tek bir koca ısırıkta aynı anda ağzına atmak Blok Akor basmaktır. Ancak hamburgeri parçalara ayırıp; önce ekmeği, sonra peyniri, sonra köfteyi teker teker sırayla yemeyi seçersen bu Arpej'dir.</p>",
        questions: [
            { q: "Akor notalarına sırayla basmaya ne denir?", options: ["Arpej (Arpeggio)", "Senkop", "Staccato"], a: "Arpej (Arpeggio)", e: "Arpej, akor notalarının aynı anda değil sırayla çalınmasıdır. Senkop bir ritim tekniği, Staccato ise kısa ve kesik çalma tekniğidir." },
            { q: "Arpej müziğe ne katar?", options: ["Melodik bir akıcılık", "Patlayıcı güç", "Sessizlik"], a: "Melodik bir akıcılık", e: "Arpej, blok akorun notalarını teker teker çalarak müziğe melodik bir akıcılık ve hareket katar. Gitar ve piyano için çok yaygındır." },
            { q: "Aynı anda tüm notalara basmaya ne denir?", options: ["Blok Akor (Block Chord)", "Arpej", "Gam"], a: "Blok Akor (Block Chord)", e: "Blok akor = tüm notalar aynı anda. Arpej = notalar sırayla. Gam ise bir dizinin tüm notalarının sırayla çalınmasıdır." }
        ]
    },
    {
        id: 34, title: "34. Yedili Akorlar (7th Chords)",
        content: "<p>Normal 3 notalı Triad akorların müziğe verdiği tat genellikle net ve sadedir. Müzisyenler bu akoru zenginleştirmek için, o dizinin 7. notasını da akora ekleyerek 4 notalı daha karmaşık bir yapı oluşturdular. Buna Yedili Akorlar (7th Chords) denir. Majör 7, Minör 7 ve Dominant 7 olarak türlere ayrılırlar. Müziğe çok daha lüks, derin, sıcak ve Cazımsı bir doku kazandırırlar.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Klasik 3 notalı akorları sağlam bir 3 tekerlekli bisiklet olarak görebilirsin. Bu bisiklete dördüncü bir tekerlek (7. nota) eklediğinde artık onu tam donanımlı, lüks, amortisörlü bir otomobile çevirmiş olursun. Sürüşü çok daha havalı ve konforlu olur.</p>",
        questions: [
            { q: "Yedili akorlar kaç notalıdır?", options: ["4", "3", "5"], a: "4", e: "Yedili akorlar = triad (3 nota) + 7. derece = 4 nota. Triad'dan daha zengin ve karmaşık bir armoni sunarlar." },
            { q: "Genellikle nasıl duyulurlar?", options: ["Zengin, Caz ve Lüks", "Çok basit", "İlkel"], a: "Zengin, Caz ve Lüks", e: "7'li akorlar caz müziğin temel yapı taşıdır. Triad'lara göre çok daha zengin, derin ve sofistike bir harmoni sunarlar." },
            { q: "C Majör akoruna hangi nota eklenirse Maj7 olur?", options: ["B (Si)", "A (La)", "D (Re)"], a: "B (Si)", e: "CMaj7 = C-E-G-B. C dizisinin 7. notası B(Si)'dir. B nota Majör 7'li aralık yaratır. Bb olsaydı Dominant 7 olurdu." }
        ]
    },
    {
        id: 35, title: "35. İleri Akorlar (9, 11, 13 ve Sus)",
        content: "<p>Müzik teorisinin zirvelerinden olan bu akorlar genelde caz ustaları tarafından kullanılır. Sus (Suspended) akorları, akorun yönünü belirleyen ortadaki 3'lü notanın silinip, yerine 2 veya 4. notanın eklendiği, havada kalmışlık ve kararsızlık hissi veren akorlardır. 9'lu, 11'li ve 13'lü akorlar ise 7'li akorların üzerine adeta bir gökdelen dikercesine nota yığmaya devam etmektir.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Sus akorları filmlerdeki gerilim sahneleri gibidir; katil kapıyı açacak mı yoksa gidecek mi bilemezsin, havada kararsızlık vardır. 13'lü akorlar ise lüks bir arabaya spoiler, neon ışık ve nitrojen tüpü gibi devasa modifiyeler eklemektir, çok yoğun bir armonidir.</p>",
        questions: [
            { q: "Sus akorlarda hangi nota silinir?", options: ["Ortadaki 3'lü", "Kök nota", "5'li"], a: "Ortadaki 3'lü", e: "Sus (Suspended) akorlarda 3'lü nota silinip yerine 2. veya 4. nota konur (Sus2 veya Sus4). 3'lü olmadığı için akor ne majör ne minördür." },
            { q: "Sus akoru ne yaratır?", options: ["Havada kalmışlık / Gerilim", "Kesin bitiş", "Oktav"], a: "Havada kalmışlık / Gerilim", e: "Sus akorları kararsız bir gerilim yaratır çünkü majör/minör yönü belirsizdir. Genellikle sonrasında normal bir majör veya minör akora çözülürler." },
            { q: "13'lü akorlar en çok hangi türde görülür?", options: ["Caz", "Ninni", "Marş"], a: "Caz", e: "9'lu, 11'li ve 13'lü akorlar caz müziğin temel yapı taşlarıdır. 13'lü akor 7 farklı nota içerir ve son derece zengin bir armonidir." }
        ]
    },
    {
        id: 36, title: "36. Temel Formlar (Binary, Ternary)",
        content: "<p>Müzikte Form, bir şarkının veya eserin bölümlerinin nasıl sıralandığını ve yapılandırıldığını ifade eder. Eğer şarkı sadece birbirinden farklı A bölümü ve B bölümü olarak (A-B) iki kısımdan oluşuyorsa buna Binary (İkili) Form denir. Eğer şarkı A bölümü ile başlayıp, B bölümü ile devam edip, sonunda tekrar tanıdık olan A bölümüne dönerek kapanıyorsa (A-B-A) buna Ternary (Üçlü) Form denir.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Ternary (A-B-A) formu insanın günlük rutini gibidir. Sabah uyandığında kendi evindesin (A), sonra farklı olayların yaşandığı işe veya okula gidersin (B), ama günün sonunda dinlenmek için o güvenli hissettiğin aynı evine (A) geri dönersin.</p>",
        questions: [
            { q: "A-B-A yapısına ne ad verilir?", options: ["Ternary (Üçlü)", "Binary (İkili)", "Rondo"], a: "Ternary (Üçlü)", e: "Ternary = Üçlü form (A-B-A). Bir tema sunulur, farklı bölüm gelir, sonra ilk tema geri döner. Binary = A-B (iki bölüm), Rondo = A-B-A-C-A (tekrarlayan)." },
            { q: "Sadece A ve B'den oluşan forma ne denir?", options: ["Binary", "Füg", "Verse"], a: "Binary", e: "Binary (İkili) form = A-B. İki farklı bölümden oluşan en basit yapıdır. Füg karmaşık bir polifonik form, Verse ise şarkının bir bölümüdür." },
            { q: "Form (Şarkı Yapısı) neyi ifade eder?", options: ["Şarkı bölümlerinin sırasını", "BPM'i", "Notayı"], a: "Şarkı bölümlerinin sırasını", e: "Form, bir müzik eserinin bölümlerinin (A, B, C vb.) nasıl sıralandığını ve yapılandırıldığını ifade eder. BPM tempo, nota ise ses yüksekliğidir." }
        ]
    },
    {
        id: 37, title: "37. İleri Formlar 1 (Rondo, Sonata)",
        content: "<p>Bölüm yapıları uzadıkça Rondo formu devreye girer (A-B-A-C-A). Burada ana fikir (A) sürekli tekrarlanırken aralara yeni bölümler (B, C) girer; Beethoven'ın Für Elise eseri klasik bir rondodur. Sonata Allegro ise çok daha destansı bir formdur; Serim (Ana fikrin sunuluşu), Geliştirme (Fikrin parçalanıp savaştığı kısım) ve Yeniden Serim (Eski fikrin zaferle geri dönüşü) olarak ilerler.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Rondo, sürekli nakarata dönen klasik bir pop şarkısıdır. Sonata formu ise koca bir süper kahraman filmidir. Önce karakteri ve düşmanı tanırız (Serim), sonra 1 saat boyunca birbirleriyle epik bir kavga ederler (Geliştirme) ve sonunda kahraman kazanır (Yeniden serim).</p>",
        questions: [
            { q: "A-B-A-C-A formuna ne denir?", options: ["Rondo", "Binary", "Füg"], a: "Rondo", e: "Rondo formunda ana tema (A) sürekli geri döner, araya farklı bölümler (B, C) girer. A-B-A-C-A yapısı klasik Rondo formudur." },
            { q: "Sonata formunun gelişim/savaş bölümüne ne denir?", options: ["Development (Geliştirme)", "Exposition", "Coda"], a: "Development (Geliştirme)", e: "Sonata formu: Exposition (Serim) → Development (Geliştirme) → Recapitulation (Yeniden Serim). Development, temaların parçalanıp işlendiği dramatik bölümdür." },
            { q: "Für Elise genelde hangi formdadır?", options: ["Rondo", "Binary", "Blues"], a: "Rondo", e: "Beethoven'ın Für Elise eseri klasik bir Rondo formundadır (A-B-A-C-A). Tanıdık ana tema sürekli geri döner." }
        ]
    },
    {
        id: 38, title: "38. İleri Formlar 2 (Füg - Fugue)",
        content: "<p>Müzik tarihindeki en matematiksel ve karmaşık yazım formudur. J.S. Bach bu formun tanrısı kabul edilir. Füg, Subject (Ana Tema) adı verilen tek bir melodinin, farklı seslerde (önce soprano, sonra alto, sonra bas) sırayla, sanki birbirini kovalarcasına üst üste binerek çalındığı yoğun bir polifonik yapıdır. Sesler birbirine karışsa da matematiksel olarak asla uyumsuzluk yaşamazlar.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Kocaman bir yankı odasında söylenen bir Kanon şarkısı gibidir. Sen bir cümleye başlarsın, tam cümlenin ortasındayken başka biri aynı cümlenin başını söylemeye girer, sonra üçüncü kişi girer. Ortaya müthiş kalabalık ama ahenkli bir kelime cümbüşü çıkar.</p>",
        questions: [
            { q: "Füg formunda ana temaya ne denir?", options: ["Subject", "Object", "Predicate"], a: "Subject", e: "Füg'de ana melodi 'Subject' (Konu) olarak adlandırılır. Subject farklı seslerde sırayla tekrarlanarak polifonik doku oluşturur." },
            { q: "Füg formunun ustası kimdir?", options: ["Bach", "Mozart", "Chopin"], a: "Bach", e: "J.S. Bach, füg formunun en büyük ustası kabul edilir. 'The Art of Fugue' ve 'Well-Tempered Clavier' eserleri bu formun zirvesidir." },
            { q: "Füg dokusu nasıldır?", options: ["Polifonik (Çok sesli)", "Monofonik", "Akor"], a: "Polifonik (Çok sesli)", e: "Füg tamamen polifonik (çok sesli) bir yapıdadır. Birden fazla bağımsız melodi çizgisi aynı anda ilerler. Monofonik = tek ses, Akor = dikey harmoni." }
        ]
    },
    {
        id: 39, title: "39. Ses Liderliği (Voice Leading)",
        content: "<p>Şarkı içerisinde bir akordan diğer bir akora geçerken, piyanodaki parmakları havaya kaldırıp en uzak noktaya savurmak yerine; notalar arasındaki en kısa yolu bulma, ortak notaları sabit tutma ve sesleri pürüzsüzce kaydırma sanatıdır. Ses Liderliği (Voice Leading) sayesinde şarkının armonik yapısı dinleyicinin kulağında kopuk kopuk duyulmak yerine akıcı bir nehir gibi ilerler.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Şehrin bir ucundan diğer ucuna arabayla giderken, tüm otoyolları dolaşıp yolu uzatmak yerine Google Haritalar'ı açıp arka sokaklardan geçen o gizli ve en kısa kestirme rotayı kullanmaktır. Hedefe en az eforla ve en akıcı şekilde ulaşırsın.</p>",
        questions: [
            { q: "Voice Leading asıl amacı nedir?", options: ["Geçişleri pürüzsüz ve az hareketli yapmak", "Hızlı çalmak", "Uzağa zıplamak"], a: "Geçişleri pürüzsüz ve az hareketli yapmak", e: "Voice Leading, akor geçişlerinde notaları en kısa yoldan hareket ettirme sanatıdır. Amaç: akıcılık, minimum hareket ve pürüzsüz ses akışı." },
            { q: "Ortak notalar bulunca ne yapılır?", options: ["Sabit tutulur", "Hemen değiştirilir", "Silinir"], a: "Sabit tutulur", e: "Voice Leading'in temel kuralı: iki akor arasında ortak nota varsa, o nota yerinde sabit tutulur. Bu geçişi en yumuşak hale getirir." },
            { q: "Hangi dönemin temel kuralıdır?", options: ["Barok/Klasik", "Techno", "Sadece Rock"], a: "Barok/Klasik", e: "Voice Leading kuralları Barok ve Klasik dönemde (Bach, Mozart, Haydn) sistematize edilmiştir. Günümüzde hâlâ akor düzenlemelerinin temelidir." }
        ]
    },
    {
        id: 40, title: "40. Dört Sesli Yazım (Part Writing)",
        content: "<p>Klasik dönem besteciliğinin temelini oluşturan bu disiplinde, müzik Soprano, Alto, Tenor ve Bas (SATB) olmak üzere 4 farklı yatay çizgi halinde yazılır. Bu dört sesin her biri kendi içinde güzel bir melodi oluştururken, dikeyde de mükemmel akorları oluşturmalıdırlar. Bunu yaparken seslerin paralel 5'li veya paralel 8'li hareketler yaparak birbirinin üstüne binmesi kesin kurallarla yasaklanmıştır.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Bunu 4 şeritli bir otoyolda saatte 120 km hızla giden 4 araba olarak düşünebiliriz. Arabalar (sesler) şerit değiştirebilir, hızlanabilir veya yavaşlayabilir ama asla birbirlerine çarpmamalı (uyumsuzluk) veya gereksiz yere tehlikeli şerit atlamamalıdırlar.</p>",
        questions: [
            { q: "4 sesli yazımda SATB nedir?", options: ["Soprano, Alto, Tenor, Bas", "Sadece dört davul", "Sol, A, Ti, B"], a: "Soprano, Alto, Tenor, Bas", e: "SATB = Soprano (en tiz kadın sesi), Alto (kalın kadın sesi), Tenor (tiz erkek sesi), Bas (en kalın erkek sesi). Koro ve armoni yazımının standart düzenidir." },
            { q: "Part Writing'de hangi hareket kesinlikle yasaktır?", options: ["Paralel 5'li ve 8'liler", "Ters hareket", "Çevrim"], a: "Paralel 5'li ve 8'liler", e: "Paralel 5'li ve 8'li hareketler seslerin bağımsızlığını yok eder — iki ses tek ses gibi duyulur. Bu yüzden klasik armoni kurallarında yasaktır." },
            { q: "En alt ve en üst seslere ne denir?", options: ["Dış Sesler (Outer Voices)", "İç Sesler", "Sus"], a: "Dış Sesler (Outer Voices)", e: "Soprano (en üst) ve Bas (en alt) dış seslerdir. Kulak en çok bu iki sesi duyar, bu yüzden voice leading'de en önemli çizgilerdir." }
        ]
    },
    {
        id: 41, title: "41. Roma Rakamları (Roman Numerals)",
        content: "<p>Müzikal analiz yaparken akorları C, F, G gibi mutlak harf isimleriyle değil, I, IV, V gibi dizideki matematiksel konumlarını belirten Roma rakamlarıyla ifade ederiz. Bu sistem, şarkı başka bir tona geçse bile akorların işlevini anlamamızı sağlar. Majör veya Augmented akorlar büyük harflerle (I, IV, V), Minör veya Diminished akorlar ise küçük harflerle (ii, vi, vii°) yazılır.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Akor isimleri (C, F) şirket çalışanlarının şahsi isimleri gibidir. Roma rakamları ise onların şirketteki pozisyonlarını (Genel Müdür, Stajyer) gösterir. Çalışanın adı değişse de, o şirketin 1 Numaralı Patronu (I) her zaman en yetkili kişidir. Sistem böyle işler.</p>",
        questions: [
            { q: "I, IV, V akorları genelde nasıldır?", options: ["Majör", "Minör", "Diminished"], a: "Majör", e: "Majör dizide I, IV ve V dereceleri Majör akorlardır. Bunlar şarkının iskeletini oluşturur. ii, iii, vi Minör, vii° ise Diminished'dır." },
            { q: "Küçük harfle yazılan (ii, vi) neyi ifade eder?", options: ["Minör", "Majör", "Augmented"], a: "Minör", e: "Roma rakamları kuralı: BÜYÜK harf (I, IV, V) = Majör akor. küçük harf (ii, iii, vi) = Minör akor. ° işareti = Diminished." },
            { q: "Ton merkezinin kendisi hangi rakamdır?", options: ["I (Bir)", "V (Beş)", "VII"], a: "I (Bir)", e: "I (Tonik) akor, tonun merkezi ve evi gibidir. Tüm müzikal gerilimler sonunda I'e çözülür. V (Dominant) ise I'e en güçlü çekimi yapan akordur." }
        ]
    },
    {
        id: 42, title: "42. Akor Dışı Sesler (Non-Chord Tones)",
        content: "<p>Bir melodi her zaman altında çalan akorun notalarıyla sınırlı kalmak zorunda değildir. Akora ait olmayan ama melodiyi süslemek için kullanılan kısa süreli notalara Non-Chord Tones denir. Örneğin iki akor notası arasından geçip giden notaya Geçiş Notası (Passing Tone), yandaki notaya değip geri dönene Komşu Nota (Neighbor Tone), önceki akordan uzayıp gerilim yaratana ise Gecikme (Suspension) denir.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Kaldırım taşlarında yürürken (akor notaları) adımını bir anlığına kaldırımın dışındaki çimlere (akor dışı ses) basıp hiç beklemeden tekrar kaldırımda yürümeye devam etmek gibidir. Yürüyüşüne renk katar ama çimde çok uzun duramazsın.</p>",
        questions: [
            { q: "İki akor notası arasından geçen notaya ne denir?", options: ["Passing Tone (Geçiş)", "Kök nota", "Oktav"], a: "Passing Tone (Geçiş)", e: "Passing Tone, iki akor notası arasını dolduran geçiş notasıdır. Basamak gibi düşün: C'den E'ye giderken D bir passing tone olur." },
            { q: "Bir önceki akordan sarkıp gerilim yaratan notaya ne denir?", options: ["Suspension (Gecikme)", "Passing", "Rondo"], a: "Suspension (Gecikme)", e: "Suspension (Gecikme), önceki akorun bir notasının yeni akora 'sarkması' ve gerilim yaratmasıdır. Sonra akor notasına çözülür." },
            { q: "Non-Chord Tones ne işe yarar?", options: ["Melodiyi süsler ve akıcı yapar", "Şarkıyı susturur", "Akoru yok eder"], a: "Melodiyi süsler ve akıcı yapar", e: "Non-Chord Tones (akor dışı sesler) melodiye renk, süs ve akıcılık katar. Kısa süreli kullanılır ve akor yapısını bozmaz." }
        ]
    },
    {
        id: 43, title: "43. Kadanslar (Cadences)",
        content: "<p>Müzikteki cümleleri bitirdiğimizi dinleyiciye hissettiren akor geçişlerine Kadans (Noktalama işareti) denir. Eğer 5. akordan 1. akora (V -> I) çok güçlü bir geçiş yaparsan bu Tam Kadans'tır, yani cümlenin sonuna konan kesin bir Nokta (.) gibidir. Ancak cümleyi 5. akorda (V) bitirip orada asılı bırakırsan bu Yarım Kadans'tır, yani Virgül (,) gibidir ve hikayenin devam edeceğini hissettirir.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Tam Kadans (V->I), zorlu maceralar ve engellerle dolu çok uzun bir yolculuktan sonra kapıyı açıp sıcak evine (Kök nota) sağ salim girmektir. Evde olduğun için rahatlarsın, müzik bitmiştir. Yarım Kadans ise kapının önünde durup girmemektir.</p>",
        questions: [
            { q: "V (Beşinci) akordan I (Birinci) akora geçişe ne denir?", options: ["Tam Kadans (Perfect Cadence)", "Yarım Kadans", "Kırık Kadans"], a: "Tam Kadans (Perfect Cadence)", e: "V → I geçişi Tam Kadans'tır (Perfect/Authentic Cadence). Müziğin en güçlü bitiş hissi. Cümlenin sonundaki nokta (.) gibidir." },
            { q: "Sadece V akorunda duran ve bitmemiş hissettiren nedir?", options: ["Yarım Kadans (Half Cadence)", "Tam Kadans", "Modülasyon"], a: "Yarım Kadans (Half Cadence)", e: "Yarım Kadans, V akorunda durur ve bitmemiş/askıda hissettirir. Virgül (,) gibidir — hikaye devam edecek hissi verir." },
            { q: "Kadanslar nerede bulunur?", options: ["Bölüm veya cümle sonlarında", "Şarkının başında", "Sadece davulda"], a: "Bölüm veya cümle sonlarında", e: "Kadanslar müzikal cümlelerin veya bölümlerin sonunda yer alır. Cümle bitişini işaret eden noktalama işaretleri gibi düşünülebilir." }
        ]
    },
    {
        id: 44, title: "44. Modal Değişim (Modal Interchange)",
        content: "<p>Popüler müzikte çok sık kullanılan sürprizli bir ileri armoni tekniğidir. Şarkı tamamen mutlu olan Majör bir tonda seyrederken, besteci aniden aynı harfe sahip paralel minör diziden hüzünlü bir akor çalarak dinleyiciyi afallatır. Örneğin C Majör tonunda çok mutlu bir şarkıda aniden hüzünlü bir F Minör (iv) akoru basmak şarkıya bir anlık inanılmaz dramatik ve yoğun bir duygu katacaktır.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Kendi evinde (Majör tonda) yemek yapıyorsun ancak tuz bitiyor. Dışarı çıkıp hemen karşı komşunun (Paralel minör ton) kapısını çalıp bir bardak tuz (farklı bir akor) ödünç alırsın. O tuz yemeğine kendi evinde olmayan yepyeni bir tat (duygu) katacaktır.</p>",
        questions: [
            { q: "Paralel diziden akor ödünç almaya ne ad verilir?", options: ["Modal Interchange", "Arpej", "Füg"], a: "Modal Interchange", e: "Modal Interchange, aynı kök notalı paralel diziden (Majör ↔ Minör) akor ödünç almaktır. Pop müzikte dramatik efekt için çok kullanılır." },
            { q: "Nasıl bir hissiyat yaratır?", options: ["Sürpriz ve dramatik", "Aşırı neşeli", "Hiçbir şey"], a: "Sürpriz ve dramatik", e: "Modal Interchange, mutlu tonda aniden hüzünlü bir akor çalarak dinleyiciyi şaşırtır. Radiohead ve Beatles bu tekniği çok kullanmıştır." },
            { q: "C Majörde iv (küçük 4) akoru çalınırsa ne olur?", options: ["Modal Interchange olur", "Şarkı biter", "Tempo hızlanır"], a: "Modal Interchange olur", e: "C Majörde IV akoru F Majör'dür. iv (küçük) ise F Minör — bu C Minör'den ödünç alınmıştır. Bu Modal Interchange'dir." }
        ]
    },
    {
        id: 45, title: "45. İkincil Dominant (Secondary Dominant)",
        content: "<p>Normalde dizinin sadece 5. akoru (Dominant) bizi 1. akora güçlü şekilde çeker. Ancak İkincil Dominant tekniğinde, şarkı içinde herhangi bir hedefe (örneğin 6. akora) gideceğimiz zaman, o hedefe daha da güçlü bir çekim kuvveti yaratmak için hedef akorun kendi 5'lisini geçici olarak çalarız. Bu teknik müzikte inanılmaz profesyonel, sürükleyici ve zorunlu ilerleme hissiyatı yaratan bir köprü kurar.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Gideceğimiz hedef akoru çok önemli bir VIP misafir gibi düşün. Bu misafir mekana aniden düz bir şekilde girmek yerine, o gelmeden hemen önce kapıya gösterişli bir kırmızı halı sermektir. Kırmızı halı (İkincil dominant) misafirin girişini şaşalı yapar.</p>",
        questions: [
            { q: "Hedef akorun V'lisini çalmaya ne denir?", options: ["Secondary Dominant", "Modal Interchange", "Passing Tone"], a: "Secondary Dominant", e: "Secondary Dominant (İkincil Dominant), hedef akorun kendi V (dominant) akorunun geçici olarak çalınmasıdır. V/vi gibi gösterilir (vi'nın dominantı)." },
            { q: "Ne işe yarar?", options: ["Geçişin çekimini güçlendirir", "Sesi kapatır", "Tempo düşürür"], a: "Geçişin çekimini güçlendirir", e: "Secondary Dominant, hedef akora olan çekim kuvvetini dramatik şekilde artırır. Normal geçiş yerine zorunlu ve sürükleyici bir ilerleme yaratır." },
            { q: "Secondary Dominant akorları genelde ne türdür?", options: ["Majör veya Dominant 7'li", "Diminished", "Sadece Minör"], a: "Majör veya Dominant 7'li", e: "Secondary Dominant'lar her zaman Majör veya Dominant 7'li (V7) akorlardır çünkü dominant fonksiyonu ancak bu yapılarla güçlü çekim yaratabilir." }
        ]
    },
    {
        id: 46, title: "46. Kontrpuan (Counterpoint)",
        content: "<p>Kelime anlamı 'Nota karşısına nota' demektir ve çok sesli (Polifonik) müziğin bel kemiğidir. Kontrpuan, birden fazla bağımsız melodinin aynı anda, matematiksel kurallarla birbirine sürtünmeden uyum içinde çalınması sanatıdır. Toplam 5 türü (Species) vardır. 1. Tür en basitidir, 1 notaya karşı 1 nota çalınır. İleri türlerde ritimler karmaşıklaşır ve gecikmeler başlar ama uyum bozulmaz.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> İki arkadaşın yan yana yürürken tamamen farklı konular hakkında konuşmasını ama dudaklarından dökülen kelimelerin havada birleşip ortaya harika ve kafiyeli bir şiir çıkartmasını düşün. Sesler bağımsızdır ama oluşan bütünlük kusursuzdur.</p>",
        questions: [
            { q: "Kontrpuan kelime anlamı nedir?", options: ["Nota karşısına nota", "Ritim tutmak", "Sessizlik"], a: "Nota karşısına nota", e: "Kontrpuan (Counterpoint) Latince 'punctus contra punctum' = nota karşısına nota. Birden fazla bağımsız melodinin uyumlu birlikteliğidir." },
            { q: "1. Tür (First Species) nasıl ilerler?", options: ["1 notaya karşı 1 nota", "1 notaya karşı 4 nota", "Gecikmeli"], a: "1 notaya karşı 1 nota", e: "First Species en basit kontrpuan türüdür: bir melodinin her notasına karşılık diğer ses de 1 nota çalar. Toplam 5 Species vardır, giderek karmaşıklaşır." },
            { q: "Hangi tür müziğin temelidir?", options: ["Polifonik (Çok sesli)", "Monofonik", "Akorlu pop"], a: "Polifonik (Çok sesli)", e: "Kontrpuan, polifonik (çok sesli) müziğin temelidir. Birden fazla bağımsız melodi çizgisi aynı anda ilerler. Barok dönemin en önemli yazım tekniğidir." }
        ]
    },
    {
        id: 47, title: "47. Orkestrasyon 1 (Aileler ve Score Order)",
        content: "<p>Orkestrasyon, yazılmış bir müzik eserinin koca bir senfoni orkestrasındaki 100'den fazla müzisyene nasıl paylaştırılacağı sanatıdır. Bu karmaşayı önlemek için 'Score Order' adı verilen katı bir kağıt düzeni vardır. İletkenin okuduğu nota kağıdında enstrüman aileleri yukarıdan aşağıya standart bir sırayla dizilir: Tahta Üflemeliler (Flüt, Obua), Bakır Üflemeliler (Korno, Trompet), Vurmalılar ve en altta Yaylılar (Kemanlar).</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Orkestratörü usta bir film yönetmeni olarak hayal et. Elinde çok güzel bir senaryo (melodi) var ama bu replikleri sert bir savaşçıya mı yoksa ağlayan bir çocuğa mı söyleteceğine o karar verir. Enstrüman seçimleri filmin atmosferini çizer.</p>",
        questions: [
            { q: "Partisyonda en üstte hangi aile bulunur?", options: ["Tahta Üflemeliler (Woodwinds)", "Yaylılar (Strings)", "Vurmalılar"], a: "Tahta Üflemeliler (Woodwinds)", e: "Standart Score Order: Tahta Üflemeliler (en üst) → Bakır Üflemeliler → Vurmalılar → Yaylılar (en alt). Bu sıra tüm dünyada standarttır." },
            { q: "En altta kim bulunur?", options: ["Yaylılar (Strings)", "Piyano", "Bakırlar"], a: "Yaylılar (Strings)", e: "Yaylılar (Strings) partisyonun en altında yer alır. Orkestranın en kalabalık ailesidir ve harmonik temeli taşır." },
            { q: "Notaları enstrümanlara bölüştürme sanatına ne denir?", options: ["Orkestrasyon", "Füg", "Arpej"], a: "Orkestrasyon", e: "Orkestrasyon, bir müzik eserinin enstrümanlara paylaştırılması ve renklerin/tınıların seçilmesi sanatıdır. Füg bir form, Arpej bir çalma tekniğidir." }
        ]
    },
    {
        id: 48, title: "48. Orkestrasyon 2 (Transpoze Enstrümanlar)",
        content: "<p>Orkestrasyonun en kafa karıştırıcı kısmı Transpoze Enstrümanlardır. Klarnet, Korno, Saksafon gibi enstrümanlar notada yazan 'C' notasını kendi fiziksel dillerinde okurlar ve dışarıya farklı bir nota (örneğin Bb veya F) olarak üflerler. Bu yüzden orkestratör, partisyonu yazarken bu enstrümanların notalarını bilerek yanlış (kaydırılmış) yazar ki çalındığında orkestrayla aynı doğru seste buluşabilsinler.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Bu müzisyenler sette tamamen yabancı dil (farklı alfabe) konuşan oyunculardır. Onlara İngilizce 'Merhaba' dedirtmek için, ellerindeki senaryoya kelimenin kendi dillerindeki karşılığını (Transpoze hali) yazman gerekir ki sahnede ortak dili konuşsunlar.</p>",
        questions: [
            { q: "Notada yazandan farklı nota çıkaran enstrümanlara ne denir?", options: ["Transpoze Enstrüman", "Bozuk Enstrüman", "Atonal"], a: "Transpoze Enstrüman", e: "Transpoze enstrümanlar (klarnet, korno, saksafon) notada yazılandan farklı bir ses çıkarır. Bu fiziksel yapılarından kaynaklanır, bozukluk değildir." },
            { q: "Bb Klarnet 'C' okuduğunda hangi sesi verir?", options: ["Bb (Si Bemol)", "C (Do)", "G (Sol)"], a: "Bb (Si Bemol)", e: "Bb Klarnet, notada yazılı sesten tam 1 ton (2 yarım ses) pes ses çıkarır. 'C' okur ama 'Bb' duyulur. Bu yüzden orkestratör bunu hesaba katmalıdır." },
            { q: "Bu uyumu sağlamak kimin işidir?", options: ["Orkestratör/Aranjör", "Seyirci", "Baterist"], a: "Orkestratör/Aranjör", e: "Transpozisyon hesaplaması tamamen orkestratör/aranjörün sorumluluğundadır. Partisyonu yazarken her enstrümanın transpozisyon farkını bilmek zorundadır." }
        ]
    },
    {
        id: 49, title: "49. Orkestrasyon 3 (Enstrüman Yetenekleri)",
        content: "<p>İyi bir orkestratör sadece notaları bölüştürmez, aynı zamanda her bir enstrümanın fiziksel kapasitesini, güçlü ve zayıf yönlerini avucunun içi gibi bilir. Örneğin bir Flüt çok hızlı hareket edebilir ama tek nota çıkarır. Bir Arp masalsı bir tını verir ama kromatik dizileri hızlıca çalamaz. Trombon etkileyici bir glissando (kaydırma) yapabilir ama çalan kişinin nefes alması için aralara boşluklar konulması şarttır.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Bir otomobil yarışında her arabanın farklı istatistiklere sahip olması gibidir. Kamyonun gücü çoktur ama formula 1 virajına o hızla giremez. Tuba enstrümanı ile çok tiz ve uçuşan keman soloları yazmak fiziksel olarak imkansızdır, her aletin sınırları vardır.</p>",
        questions: [
            { q: "Orkestratör enstrümanların nesini bilmelidir?", options: ["Sınırlarını ve yeteneklerini", "Kaç para olduklarını", "Nerede üretildiklerini"], a: "Sınırlarını ve yeteneklerini", e: "İyi bir orkestratör her enstrümanın ses aralığını, hız kapasitesini, güçlü/zayıf registerlerini ve fiziksel sınırlamalarını bilmelidir." },
            { q: "Hangisi glissando (kaydırma) ile ünlüdür?", options: ["Trombon", "Piyano", "Zil"], a: "Trombon", e: "Trombon, sürgülü yapısı sayesinde notalar arasında pürüzsüz kayma (glissando) yapabilen ender enstrümanlardandır." },
            { q: "Yaylılar (Keman vb.) için en büyük avantaj nedir?", options: ["Nefes almalarına gerek olmaması", "Çok yüksek sesli olmaları", "Sadece tek nota çalmaları"], a: "Nefes almalarına gerek olmaması", e: "Yaylı çalgıcılar yay ile çaldığı için nefes almaya ihtiyaç duymaz. Bu, kesintisiz uzun melodiler ve sonsuz legato çalabilmelerini sağlar." }
        ]
    },
    {
        id: 50, title: "50. Atonal ve Politoral Armoni",
        content: "<p>Müzik teorisinin en uç ve modern noktasıdır. Atonal müzikte (12-Ton Sistemi), klasik müzikteki gibi gidip dinlenecek mutlu veya hüzünlü bir ev (Kök nota/Tonic) yoktur. Klavyedeki tüm 12 nota tamamen eşittir ve bir merkez oluşturulması kesinlikle yasaktır. Politoral (Polytonal) armoni ise, orkestranın bir yarısının farklı, diğer yarısının tamamen zıt başka bir tonda aynı anda çalmasıdır.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Klasik Tonal müzik yerçekimi olan Dünya gibidir; zıplarsan eninde sonunda yere (Kök notaya) düşersin. Atonal müzik ise yerçekimsiz uzay boşluğudur; aşağısı, yukarısı veya bir zemin yoktur. Sadece boşlukta süzülen 12 eşit yön ve karmaşık bir matematik vardır.</p>",
        questions: [
            { q: "Merkezi bir tonu olmayan müziğe ne denir?", options: ["Atonal", "Tonal", "Modal"], a: "Atonal", e: "Atonal müzikte tonal merkez (kök nota) yoktur. 12 nota tamamen eşittir. Schoenberg bu tekniği sistematize etmiştir. Tonal = merkez var, Modal = mod var." },
            { q: "Aynı anda 2 farklı tonda çalınmasına ne denir?", options: ["Politoral (Polytonal)", "Monotonal", "Arpej"], a: "Politoral (Polytonal)", e: "Politonalite, aynı anda birden fazla tonun üst üste çalınmasıdır. Stravinsky'nin 'Petrouchka' eseri ünlü bir politonal örnektir." },
            { q: "Atonalite genelde hangi teknikle oluşturulur?", options: ["12-Ton Serisi (Tone Row)", "Sadece 3 nota", "Sadece C Majör"], a: "12-Ton Serisi (Tone Row)", e: "12-Ton tekniğinde (Serialism) 12 notanın hepsi belirli bir sırayla dizilir ve hiçbiri tekrar etmeden kullanılır. Bu, herhangi bir tonal merkezin oluşmasını engeller." }
        ]
    }
];

var stringInstrumentLessons = [
    { id: 1, title: "1. Yaylı Çalgı Ailesinin Anatomisi", content: "<p>Yaylı ailesi; keman, viyola, çello ve kontrbası kapsar. Tüm bu enstrümanlar gövde (korpus), sap, köprü ve tellerden oluşur. Ses, telin yayla sürtünmesi sonucu gövdenin içindeki havayı titreştirmesiyle elde edilir.</p>", detailedContent: "<p><b>Benzetme:</b> Enstrümanın gövdesi dev bir hoparlör kutusu gibidir. Tel titreşimi zayıf bir sinyaldir, gövde ise bu sinyali oditoryuma yayan dev bir amplifikatördür. F delikleri bu sesin dışarı çıkış kapılarıdır.</p>", questions: [
            { q: "Yaylı çalgılarda ses gövdenin neresinden dışarı çıkar?", options: ["F delikleri", "Burgular", "Yay"], a: "F delikleri", e: "F delikleri (f-holes), gövdenin ön yüzeyindeki F şeklindeki açıklıklardır. İçerideki titreşen havayı dışarı salarak sesin yayılmasını sağlar." },
            { q: "Ses üretimi için temel fiziksel süreç nedir?", options: ["Sürtünme ve titreşim", "Sadece hava akımı", "Elektronik sinyal"], a: "Sürtünme ve titreşim", e: "Yay tele sürtünür → tel titreşir → titreşim köprü üzerinden gövdeye aktarılır → gövde havayı titreştirir → ses oluşur." },
            { q: "Ailenin en tiz çalgısı hangisidir?", options: ["Keman", "Kontrbas", "Çello"], a: "Keman", e: "Tizden pese sıralama: Keman > Viyola > Çello > Kontrbas. Gövde küçüldükçe ses tizleşir." }
        ]},
    { id: 2, title: "2. Yay (Bow) Mekanikleri", content: "<p>Yay, at kılı ve pernambuco ağacından yapılır. Reçine (rosin) kullanımı kılda sürtünmeyi artırarak telin titreşmesini sağlar. Yay basıncı ve hızı, tonun kalitesini belirleyen en kritik iki değişkendir.</p>", detailedContent: "<p><b>Benzetme:</b> Yay, notalar üzerinde dans eden bir fırça gibidir. Reçine, fırçanın tuvalde iz bırakmasını sağlayan boyadır; reçinesiz bir yay, tuvalde kayan kuru bir fırça gibi ses üretmez.</p>", questions: [
            { q: "Yayda sürtünmeyi ne sağlar?", options: ["Reçine (Rosin)", "Vernik", "Burgu"], a: "Reçine (Rosin)", e: "Reçine (Rosin), yay kıllarına sürülerek sürtünmeyi artırır. Reçinesiz yay telde kayar ve ses üretmez." },
            { q: "Tonu belirleyen en kritik iki değişken nedir?", options: ["Basınç ve Hız", "Sadece uzunluk", "Sadece renk"], a: "Basınç ve Hız", e: "Yay basıncı (tele ne kadar bastığı) ve yay hızı (ne kadar hızlı çektiği) tonun kalitesini ve karakterini doğrudan belirler." },
            { q: "Yay hangi malzemeden yapılır?", options: ["At kılı ve ağaç", "Plastik", "Çelik"], a: "At kılı ve ağaç", e: "Geleneksel yaylar pernambuco ağacından (veya karbon fiber) yapılır ve at kılı gerilir. At kılı doğal pürüzlü yapısıyla sürtünmeye idealdir." }
        ]},
    { id: 3, title: "3. Doğru Duruş ve Tutuş (Posture)", content: "<p>Yaylı çalgılarda ergonomi, uzun süreli çalımı ve tonu belirler. Keman ve viyolada çene altı ve omuz desteği, çelloda ise gövde dengesi esastır.</p>", detailedContent: "<p><b>Benzetme:</b> Duruş, bir binanın temelidir. Eğer temel (duruş) yanlış atılırsa, üzerine çıkacağın katlar (teknikler) ne kadar iyi olursa olsun yapı çökecektir.</p>", questions: [
            { q: "Duruşun yaylı çalmadaki en büyük rolü nedir?", options: ["Ergonomi ve ton kalitesi", "Enstrümanı korumak", "Görünüş"], a: "Ergonomi ve ton kalitesi", e: "Doğru duruş, uzun süreli çalımda sakatlanmayı önler ve iyi ton kalitesi sağlar. Kötü duruş = kötü ton + fiziksel sorunlar." },
            { q: "Hangi çalgıda çene desteği kullanılır?", options: ["Keman", "Kontrbas", "Çello"], a: "Keman", e: "Keman ve viyola çene altı (chinrest) ve omuz desteği (shoulder rest) ile tutulur. Çello ve kontrbas yere oturur, çene desteğine ihtiyaç yoktur." },
            { q: "Yanlış duruş neye yol açar?", options: ["Fiziksel sakatlık ve kötü ton", "Daha hızlı çalmaya", "Daha parlak ses"], a: "Fiziksel sakatlık ve kötü ton", e: "Yanlış duruş tendinit, omuz ağrısı ve boyun problemlerine yol açar. Ayrıca yay kontrolü bozulur ve ton kalitesi düşer." }
        ]},
    { id: 4, title: "4. Tel İsimleri ve Akort Sistemi", content: "<p>Yaylılarda teller genelde 5'li aralıklarla akort edilir (Kontrbas 4'lü). Keman: G-D-A-E, Viyola/Çello: C-G-D-A.</p>", detailedContent: "<p><b>Benzetme:</b> Akort, bir orkestranın ortak bir dile karar vermesidir. Eğer temel notaların (tellerin) başlangıç noktası yanlışsa, üzerlerine inşa edeceğin hiçbir melodi doğru duyulmaz.</p>", questions: [
            { q: "Kemanın en tiz teli hangisidir?", options: ["E", "G", "C"], a: "E", e: "Keman telleri kalından inceye: G-D-A-E. E en ince ve en tiz teldir. G ise en kalın teldir." },
            { q: "Kontrbas genelde hangi aralıkla akort edilir?", options: ["4'lü", "5'li", "Oktav"], a: "4'lü", e: "Kontrbas çok büyük olduğu için 5'li aralıkla akort edilse parmaklar çok fazla gerilirdi. 4'lü aralık (E-A-D-G) fiziksel olarak daha uygundur." },
            { q: "Yaylılar neden 5'li aralıklarla akort edilir?", options: ["En geniş ses aralığını kapsamak için", "Çok zor olduğu için", "Piyanoya benzemek için"], a: "En geniş ses aralığını kapsamak için", e: "5'li aralık, 4 telle mümkün olan en geniş ses aralığını kapsar. Keman (G-D-A-E) 4 telle 3.5 oktavlık bir aralık sunar." }
        ]},
    { id: 5, title: "5. Sol El ve Pozisyonlar", content: "<p>Yaylılarda klavyede perde (fret) yoktur. Doğru ses için parmakların tam noktaya basması gerekir. Pozisyonlar, elin klavye üzerindeki konumunu belirler.</p>", detailedContent: "<p><b>Benzetme:</b> Klavye kör bir haritadır; parmakların, üzerinde hiçbir işaret olmayan bu haritada sesin yerini kas hafızası ve kulak koordinasyonu ile bulur.</p>", questions: [
            { q: "Yaylılarda perde (fret) var mıdır?", options: ["Hayır", "Evet", "Sadece kontrbasta"], a: "Hayır", e: "Yaylı çalgılarda gitar gibi perdeler yoktur. Parmak tam doğru noktaya basmazsa nota falso (yanlış) çıkar. Bu yüzden entonasyon çok önemlidir." },
            { q: "Doğru sesi bulmayı ne sağlar?", options: ["Kas hafızası ve kulak", "Sadece kuvvet", "Yay hızı"], a: "Kas hafızası ve kulak", e: "Perdesiz klavyede doğru nota, kulak eğitimi ve kas hafızasının (muscle memory) birlikte çalışmasıyla bulunur. Yılların pratiği gerektirir." },
            { q: "Pozisyon nedir?", options: ["Elin klavyedeki konumu", "Yayın açısı", "Reçine miktarı"], a: "Elin klavyedeki konumu", e: "Pozisyon, sol elin klavye üzerindeki konumunu belirler. 1. pozisyonda el başlangıçtadır, daha yüksek pozisyonlarda el gövdeye doğru kayar." }
        ]},
    { id: 6, title: "6. Vibrato Tekniği", content: "<p>Sol el parmağının tel üzerinde ileri-geri veya dairesel hareket ettirilerek perdenin çok hafif dalgalanmasıdır. Sese sıcaklık ve ifade katar.</p>", detailedContent: "<p><b>Benzetme:</b> Vibrato, bir yemeğin üzerine eklenen baharattır. Çok azı tadı güzelleştirir, aşırısı ise yemeği bozar.</p>", questions: [
            { q: "Vibrato sese ne katar?", options: ["Sıcaklık ve ifade", "Daha sert ton", "Daha fazla ses şiddeti"], a: "Sıcaklık ve ifade", e: "Vibrato, sese insani bir sıcaklık ve ifade katar. Vibratosuz uzun notalar düz ve cansız duyulur." },
            { q: "Vibrato nasıl üretilir?", options: ["Parmakla tel dalgalandırılarak", "Yayla çok sert vurarak", "Reçine azaltılarak"], a: "Parmakla tel dalgalandırılarak", e: "Sol el parmağı tel üzerinde ileri-geri veya dairesel hareket ettirilerek perdenin çok hafif dalgalanması sağlanır." },
            { q: "Vibrato yaylılarda neden elzemdir?", options: ["Sese ruh katmak için", "Sesi daha tiz yapmak için", "Sessizliği sağlamak için"], a: "Sese ruh katmak için", e: "Vibrato olmadan yaylı çalgılar elektronik ve soğuk duyulur. Vibrato sese can, ruh ve duygusal derinlik katar." }
        ]},
    { id: 7, title: "7. Pizzicato Tekniği", content: "<p>Yayın bir kenara bırakılıp tellerin parmak uçlarıyla çekilerek çalınmasıdır. Genelde esprili veya ritmik pasajlarda kullanılır.</p>", detailedContent: "<p><b>Benzetme:</b> Yaylı çalgının 'yaylı' kimliğini bırakıp geçici olarak bir 'gitar' gibi davranmasıdır.</p>", questions: [
            { q: "Pizzicato nedir?", options: ["Telleri parmakla çekmek", "Yayı sert vurmak", "Hızlı yay çekmek"], a: "Telleri parmakla çekmek", e: "Pizzicato (kısaca pizz.), yay kullanmadan tellerin parmak uçlarıyla çekilerek çalınmasıdır. Kısa, ritmik ve percussive bir ses çıkarır." },
            { q: "Pizzicato en çok nerede kullanılır?", options: ["Ritmik pasajlarda", "Yavaş baladlarda", "Yaylı koroda"], a: "Ritmik pasajlarda", e: "Pizzicato genellikle hafif, neşeli veya ritmik pasajlarda tercih edilir. Özellikle bas hattı vurgulamak ve dans müziğinde yaygındır." },
            { q: "Pizzicato çalarken yay ne yapılır?", options: ["Bir kenara bırakılır", "Çok hızlı çekilir", "Sürekli telde tutulur"], a: "Bir kenara bırakılır", e: "Pizzicato sırasında yay elde veya bir kenarda tutulur. Sağ elin serbest parmakları ile teller çekilir." }
        ]},
    { id: 8, title: "8. Legato ve Detaché", content: "<p>Legato, notaların bir yay hareketiyle pürüzsüzce bağlanmasıdır. Detaché ise her notanın ayrı bir yay hareketiyle (yukarı-aşağı) netleştirilmesidir.</p>", detailedContent: "<p><b>Benzetme:</b> Legato bir fırçayla boya yaparken fırçayı hiç kaldırmadan devam etmektir; Detaché ise her darbeden sonra fırçayı tuvalden çekip tekrar sürmektir.</p>", questions: [
            { q: "Notaları tek yayda bağlamaya ne denir?", options: ["Legato", "Detaché", "Spiccato"], a: "Legato", e: "Legato, birden fazla notanın tek yay hareketinde pürüzsüzce bağlanmasıdır. Notalar arası boşluk yoktur, akıcı bir çizgi oluşur." },
            { q: "Ayrı yay hareketleriyle çalmaya ne denir?", options: ["Detaché", "Legato", "Pizzicato"], a: "Detaché", e: "Detaché, her notanın ayrı bir yay hareketiyle (yukarı-aşağı) net ve belirgin şekilde çalınmasıdır. Legato'nun tersidir." },
            { q: "Detaché çalarken yay ne yapılır?", options: ["Her notada yön değiştirir", "Hiç yön değiştirmez", "Sadece sağa hareket eder"], a: "Her notada yön değiştirir", e: "Detaché'de her nota için yay yönü değişir: aşağı yay (down-bow) → yukarı yay (up-bow) → aşağı... Sürekli alternasyon yapar." }
        ]},
    { id: 9, title: "9. Spiccato ve Martelé", content: "<p>Spiccato, yayın telden zıplatılmasıdır. Martelé ise çok sert, ısırıcı ve vurgulu yay darbeleridir.</p>", detailedContent: "<p><b>Benzetme:</b> Martelé, bir çiviyi çakarken çekiçle vurulan o kararlı ve sert darbedir. Spiccato ise bir topun zeminde ritmik sekmesidir.</p>", questions: [
            { q: "Yay zıplatma tekniğine ne denir?", options: ["Spiccato", "Legato", "Vibrato"], a: "Spiccato", e: "Spiccato, yayın telden zıplatılarak kısa, ritmik ve patlayıcı seslerin üretilmesidir. Hızlı pasajlarda çok etkilidir." },
            { q: "Martelé karakteri nasıldır?", options: ["Sert ve ısırıcı", "Çok yumuşak", "Sessiz"], a: "Sert ve ısırıcı", e: "Martelé (çekiç darbeleri), çok sert, vurgulu ve ısırıcı yay darbeleridir. Her notanın başlangıcında güçlü bir aksan vardır." },
            { q: "Spiccato için en önemli faktör nedir?", options: ["Yay dengesi", "Sadece kol gücü", "Çok ağır yay"], a: "Yay dengesi", e: "Spiccato, yayın kendi ağırlığı ve esnekliğiyle doğal zıplamasına dayanır. Doğru denge noktası (genellikle orta kısım) bunu sağlar." }
        ]},
    { id: 10, title: "10. Yaylı Çalgı Bakımı", content: "<p>Nem dengesi, tellerin temizliği, köprü ayarı ve yay kılı bakımı enstrümanın ömrünü belirler.</p>", detailedContent: "<p><b>Benzetme:</b> Enstrüman canlı bir varlık gibidir; neme karşı bir bitki gibi davranır, bakımını aksatırsan küser ve sesini kaybeder.</p>", questions: [
            { q: "Enstrüman sağlığı için ne önemlidir?", options: ["Nem dengesi", "Sadece fiyatı", "Sadece kılıfı"], a: "Nem dengesi", e: "Ahşap enstrümanlar neme çok duyarlıdır. Çok kuru hava çatlamaya, çok nemli hava şişmeye neden olur. %40-60 nem ideal aralıktır." },
            { q: "Tellerin temizlenmesi neyi önler?", options: ["Paslanmayı ve ton kaybını", "Daha hızlı çalmayı", "Daha çok ses çıkarmayı"], a: "Paslanmayı ve ton kaybını", e: "Ter ve reçine kalıntıları telleri paslandırır ve titreşimi engeller. Düzenli temizlik tonun canlı kalmasını sağlar." },
            { q: "Bakımsız yay kılı ne yapar?", options: ["Sesi boğuklaştırır", "Daha parlak ses verir", "Yay ağırlığını azaltır"], a: "Sesi boğuklaştırır", e: "Yay kılları zamanla yağlanır, kırılır ve sürtünme özelliğini kaybeder. Bu, sesin boğuk ve zayıf çıkmasına neden olur. Düzenli kıl değişimi gerekir." }
        ]},
    { id: 11, title: "11. Çello Teknikleri", content: "<p>Çello, diğerlerine göre daha büyük ve oturarak çalınan, tenor ses aralığına sahip bir enstrümandır.</p>", detailedContent: "<p><b>Benzetme:</b> Bir insan gövdesine sahipmiş gibi bacakların arasına alınır ve adeta bir sevgili gibi sarılıp ses çıkarılır.</p>", questions: [
            { q: "Çello nasıl çalınır?", options: ["Oturarak bacak arasında", "Ayakta kucakta", "Masada yatay"], a: "Oturarak bacak arasında", e: "Çello oturarak çalınır, bacaklar arasına yerleştirilir ve spike (uç demiri) ile yere sabitlenir." },
            { q: "Çello hangi ses aralığındadır?", options: ["Tenor", "Tiz", "Çok pes"], a: "Tenor", e: "Çello insan tenor sesine çok yakın bir aralıktadır. Kemandan kalın, kontrbastan ince bir ses verir." },
            { q: "Çellonun en önemli parçası nedir?", options: ["Spike (uç demiri)", "Tümsek", "Vida"], a: "Spike (uç demiri)", e: "Spike (endpin/uç demiri), çellonun yere sabitlenmesini sağlayan metal çubuktur. Yükseklik ayarı yapılarak çalıcının boyuna uyarlanır." }
        ]},
    { id: 12, title: "12. Kontrbas Özellikleri", content: "<p>Orkestranın en derin sesi. Yaylı ailesinin en büyük ve ağır üyesidir.</p>", detailedContent: "<p><b>Benzetme:</b> Orkestranın kalp atışıdır. O olmasa orkestra boşlukta sallanır gibi durur.</p>", questions: [
            { q: "En kalın sesli yaylı nedir?", options: ["Kontrbas", "Keman", "Viyola"], a: "Kontrbas", e: "Kontrbas yaylı ailesinin en büyük ve en pes sesli üyesidir. Orkestranın temelini oluşturur." },
            { q: "Kontrbas nasıl çalınır?", options: ["Ayakta veya yüksek taburede", "Yatarak", "Diz üstünde"], a: "Ayakta veya yüksek taburede", e: "Kontrbas çok büyük olduğu için ayakta veya yüksek bir taburede oturarak çalınır. Spike ile yere sabitlenir." },
            { q: "Kontrbas teli neden 4'lü akort edilir?", options: ["Gövde boyutu yüzünden", "Daha kolay olduğu için", "Daha çok ses verdiği için"], a: "Gövde boyutu yüzünden", e: "Kontrbasın devasa boyutu nedeniyle parmaklar arası mesafe çok geniştir. 5'li akort parmakları aşırı gereceği için 4'lü (E-A-D-G) tercih edilir." }
        ]},
    { id: 13, title: "13. Viyola ve Keman Farkı", content: "<p>Viyola, kemandan biraz daha büyük ve perdeleri daha derindir. Ses karakteri daha burunsu ve derinliklidir.</p>", detailedContent: "<p><b>Benzetme:</b> Keman neşeli bir genç kızsa, viyola o hikayeyi anlatan olgun ve bilge bir karakterdir.</p>", questions: [
            { q: "Hangisi daha büyüktür?", options: ["Viyola", "Keman", "Aynılar"], a: "Viyola", e: "Viyola kemandan biraz daha büyüktür. Daha büyük gövde = daha kalın ve derin ses. Keman parlak ve ince, viyola ise sıcak ve derindir." },
            { q: "Viyola sesi nasıldır?", options: ["Derin ve burunsu", "Çok ince", "Davul gibi"], a: "Derin ve burunsu", e: "Viyolanın ses karakteri derin, burunsu ve olgun bir tınıya sahiptir. Kemandan daha karanlık ama çellodan daha hafif bir sesi vardır." },
            { q: "Hangi anahtarı okur?", options: ["Alto", "Sol", "Fa"], a: "Alto", e: "Viyola Alto (Do) anahtarı okur — orkestrada bu anahtarı okuyan nadir enstrümanlardandır. Keman Sol anahtarı, Çello Fa anahtarı kullanır." }
        ]},
    { id: 14, title: "14. Yaylılarda Glissando", content: "<p>Elin klavyede bir notadan diğerine kaydırılmasıdır.</p>", detailedContent: "<p><b>Benzetme:</b> Parmakların klavye üzerinde bir buz pistindeymişçesine hiç takılmadan süzülmesidir.</p>", questions: [
            { q: "Parmak kaydırma tekniği nedir?", options: ["Glissando", "Pizzicato", "Vibrato"], a: "Glissando", e: "Glissando, parmağın tel üzerinde bir notadan diğerine kaydırılması ile aradaki tüm seslerin duyulmasıdır." },
            { q: "Glissando'nun etkisi nedir?", options: ["Pürüzsüz geçiş", "Sert duruş", "Kısa ses"], a: "Pürüzsüz geçiş", e: "Glissando notalar arası pürüzsüz ve akıcı bir geçiş sağlar. İki nota arasındaki tüm ara frekanslar duyulur." },
            { q: "Hangi teknikte parmak telden çekilmez?", options: ["Glissando", "Spiccato", "Staccato"], a: "Glissando", e: "Glissando'da parmak tel üzerinden hiç kalkmadan kayar. Spiccato'da yay zıplar, Staccato'da notalar kısa kesilir." }
        ]},
    { id: 15, title: "15. Çift Ses (Double Stops)", content: "<p>İki telin aynı anda çalınarak iki notalı akorların duyulmasıdır.</p>", detailedContent: "<p><b>Benzetme:</b> Bir yaylıyı aniden küçük bir orkestraya çevirmektir. Tek bir çalgıdan iki ses çıkararak hacmi artırır.</p>", questions: [
            { q: "İki telin aynı anda çalınması nedir?", options: ["Double Stop", "Vibrato", "Solo"], a: "Double Stop", e: "Double Stop, yayın iki tele aynı anda temas ederek iki notayı birden duyurmasıdır. Tek enstrümandan çift ses çıkar." },
            { q: "Double stop neyi artırır?", options: ["Ses hacmini ve dolgunluğu", "Hızı", "Sessizliği"], a: "Ses hacmini ve dolgunluğu", e: "Double stop tek enstrümandan iki ses çıkararak ses hacmini ve armonik dolgunluğu artırır. Mini bir akor etkisi yaratır." },
            { q: "Double stop için ne gerekir?", options: ["İki telde de baskı", "Sadece bir telde baskı", "Yay bırakmak"], a: "İki telde de baskı", e: "Double stop'ta sol elin iki parmağı iki farklı tele aynı anda basar, yay da her iki tele temas ederek çalar." }
        ]},
    { id: 16, title: "16. Yaylılarda Harmoni/Flageolet", content: "<p>Tel tam basılmayıp hafifçe dokunularak yüksek frekanslı seslerin (ıslık gibi) çıkarılmasıdır.</p>", detailedContent: "<p><b>Benzetme:</b> Rüzgarın dar bir pencereden geçerken ıslık çalması gibidir. Telin tam merkezini bulursan o temiz sesi duyarsın.</p>", questions: [
            { q: "Yüksek frekanslı ıslık sesine ne denir?", options: ["Harmonik (Flageolet)", "Pizzicato", "Detaché"], a: "Harmonik (Flageolet)", e: "Harmonikler (flageolet), tele hafifçe dokunularak üretilen yüksek frekanslı, ıslık benzeri seslerdir. Fiziksel olarak telin bölüm titreşimlerinden kaynaklanır." },
            { q: "Harmonik nasıl elde edilir?", options: ["Tele hafif dokunarak", "Sert vurarak", "Reçineyi fazla sürerek"], a: "Tele hafif dokunarak", e: "Parmak tele tam bastırılmaz, sadece hafifçe dokunulur. Bu, telin belirli düğüm noktalarında titreşmesini sağlayarak harmonik sesi üretir." },
            { q: "Harmonik ses nasıldır?", options: ["Temiz ve ıslık gibi", "Çok boğuk", "Derin"], a: "Temiz ve ıslık gibi", e: "Harmonikler temiz, parlak ve flüt/ıslık benzeri bir ses üretir. Normal basma sesinden çok daha tiz ve eterikdir." }
        ]},
    { id: 17, title: "17. Col Legno Tekniği", content: "<p>Yayın tahta kısmıyla tellere vurulmasıdır.</p>", detailedContent: "<p><b>Benzetme:</b> Yaylı çalgıyı bir vurmalı enstrüman gibi kullanmaktır. Sesi tellerin kendisinden değil, yayın gövdesinden gelir.</p>", questions: [
            { q: "Yayın tahtasıyla çalmaya ne denir?", options: ["Col Legno", "Pizzicato", "Legato"], a: "Col Legno", e: "Col Legno (İtalyanca 'ağaçla'), yayın kıl tarafı yerine tahta gövdesiyle tellere vurularak çalınmasıdır." },
            { q: "Sesi nereden gelir?", options: ["Yayın tahta gövdesinden", "Telden", "Gövdeden"], a: "Yayın tahta gövdesinden", e: "Col Legno'da ses yayın tahta kısmının tellere vurmasıyla üretilir. Kuru, tahta ve percussive bir tını oluşturur." },
            { q: "Ne amaçla kullanılır?", options: ["Vurmalı efekt için", "Derinlik katmak için", "Hızlandırmak için"], a: "Vurmalı efekt için", e: "Col Legno, yaylı çalgıya vurmalı enstrüman efekti kazandırır. Korku ve gerilim sahnelerinde sıkça kullanılır." }
        ]},
    { id: 18, title: "18. Sul Tasto ve Sul Ponticello", content: "<p>Sul Tasto (klavye üzerinde yay çekme, yumuşak ses), Sul Ponticello (köprü üzerinde yay çekme, metalik/gergin ses).</p>", detailedContent: "<p><b>Benzetme:</b> Yay ile tel üzerinde gezmek, bir manzara yolunda arabayı nerede süreceğini seçmek gibidir. Köprüye yaklaştıkça ses sertleşir, klavyeye yaklaştıkça yumuşar.</p>", questions: [
            { q: "Hangisi sert ve metalik ses verir?", options: ["Sul Ponticello", "Sul Tasto", "Legato"], a: "Sul Ponticello", e: "Sul Ponticello köprüye çok yakın çalınır ve metalik, gergin, cam gibi bir ses üretir. Gerilim ve korku müziğinde yaygındır." },
            { q: "Sul Tasto neyi sağlar?", options: ["Yumuşak ve flütsü ses", "Metalik ses", "Sert ses"], a: "Yumuşak ve flütsü ses", e: "Sul Tasto klavye üzerinde yay çekerek yumuşak, ipeksi ve flüt benzeri bir ses üretir. Romantik ve sakin pasajlarda kullanılır." },
            { q: "Ponticello köprüye ne kadar yakındır?", options: ["Çok yakın", "Çok uzak", "Tam orta"], a: "Çok yakın", e: "Sul Ponticello köprüye (bridge) çok yakın pozisyonda çalınır. Köprüye yaklaştıkça harmonikler ön plana çıkar ve ses metalikleşir." }
        ]},
    { id: 19, title: "19. Yaylı Orkestra Düzeni", content: "<p>Orkestrada kemanlar önde, çellolar ve baslar sağda yer alır.</p>", detailedContent: "<p><b>Benzetme:</b> Bir koro dizilimi gibidir. Tizler önde, pesler arkada ve yanda yerleşerek sesin dengeli dağılması sağlanır.</p>", questions: [
            { q: "Kemanlar orkestrada nerededir?", options: ["En önde", "En arkada", "Ortada"], a: "En önde", e: "Kemanlar orkestranın en önünde, şefin hemen yakınında oturur. En kalabalık ve en tiz sesli grup olarak melodiyi taşırlar." },
            { q: "Orkestrada yerleşim neyi sağlar?", options: ["Dengeli ses dağılımı", "Görünüş", "Kolay çalmayı"], a: "Dengeli ses dağılımı", e: "Yerleşim düzeni salonun akustiğine göre optimize edilir. Tizler önde, pesler yanda/arkada dengeli ses dağılımı yaratır." },
            { q: "Pes sesli yaylılar nerede durur?", options: ["Sağ arka", "En ön", "Tam merkez"], a: "Sağ arka", e: "Çello ve kontrbas genellikle sağ tarafta ve arkada yer alır. Pes sesler daha fazla yayılma alanına ihtiyaç duyar." }
        ]},
    { id: 20, title: "20. Yaylılarda Solo ve Tutti", content: "<p>Solo tek bir kişinin çaldığı, Tutti ise tüm grubun aynı anda çaldığı bölümlerdir.</p>", detailedContent: "<p><b>Benzetme:</b> Solo, sahnede tek başına konuşan bir oyuncudur. Tutti ise oradaki 20 kişinin aynı anda bağırmasıdır, hacim ve güç artar.</p>", questions: [
            { q: "Tutti ne demektir?", options: ["Tüm grup aynı anda", "Sadece solo", "Sessizlik"], a: "Tüm grup aynı anda", e: "Tutti (İtalyanca 'hepsi') tüm grubun aynı anda çaldığı bölümdür. Maximum ses hacmi ve güç elde edilir." },
            { q: "Solo nedir?", options: ["Tek bir enstrüman", "Tüm grup", "Yaylılar"], a: "Tek bir enstrüman", e: "Solo, tek bir enstrümanın veya çalgıcının öne çıkarak çaldığı bölümdür. Diğerleri eşlik eder veya susarlar." },
            { q: "Tutti bölümünde ne artar?", options: ["Ses hacmi ve derinlik", "Hız", "Notanın ince olması"], a: "Ses hacmi ve derinlik", e: "Tutti'de tüm grup aynı anda çaldığı için ses hacmi, armonik dolgunluk ve müzikal güç dramatik şekilde artar." }
        ]},
    { id: 21, title: "21. Sordino (Mute) Kullanımı", content: "<p>Köprü (bridge) üzerine takılan küçük bir aparatla telin titreşiminin gövdeye iletilmesini kısıtlayıp sesi kısmaktır. Buna Con Sordino denir.</p>", detailedContent: "<p><b>Benzetme:</b> Sordino takmak, enstrümanın ağzını kapatıp onun fısıldayarak konuşmasını sağlamak gibidir. Çok gizemli, ipeksi ve buğulu bir ses yaratır.</p>", questions: [
            { q: "Sordino ne işe yarar?", options: ["Sesi kısar ve buğulandırır", "Sesi daha çok açar", "Teli koparır"], a: "Sesi kısar ve buğulandırır", e: "Sordino (mute/susturucu) telin titreşimini kısıtlayarak sesi yumuşatır ve buğulu, gizemli bir tını yaratır." },
            { q: "Sordino enstrümanın neresine takılır?", options: ["Köprü (Bridge) üzerine", "Burgulara", "Yayın ucuna"], a: "Köprü (Bridge) üzerine", e: "Sordino köprünün üzerine klips gibi takılır. Köprü titreşimi azaltarak sesin gövdeye iletilmesini kısıtlar." },
            { q: "Sordino ile çalınan bölümlere ne ad verilir?", options: ["Con Sordino", "Tutti", "Pizzicato"], a: "Con Sordino", e: "Con Sordino = 'sordino ile'. Senza Sordino = 'sordino olmadan'. Nota kağıdında bu terimlerle belirtilir." }
        ]},
    { id: 22, title: "22. Trill (Tril) ve Süslemeler", content: "<p>Ana nota ile bir yarım veya tam ses üstündeki nota arasında parmağın çok hızlı bir şekilde açılıp kapanarak sesin dalgalandırılmasıdır.</p>", detailedContent: "<p><b>Benzetme:</b> Trill, bir kuşun neşeyle şakımasına veya bir yaprağın rüzgarda çok hızlı titremesine benzer. Çok parlak ve süsleyici bir tekniktir.</p>", questions: [
            { q: "Trill nasıl yapılır?", options: ["İki ardışık nota arası çok hızlı geçişle", "Yayı yavaş çekerek", "Telleri çekerek"], a: "İki ardışık nota arası çok hızlı geçişle", e: "Trill, ana nota ile bir üstündeki nota arasında sol el parmağının çok hızlı açılıp kapanmasıyla yapılır." },
            { q: "Trill müziğe ne katar?", options: ["Parlaklık ve süsleme", "Bas sesler", "Sessizlik"], a: "Parlaklık ve süsleme", e: "Trill müziğe enerji, parlaklık ve süs katar. Özellikle kadans öncesi ve müzikal cümle sonlarında sıkça kullanılır." },
            { q: "Trill çalarken sağ el ne yapar?", options: ["Tek ve pürüzsüz yay çeker", "Zıplatır", "Tahtasıyla vurur"], a: "Tek ve pürüzsüz yay çeker", e: "Trill sırasında sağ el tek, düz ve pürüzsüz bir yay çeker. Tüm hareketlilik sol elin parmak hareketindedir." }
        ]},
    { id: 23, title: "23. Tremolo Tekniği", content: "<p>Aynı nota üzerinde yayın çok kısa ve son derece hızlı hareketlerle (yukarı-aşağı) sürekli sürtülmesidir. Korku veya heyecan hissi yaratır.</p>", detailedContent: "<p><b>Benzetme:</b> Tremolo, korku filmlerinde katil yaklaşırken çalan o gergin, titreşimli ve kalp atışını hızlandıran yaylı sesinin ta kendisidir.</p>", questions: [
            { q: "Tremolo nedir?", options: ["Aynı notada çok hızlı yay hareketleri", "Yavaş yay çekmek", "Parmakla çalmak"], a: "Aynı notada çok hızlı yay hareketleri", e: "Tremolo, aynı nota üzerinde yayın çok hızlı ve kısa yukarı-aşağı hareketleriyle sürekli titreşim yaratmasıdır." },
            { q: "Genellikle nasıl bir his verir?", options: ["Gerilim, korku veya heyecan", "Aşırı komik", "Ninni gibi huzurlu"], a: "Gerilim, korku veya heyecan", e: "Tremolo gerilim, heyecan ve korku hissi yaratır. Film müziklerinde özellikle korku sahnelerinde yaylıların tremolo'su ikonikdir." },
            { q: "Tremolo sırasında sol el parmağı ne yapar?", options: ["Aynı notada sabit kalır", "Sürekli kayar", "Hiç basmaz"], a: "Aynı notada sabit kalır", e: "Tremolo'da tüm hareket sağ eldedir (yay). Sol el parmağı aynı notada sabit kalır, nota değişmez sadece sürekli tekrarlanır." }
        ]},
    { id: 24, title: "24. Ricochet / Jete", content: "<p>Yayın üst yarısının (uç kısmının) tellere fırlatılıp, yayın kendi doğal esnekliğiyle tellerin üzerinde 3-4 kez ritmik olarak zıplamasına izin vermektir.</p>", detailedContent: "<p><b>Benzetme:</b> Bir taşı gölün durgun suyuna fırlatıp onun suyun üzerinde birkaç kez pıt-pıt-pıt diye sekmesini izlemek gibidir.</p>", questions: [
            { q: "Ricochet tekniğinin mantığı nedir?", options: ["Yayı fırlatıp doğal zıplamasına izin vermek", "Sertçe bastırmak", "Yay çekmeden çalmak"], a: "Yayı fırlatıp doğal zıplamasına izin vermek", e: "Ricochet/Jeté, yayı tellere fırlatıp kendi esnekliğiyle 3-4 kez doğal olarak zıplamasına izin veren bir tekniktir." },
            { q: "Bu teknik yayın hangi kısmıyla daha iyi yapılır?", options: ["Üst yarısı (Ucuna doğru)", "Dip kısmı (Frog)", "Sadece tahtasıyla"], a: "Üst yarısı (Ucuna doğru)", e: "Yayın uç kısmı daha hafif olduğu için doğal zıplama burada en iyi gerçekleşir. Frog (topuk) kısmı çok ağırdır." },
            { q: "Ricochet tekniğinde zıplamayı sağlayan nedir?", options: ["Yayın kendi doğal esnekliği", "Çok sert kol kası", "Reçine eksikliği"], a: "Yayın kendi doğal esnekliği", e: "Pernambuco veya karbon fiber yay doğal esnekliğe sahiptir. Fırlatıldığında yerçekimi ve esneklik birlikte ritmik zıplamayı yaratır." }
        ]},
    { id: 25, title: "25. Portamento", content: "<p>İki nota arasında geçiş yaparken, parmağın tel üzerinde kayma (slide) sesinin tamamen duyurulmasıdır. Glissando'nun daha duygusal ve kısa halidir.</p>", detailedContent: "<p><b>Benzetme:</b> Portamento, müzikal bir iç çekiştir. İki kelime arasında nefes almak yerine o kelimeleri inleyerek birbirine bağlamaktır.</p>", questions: [
            { q: "Portamento nedir?", options: ["İki nota arası duyulur kayma", "Yayı zıplatma", "Aynı notada kalma"], a: "İki nota arası duyulur kayma", e: "Portamento, iki nota arasında parmağın kayarak geçiş sesinin bilerek duyurulmasıdır. Glissando'nun daha kısa ve duygusal versiyonudur." },
            { q: "Glissando'dan temel farkı nedir?", options: ["Daha çok duygusal bir iç çekiş olması", "Çok daha sert olması", "Vurmalı olması"], a: "Daha çok duygusal bir iç çekiş olması", e: "Glissando uzun ve belirgin bir kaymadır. Portamento ise daha kısa, ince ve duygusal bir geçiştir — bir iç çekiş gibi." },
            { q: "Portamento sese ne katar?", options: ["Ağlama ve yoğun duygu hissi", "Neşe ve zıplama", "Mekaniklik"], a: "Ağlama ve yoğun duygu hissi", e: "Portamento sese insan sesi gibi duygusal bir derinlik katar. Romantik dönem kemanistlerinin en sevdiği ifade tekniklerinden biridir." }
        ]},
    { id: 26, title: "26. Scordatura (Akort Değiştirme)", content: "<p>Bir eseri çalabilmek veya özel bir efekt (daha pes bir ses, farklı akorlar) yaratabilmek için enstrümanın standart akordunu bilerek bozup farklı bir notaya ayarlamaktır.</p>", detailedContent: "<p><b>Benzetme:</b> Arabanın vites dişlilerini tamamen söküp yarışa özel yeni bir dişli sistemi takmak gibidir; araç aynıdır ama dinamikleri tamamen değişmiştir.</p>", questions: [
            { q: "Scordatura ne anlama gelir?", options: ["Standart akordu değiştirmek", "Yayı çok hızlı çekmek", "F deliklerini kapatmak"], a: "Standart akordu değiştirmek", e: "Scordatura, enstrümanın standart akordunu bilerek farklı notalara ayarlamaktır. Özel efektler ve farklı akor yapıları elde etmek için kullanılır." },
            { q: "Neden yapılır?", options: ["Farklı tınılar ve notalar elde etmek için", "Enstrüman bozuk olduğu için", "Reçine bittiği için"], a: "Farklı tınılar ve notalar elde etmek için", e: "Scordatura standart akortta çalınamayan notaları, akorları veya tınıları mümkün kılar. Bazı eserlerde zorunlu olarak istenir." },
            { q: "Scordatura ile çalınan nota kağıdı nasıldır?", options: ["Yazılanla çıkan ses farklıdır", "Hep aynıdır", "Sadece ritim yazılıdır"], a: "Yazılanla çıkan ses farklıdır", e: "Scordatura'da teller farklı ayarlandığı için parmak pozisyonları aynı kalsa bile çıkan sesler değişir. Nota kağıdı buna göre yazılır." }
        ]},
    { id: 27, title: "27. Kontrbasta Yay Tutuşları", content: "<p>Kontrbas dünyasında iki zıt yay tutuşu vardır. French bow (Fransız yayı) tıpkı büyük bir çello yayı gibi üstten tutulur. German bow (Alman yayı) ise daha geniştir ve alttan kavranarak tutulur.</p>", detailedContent: "<p><b>Benzetme:</b> Bu durum, yemeği çatal bıçakla (French) yemek ile chopstick (German) kullanmak arasındaki fark gibidir. İkisi de aynı işi yapar ama kültürel kas kullanımları tamamen farklıdır.</p>", questions: [
            { q: "German (Alman) yayının tutuş farkı nedir?", options: ["Alttan kavranarak tutulur", "Üstten parmak ucuyla tutulur", "İki elle tutulur"], a: "Alttan kavranarak tutulur", e: "German bow alttan (avuç içiyle) kavranır. French bow ise üstten parmak uçlarıyla tutulur, tıpkı çello yayı gibi." },
            { q: "French (Fransız) yayı hangi enstrümanın yayına benzer?", options: ["Çello", "Gitar", "Flüt"], a: "Çello", e: "French kontrbas yayı, çello yayının daha büyük versiyonu gibidir — üstten parmak uçlarıyla tutulur." },
            { q: "Hangi tutuş daha iyidir?", options: ["İkisi de eşittir, kişisel tercihtir", "Sadece Alman yayı iyidir", "Sadece Fransız yayı iyidir"], a: "İkisi de eşittir, kişisel tercihtir", e: "Her iki tutuş da profesyonel düzeyde kullanılır. Tercih kişisel rahatllığa ve eğitim geçmişine bağlıdır." }
        ]},
    { id: 28, title: "28. Yayın Bölümleri (Frog, Middle, Tip)", content: "<p>Yay çalarken üçe bölünür. Frog (Topuk/Dip) en ağır kısımdır ve sert/güçlü ses verir. Middle (Orta) dengelidir. Tip (Uç) en hafif kısımdır ve naif/sessiz pasajlar için kullanılır.</p>", detailedContent: "<p><b>Benzetme:</b> Yayın topuk kısmı çekicin metal kafası gibidir, çok sert vurur. Uç kısmı ise çekicin tahta sapı gibidir, çok daha hafif ve narin dokunuşlar yapar.</p>", questions: [
            { q: "Yayın en ağır ve güçlü ses veren kısmı neresidir?", options: ["Frog (Topuk)", "Tip (Uç)", "Middle (Orta)"], a: "Frog (Topuk)", e: "Frog (Topuk) yayın tutma ucundadır ve en ağır kısmıdır. Doğal ağırlığı sayesinde güçlü, forte pasajlar için idealdir." },
            { q: "Tip (Uç) kısmı genelde hangi tarz çalmak için uygundur?", options: ["Hafif ve naif", "Çok gürültülü ve sert", "Zıplayarak (Spiccato)"], a: "Hafif ve naif", e: "Tip (uç) yayın en hafif kısmıdır. Pianissimo, naif ve fısıltılı pasajlar için uygundur." },
            { q: "Spiccato (Zıplatma) en iyi nerede yapılır?", options: ["Middle (Orta)", "Tip (Uç)", "Frog (Topuk)"], a: "Middle (Orta)", e: "Spiccato yayın orta bölgesinde en iyi çalışır çünkü burada yayın ağırlık ve esneklik dengesi en uygun seviyededir." }
        ]},
    { id: 29, title: "29. Tel Materyalleri", content: "<p>Bağırsak (Gut) teller tarihi ve çok sıcak seslidir ama çabuk bozulur. Çelik (Steel) teller çok parlak, yüksek sesli ve dayanıklıdır. Sentetik (Synthetic) teller ise bu ikisinin dengesidir; stabil ve sıcak ses verir.</p>", detailedContent: "<p><b>Benzetme:</b> Bağırsak teller eski klasik arabalar gibidir, ruhu vardır ama sürekli arıza yapar. Çelik teller son model spor arabalardır, çok bağırır. Sentetik ise güvenilir aile arabasıdır.</p>", questions: [
            { q: "Hangi tel türü en parlak ve yüksek sesi verir?", options: ["Çelik (Steel)", "Bağırsak (Gut)", "Sentetik (Synthetic)"], a: "Çelik (Steel)", e: "Çelik teller en parlak, en yüksek sesli ve en dayanıklı olanlardır. Özellikle mikrofonsuz sahne ve folk müzikte tercih edilir." },
            { q: "Tarihi ve barok dönem müziğinde genelde hangi tel kullanılır?", options: ["Bağırsak (Gut)", "Çelik (Steel)", "Elektronik"], a: "Bağırsak (Gut)", e: "Bağırsak (gut) teller barok ve erken dönem müziğin otantik tınısını sağlar. Sıcak ve doğal ama neme duyarlıdır." },
            { q: "Sentetik tellerin en büyük avantajı nedir?", options: ["Sıcak tını ve akort tutma dengesi", "Sonsuza kadar kopmaması", "Sadece siyah renk olmaları"], a: "Sıcak tını ve akort tutma dengesi", e: "Sentetik teller bağırsakın sıcak tonunu çeliğin dayanıklılığıyla birleştirir. Günümüzde en popüler tel türüdür." }
        ]},
    { id: 30, title: "30. Elektro Keman ve Çello", content: "<p>Ses kutusu (gövdesi) olmayan, bunun yerine tel titreşimlerini elektromanyetik veya piezo manyetiklerle alıp amfiye yollayan modern yaylılardır. Akustik geri besleme (feedback) yapmazlar.</p>", detailedContent: "<p><b>Benzetme:</b> Elektro keman bir elektronik gitar gibidir. Kendi başına bağıramaz, ancak onu bir hoparlöre bağladığında bir stadyumu inletecek kadar yıkıcı olabilir.</p>", questions: [
            { q: "Elektro kemanların neden büyük bir gövdesi yoktur?", options: ["Sesi manyetiklerle aldığı için gerek yoktur", "Daha ucuz olsun diye", "Ağaç kalmadığı için"], a: "Sesi manyetiklerle aldığı için gerek yoktur", e: "Elektro kemanlarda ses piezo veya elektromanyetik manyetiklerle alınır. Gövde akustik rezonans için gerekmediğinden minimal yapılır." },
            { q: "Elektro yaylıların en büyük avantajı sahnede nedir?", options: ["Feedback (Ötme) yapmamaları", "Akortlarının hiç bozulmaması", "Yay kullanmaya gerek olmaması"], a: "Feedback (Ötme) yapmamaları", e: "Solid body (dolu gövde) yapıları sayesinde akustik feedback (ötme) oluşmaz. Bu, yüksek sesli sahnelerde avantaj sağlar." },
            { q: "Elektro yaylıların sesini ne şekillendirir?", options: ["Amfi ve efekt pedalları", "Sadece yayın yapıldığı ağaç", "Reçine markası"], a: "Amfi ve efekt pedalları", e: "Elektro yaylıların sesi amplifikatör, EQ ve efekt pedalları (reverb, delay, distortion) ile şekillendirilir. Elektro gitara benzer bir sistem." }
        ]},
    { id: 31, title: "31. Reçine (Rosin) Çeşitleri", content: "<p>Açık renkli reçineler daha serttir ve keman/viyola gibi ince teller için idealdir. Koyu renkli reçineler ise çok daha yumuşak ve yapışkandır, çello/kontrbas gibi kalın telleri titretmek için gereklidir.</p>", detailedContent: "<p><b>Benzetme:</b> Kemanın teli ince bir ipliktir, hafif bir yapıştırıcı (açık reçine) yeter. Kontrbasın teli ise gemi halatı gibidir, onu tutup çekecek çok yoğun ve zift gibi bir yapıştırıcı (koyu reçine) gerekir.</p>", questions: [
            { q: "Koyu renkli reçinelerin özelliği nedir?", options: ["Daha yumuşak ve yapışkan olmaları", "Sesi tamamen kısmaları", "Daha sert olmaları"], a: "Daha yumuşak ve yapışkan olmaları", e: "Koyu reçineler yumuşak ve yapışkandır, kalın telleri (çello/kontrbas) titretmek için gereken ekstra sürtünmeyi sağlar." },
            { q: "Keman için genelde hangi reçine önerilir?", options: ["Açık renkli (Sert)", "Koyu renkli (Yumuşak)", "Zift", "Hiçbiri"], a: "Açık renkli (Sert)", e: "Keman ve viyolanın ince telleri için açık renkli (sert) reçine yeterlidir. Çok yapışkan koyu reçine ince telde sesi kirletir." },
            { q: "Reçine sürülmemiş yay ne yapar?", options: ["Telde kayar ve ses çıkarmaz", "Çok gürültülü çalar", "Teli koparır"], a: "Telde kayar ve ses çıkarmaz", e: "Reçine olmadan yay kılları telde tutunamaz ve kayar. Sürtünme olmadan tel titreşemez ve ses üretilmez." }
        ]},
    { id: 32, title: "32. Can Direği (Soundpost)", content: "<p>Enstrümanın içinde, tam köprünün (bridge) altına denk gelen ufak dikey tahta bir çubuktur. Üst kapaktaki titreşimleri doğrudan alt kapağa iletir ve enstrümana adeta 'can' verir.</p>", detailedContent: "<p><b>Benzetme:</b> Can direği, enstrümanın omuriliğidir. Birkaç milimetre bile yanlış yere konulursa enstrüman felç olur, sesi boğulur veya karakterini tamamen kaybeder.</p>", questions: [
            { q: "Can direği (Soundpost) nerededir?", options: ["Enstrümanın içinde köprünün altında", "Klavyenin tam üstünde", "Yayın ucunda"], a: "Enstrümanın içinde köprünün altında", e: "Soundpost enstrümanın içinde, köprünün sağ ayağının hemen altında dikey olarak duran ufak bir tahta çubuktur." },
            { q: "Soundpost'un temel fiziksel görevi nedir?", options: ["Titreşimi üstten alt kapağa iletmek", "Teli germek", "Reçineyi tutmak"], a: "Titreşimi üstten alt kapağa iletmek", e: "Soundpost üst kapaktaki titreşimi doğrudan alt kapağa iletir. Bu, gövdenin tamamını rezonansa sokarak sesi güçlendirir." },
            { q: "Can direği yerinden oynarsa ne olur?", options: ["Enstrümanın sesi ve karakteri bozulur", "Enstrüman daha iyi çalar", "Hiçbir şey değişmez"], a: "Enstrümanın sesi ve karakteri bozulur", e: "Soundpost milimetrik hassasiyetle konumlandırılır. Yerinden kayması sesi boğuklaştırır, karakteri bozar ve dengeyi yok eder." }
        ]},
    { id: 33, title: "33. Köprü (Bridge) Ayarı", content: "<p>Köprü gövdeye yapıştırılmaz, sadece tellerin devasa aşağı yönlü baskısıyla ayakta durur. Görevi teldeki yatay titreşimi dikey olarak gövdeye aktarmaktır.</p>", detailedContent: "<p><b>Benzetme:</b> Köprü bir kemer taşıdır. Onu ayakta tutan şey üzerine binen devasa yüktür (teller). Eğer tüm telleri aynı anda gevşetirsen, köprü anlamsızca yere düşer.</p>", questions: [
            { q: "Köprü enstrümanın gövdesine nasıl sabitlenir?", options: ["Sadece tellerin baskısıyla tutunur", "Güçlü yapıştırıcıyla", "Çivilerle"], a: "Sadece tellerin baskısıyla tutunur", e: "Köprü yapıştırılmaz! Tüm tellerin birlikte uyguladığı aşağı yönlü basınç köprüyü yerinde tutar. Bu yüzden tel değişimi dikkatli yapılmalı." },
            { q: "Tüm teller aynı anda sökülürse köprüye ne olur?", options: ["Yerine tutunamayıp düşer", "Havada asılı kalır", "Daha sağlam durur"], a: "Yerine tutunamayıp düşer", e: "Teller köprüyü yerinde tutan tek güçtür. Hepsi aynı anda çıkarılırsa köprü düşer, soundpost bile kayabilir." },
            { q: "Köprünün hafif sağa veya sola eğik olması ne yaratır?", options: ["Ton bozulması ve devrilme riski", "Daha güzel bir ses", "Daha iyi bir vibrato"], a: "Ton bozulması ve devrilme riski", e: "Köprü tam dik durmalıdır. Eğim ton dengesizliği yaratır ve köprünün devrilme riskini artırır. Düzenli kontrol gerekir." }
        ]},
    { id: 34, title: "34. Entonasyon (Intonation)", content: "<p>Yaylılarda perde (fret) olmadığı için kusursuz notayı basmak imkansıza yakındır. Entonasyon, sesi duyduğun an milisaniyeler içinde parmağını mikro seviyede kaydırarak doğru frekansı bulma yeteneğidir.</p>", detailedContent: "<p><b>Benzetme:</b> Entonasyon, arabayla dar bir şeritte giderken sürekli direksiyonu mikro hamlelerle sağa sola kırarak şeritten çıkmamaya çalışmaktır. Göz (Kulak) yolu izler, kaslar anında düzeltme yapar.</p>", questions: [
            { q: "Entonasyon kabaca nedir?", options: ["Doğru notayı bulmak için yapılan mikro ayarlamalar", "Çok hızlı yay çekmek", "Telleri değiştirmek"], a: "Doğru notayı bulmak için yapılan mikro ayarlamalar", e: "Entonasyon, perdesiz bir klavyede doğru frekansı yakalamak için parmağın milisaniyeler içinde mikro ayarlamalar yapmasıdır." },
            { q: "Neden yaylılarda entonasyon çok zordur?", options: ["Klavyede referans perdeleri (fret) olmadığı için", "Ağır oldukları için", "Çok tel olduğu için"], a: "Klavyede referans perdeleri (fret) olmadığı için", e: "Gitarın perdeleri seni doğru notaya kilitlerken, yaylılarda böyle bir rehber yoktur. Kulak ve kas hafızası tek yol göstericidir." },
            { q: "Kötü entonasyonla çalan bir keman nasıl duyulur?", options: ["Kargaşa ve uyumsuz (False)", "Sessiz", "Ritim kaçırmış"], a: "Kargaşa ve uyumsuz (False)", e: "Kötü entonasyon notaların 'falso' (yanlış, uyumsuz) duyulmasına neden olur. Kulağı tırmalayan, rahatsız edici bir ses çıkar." }
        ]},
    { id: 35, title: "35. Yay Değişimi (Bow Changes)", content: "<p>Yukarı yaydan aşağı yaya (veya tam tersi) geçerken o anki duraksamanın dinleyiciye hiç hissettirilmeden yapılmasıdır. Bilek ve parmakların yay gibi esnemesi gerekir.</p>", detailedContent: "<p><b>Benzetme:</b> Yüzerken nefes almak gibidir. İleri doğru akışın kesilmemesi için nefesi (yay değişimini) ritmin tam içine, hiç hissettirmeden pürüzsüzce yerleştirmen gerekir.</p>", questions: [
            { q: "Pürüzsüz yay değişimi (Bow Change) neyi engeller?", options: ["Notalar arasındaki kesinti ve hıçkırıkları", "Tellerin kopmasını", "Vibratoyu"], a: "Notalar arasındaki kesinti ve hıçkırıkları", e: "İyi yay değişimi dinleyicinin yön değişikliğini fark etmemesini sağlar. Kötü değişim ise notalar arası kesinti ve hıçkırık yaratır." },
            { q: "Yay değişiminde hangi uzuvların esnekliği kritiktir?", options: ["Bilek ve sağ el parmakları", "Sadece omuz", "Sol ayak"], a: "Bilek ve sağ el parmakları", e: "Bilek ve parmaklar yay değişimi anında şok emici gibi çalışarak geçişi yumuşatır. Sert bilek = sert ve belirgin değişim." },
            { q: "Aşağı ve yukarı yay işaretleri nota kağıdında neyi belirtir?", options: ["Yayın çekiş yönünü", "Ses şiddetini", "Tempo hızını"], a: "Yayın çekiş yönünü", e: "Down-bow (∏) = frog'dan uca doğru çekiş. Up-bow (V) = uçtan frog'a doğru çekiş. Bu işaretler bowing (yay tekniği) kontrolü sağlar." }
        ]},
    { id: 36, title: "36. String Quartet (Yaylı Dörtlü)", content: "<p>Oda müziğinin en mükemmel formu kabul edilir. İki Keman (1. ve 2.), bir Viyola ve bir Çellodan oluşur. Adeta 4 farklı insan sesinin (Soprano, Alto, Tenor, Bas) kusursuz sohbetidir.</p>", detailedContent: "<p><b>Benzetme:</b> Bu dörtlü bir beyin takımı gibidir. Birinci keman ana fikri sunar, çello temeli atar, ikinci keman ve viyola ise arayı doldurarak fikri savunur. Hiçbir enstrüman diğerini ezmez, kusursuz bir demokrasidir.</p>", questions: [
            { q: "Standart bir Yaylı Dörtlüsünde (String Quartet) hangi çalgılar vardır?", options: ["2 Keman, 1 Viyola, 1 Çello", "1 Keman, 2 Viyola, 1 Kontrbas", "4 Keman"], a: "2 Keman, 1 Viyola, 1 Çello", e: "String Quartet = 1. Keman + 2. Keman + Viyola + Çello. Bu kadro SATB (Soprano, Alto, Tenor, Bas) dengesini mükemmel şekilde yansıtır." },
            { q: "Bu form neyin en mükemmel örneği kabul edilir?", options: ["Oda müziğinin", "Elektronik müziğin", "Sadece cazın"], a: "Oda müziğinin", e: "Yaylı dörtlü, oda müziğinin (chamber music) en saf ve en dengelenmiş formu kabul edilir. Haydn, Mozart ve Beethoven bu formu zirvesine taşımıştır." },
            { q: "Kontrbas neden standart dörtlüde yoktur?", options: ["Çello bas görevini fazlasıyla gördüğü için", "Çok pahalı olduğu için", "Sesi çok tiz olduğu için"], a: "Çello bas görevini fazlasıyla gördüğü için", e: "Çello oda müziği bağlamında yeterli bas derinliği sağlar. Kontrbas orkestra boyutunda gereklidir ama dörtlüde fazla ağır kalır." }
        ]},
    { id: 37, title: "37. Yaylılarda Çift Sesli Akorlar", content: "<p>Üçlü (Triple) veya Dörtlü (Quadruple) akorlardır. Keman köprüsü kavisli olduğu için 4 tele aynı anda basılamaz, yay teller üzerinde yuvarlanarak (arpejlenerek) kırık akor şeklinde çok hızlı çalınır.</p>", detailedContent: "<p><b>Benzetme:</b> Gitarla tüm tellere 'dang' diye aynı anda vurabilirsin ama yaylılarda köprü yuvarlak olduğu için yayla tüm telleri tek hamlede taramak, yuvarlak bir tepeyi hızla tırmanıp inmek gibidir.</p>", questions: [
            { q: "Yaylılarda 4 sese aynı anda tam olarak basılabilir mi?", options: ["Hayır, köprü kavisli olduğu için arpejlenir", "Evet, çok kolaydır", "Sadece kontrbasta basılır"], a: "Hayır, köprü kavisli olduğu için arpejlenir", e: "Köprü kavisli olduğu için yay aynı anda 4 tele temas edemez. Akor çok hızlı arpejlenerek (kırılarak) çalınır." },
            { q: "Akorlar (Chords) yaylılarda genelde nasıl duyulur?", options: ["Hızlıca kırılmış (Rolled) şekilde", "Dümdüz blok halinde", "Sessizce"], a: "Hızlıca kırılmış (Rolled) şekilde", e: "Yaylı akorlar hızlıca alt tellerden üst tellere doğru yuvarlanarak (rolled) çalınır. Tam blok akor sadece piyanoda mümkündür." },
            { q: "Bunun temel fiziksel sebebi nedir?", options: ["Köprünün yuvarlak (kavisli) yapısı", "Tellerin eksik olması", "Yayın kısa olması"], a: "Köprünün yuvarlak (kavisli) yapısı", e: "Köprünün kavisli yapısı yayın tek seferde sadece 1-2 tele temas etmesini sağlar. Bu yüzden 3-4 telli akorlar sıralı çalınır." }
        ]},
    { id: 38, title: "38. Enstrüman Boyutları", content: "<p>Özellikle çocuklar için keman ve çelloların küçük versiyonları yapılır. 1/4, 1/2, 3/4 ve 4/4 (Tam Boy) standart ölçülerdir. Çocuğun kol boyuna göre enstrüman büyütülür.</p>", detailedContent: "<p><b>Benzetme:</b> Bu durum, büyüyen bir çocuğa her sene bir numara büyük ayakkabı almak gibidir. Kolları uzadıkça, enstrümanı tam kavrayabilmesi için doğru boy kemana geçmesi şarttır.</p>", questions: [
            { q: "Yetişkinlerin çaldığı standart tam boy kemana ne ad verilir?", options: ["4/4", "1/2", "3/4"], a: "4/4", e: "4/4 tam boy (full-size) enstrümandır. Çocuk boyları: 1/16, 1/8, 1/4, 1/2, 3/4. Çocuk büyüdükçe boyut artırılır." },
            { q: "Neden küçük boy enstrümanlar vardır?", options: ["Çocukların kol boyuna uyum sağlaması için", "Daha tiz ses çıkarmak için", "Seyahat etmek için"], a: "Çocukların kol boyuna uyum sağlaması için", e: "Küçük çocukların kolları tam boy enstrümanı kavrayamaz. Doğru boyut, doğru teknik gelişimi ve sakatlanma önleme için şarttır." },
            { q: "Yetişkin biri 1/4 keman çalarsa ne olur?", options: ["Parmakları sığmaz ve çalamaz", "Mükemmel çalar", "Daha yüksek ses çıkarır"], a: "Parmakları sığmaz ve çalamaz", e: "1/4 keman çok küçüktür, yetişkin parmakları klavyeye sığmaz ve notalar birbirine karışır. Doğru boyut seçimi kritiktir." }
        ]},
    { id: 39, title: "39. Sforzando (sfz) ve Vurgular", content: "<p>Sforzando, sadece o anki notanın üzerine aniden çok sert, zorlayıcı ve patlayıcı bir yay darbesi vurup hemen ardından sesi yavaşlatmaktır. Dramatik bir şok etkisi yaratır.</p>", detailedContent: "<p><b>Benzetme:</b> Sessizce konuşurken aniden sadece bir kelimeyi tüm gücünle bağırıp sonra tekrar sessizleşmek gibidir. Dinleyiciyi yerinden zıplatır.</p>", questions: [
            { q: "Sforzando (sfz) işareti nasıl çalınır?", options: ["Aniden çok sert ve patlayıcı", "Sürekli yumuşak", "Sadece pizzicato ile"], a: "Aniden çok sert ve patlayıcı", e: "Sforzando (sfz) tek bir notaya uygulanan ani, sert ve patlayıcı vurgudur. Hemen ardından dinamik normal seviyeye döner." },
            { q: "Bu vurgunun amacı nedir?", options: ["Şok ve dramatik etki", "Notaları bağlamak", "Hızlandırmak"], a: "Şok ve dramatik etki", e: "Sforzando dinleyiciyi yerinden zıplatacak dramatik bir şok etkisi yaratır. Beethoven bu tekniği çok sevmiştir." },
            { q: "Yay bu teknikte nasıl kullanılır?", options: ["Hızlı ve çok basınçlı başlar", "Çok yavaş ve hafif", "Havaya atılır"], a: "Hızlı ve çok basınçlı başlar", e: "Sforzando'da yay çok hızlı ve yoğun basınçla tele vurur, anlık patlama yaratır. Ardından basınç normale döner." }
        ]},
    { id: 40, title: "40. Pratik ve Etüt Disiplini", content: "<p>Yaylılar nankör enstrümanlardır. Entonasyonu (doğru sesi) ve yay kas hafızasını korumak için her gün Scales (Diziler) ve Arpej etütleri yapılması şarttır. Bıraktığın an gerilersin.</p>", detailedContent: "<p><b>Benzetme:</b> Yaylı çalmak elit bir sporcu olmak gibidir. Eğer olimpiyat koşucusu 1 hafta antrenman yapmazsa hamlar. Sen de 1 hafta keman çalmazsan parmakların kör haritada kaybolur.</p>", questions: [
            { q: "Yaylı çalgılarda neden günlük pratik (etüt) şarttır?", options: ["Kas hafızasını ve entonasyonu korumak için", "Reçinenin kurumaması için", "Daha fazla ses çıkması için"], a: "Kas hafızasını ve entonasyonu korumak için", e: "Kas hafızasını ve entonasyonu korumak için — bu, söz konusu durumun temel nedenidir/amacıdır." },
            { q: "En temel etüt çalışması nedir?", options: ["Diziler (Scales) ve Arpejler", "Sadece konser parçaları çalmak", "Akort yapmak"], a: "Diziler (Scales) ve Arpejler", e: "Diziler (Scales) ve Arpejler — bu tanım bu kavramı en doğru şekilde açıklar." },
            { q: "Pratik bırakıldığında ilk ne bozulur?", options: ["Doğru notayı basma yeteneği (Entonasyon)", "Yayın rengi", "Tellerin markası"], a: "Doğru notayı basma yeteneği (Entonasyon)", e: "Doğru notayı basma yeteneği (Entonasyon) doğru seçenektir. Yayın rengi ise bu bağlamda uygun değildir." }
        ]}
];
var percussionInstrumentLessons = [
    { id: 1, title: "1. Vurmalı Çalgılara Giriş", content: "<p>Vurmalı çalgılar (Percussion), müziğin en eski enstrüman grubudur. Temelde ikiye ayrılırlar: Belirli bir nota üretenler (Tuned - örn: Ksilofon, Timpani) ve sadece ritmik gürültü/vuruş üretenler (Untuned - örn: Trampet, Bateri).</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Tuned olanları şarkı söyleyen bir koro üyesi gibi, Untuned olanları ise sadece el çırpan veya ayak vuran bir dansçı gibi düşünebilirsin. Biri melodiye, diğeri kalbin atışına odaklanır.</p>", questions: [{ q: "Vurmalılar temelde kaça ayrılır?", options: ["2 (Tuned ve Untuned)", "3", "Sadece Untuned"], a: "2 (Tuned ve Untuned)", e: "Vurmalılar Tuned (nota üreten: timpani, ksilofon) ve Untuned (sadece ritim: trampet, bateri) olarak 2 gruba ayrılır." }, { q: "Belirli bir nota verenlere ne denir?", options: ["Tuned (Akortlu)", "Untuned", "Sessiz"], a: "Tuned (Akortlu)", e: "Tuned (Akortlu) vurmalılar timpani, ksilofon, marimba gibi belirli notalar üretebilen çalgılardır." }, { q: "Trampet hangi gruba girer?", options: ["Untuned", "Tuned", "Yaylı"], a: "Untuned", e: "Trampet (snare drum) belirli bir nota üretmez, sadece ritmik vuruş sesi verir. Bu yüzden Untuned grubundadır." }] },
    { id: 2, title: "2. Baget ve Tokmak Türleri", content: "<p>Vurmalılar genellikle çıplak elle değil, tahta çubuklar (Baget/Sticks) veya uçlarında yün, keçe, iplik sarılı tokmaklarla (Mallet) çalınır. Uçtaki malzemenin sertliği tonun rengini tamamen değiştirir.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Bagetleri boya fırçaları olarak düşün. Tahta uçlu baget sert ve ince çizgiler (keskin ses) çizerken, yünlü tokmak geniş ve yumuşak fırça darbeleri (tok ses) yaratır.</p>", questions: [{ q: "Davul çalınan tahta çubuklara ne ad verilir?", options: ["Baget (Stick)", "Yay", "Tuş"], a: "Baget (Stick)", e: "Baget (drumstick), davul çalmak için kullanılan tahta çubuklardır. Yay yaylı çalgılar, tuş ise piyano için kullanılır." }, { q: "Ucu yün veya keçe sarılı çubuklara ne denir?", options: ["Tokmak (Mallet)", "Baget", "Fırça"], a: "Tokmak (Mallet)", e: "Tokmak (mallet), ucunda yün, keçe veya iplik sarılı olan çubuklardır. Ksilofon, marimba ve timpani için kullanılır." }, { q: "Tokmağın ucundaki malzemenin sertliği neyi değiştirir?", options: ["Tonun rengini ve keskinliğini", "Davulun boyunu", "Ritmin hızını"], a: "Tonun rengini ve keskinliğini", e: "Sert uçlu tokmak parlak ve keskin, yumuşak uçlu tokmak sıcak ve tok ses üretir. Malzeme seçimi ton rengini belirler." }] },
    { id: 3, title: "3. Bateri (Drum Kit) Anatomisi", content: "<p>Modern bateri; Bas Davul (Kick), Trampet (Snare), Hi-Hat, Tom-Tom'lar ve Zillerden (Cymbals) oluşan bir kombo enstrümandır. Bir kişinin tüm orkestranın ritim yükünü tek başına çekmesini sağlar.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Bateri, çok işlevli bir İsviçre çakısı gibidir. Eskiden bir kişinin zilleri, diğerinin trampeti çaldığı orkestra düzenini tek bir koltuğa sığdırır.</p>", questions: [{ q: "Bateri (Drum Kit) temelde neyin birleşimidir?", options: ["Davullar ve zillerin", "Sadece zillerin", "Sadece tahta parçaların"], a: "Davullar ve zillerin", e: "Davullar ve zillerin — bu, söz konusu öğenin temel işlevi/katkısıdır." }, { q: "Baterinin en kalın ses veren davulu hangisidir?", options: ["Bas Davul (Kick)", "Trampet", "Hi-Hat"], a: "Bas Davul (Kick)", e: "Bas Davul (Kick) doğrudur. Trampet ve Hi-Hat bu bağlamda geçerli değildir." }, { q: "Bateri hangi amaçla icat edilmiştir?", options: ["Tek kişinin tüm ritmi çalabilmesi için", "Daha sessiz çalmak için", "Melodi çalmak için"], a: "Tek kişinin tüm ritmi çalabilmesi için", e: "Tek kişinin tüm ritmi çalabilmesi için doğrudur. Daha sessiz çalmak için ve Melodi çalmak için bu bağlamda geçerli değildir." }] },
    { id: 4, title: "4. Trampet (Snare Drum)", content: "<p>Baterinin kalbidir. Altında 'kortel' (snare) adı verilen metal yaylar gerilidir. Üstteki deriye vurulduğunda alt derinin titreşimiyle bu yaylar da titrer ve trampetin o meşhur 'çat' (keskin ve patlayıcı) sesini üretir.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Trampet normal bir davulken, altındaki metal yaylar ona bir enerji içeceği içirmiş gibidir. Sıradan bir 'güm' sesini, askerleri yürütecek kadar keskin bir 'çat' sesine dönüştürür.</p>", questions: [{ q: "Trampetin altındaki metal yaylara ne denir?", options: ["Kortel (Snare)", "Pedal", "Tom"], a: "Kortel (Snare)", e: "Kortel (Snare) bu kavramın doğru karşılığıdır. Pedal ise farklı bir terimdir." }, { q: "Kortel yayı ne işe yarar?", options: ["Keskin ve patlayıcı 'çat' sesi üretmeye", "Sesi tamamen kısmaya", "Sadece süs olarak durur"], a: "Keskin ve patlayıcı 'çat' sesi üretmeye", e: "Keskin ve patlayıcı 'çat' sesi üretmeye — bu, söz konusu öğenin temel işlevi/katkısıdır." }, { q: "Trampet baterideki hangi rolü üstlenir?", options: ["Ritim merkezini (Kalbi)", "En kalın sesi", "Zil sesini"], a: "Ritim merkezini (Kalbi)", e: "Ritim merkezini (Kalbi) doğrudur. En kalın sesi ve Zil sesini bu bağlamda geçerli değildir." }] },
    { id: 5, title: "5. Bas Davul (Kick Drum)", content: "<p>Yere oturan en büyük davuldur. Sağ ayakla kontrol edilen bir pedal yardımıyla çalınır. Müziğin en derin (bas) frekanslarını ve kalp atışını sağlar.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Bir şarkıyı dev bir bina olarak düşünürsek, Bas davul (Kick) o binanın zemini sarsan temel direkleridir. Onun vuruşlarını kulağından çok göğsünde hissedersin.</p>", questions: [{ q: "Bas davul (Kick) nasıl çalınır?", options: ["Ayak pedalıyla", "Elle vurarak", "Bagetle"], a: "Ayak pedalıyla", e: "Ayak pedalıyla — bu teknik/yöntem bu işlem için kullanılan standart yaklaşımdır." }, { q: "Hangi frekans aralığını sağlar?", options: ["En kalın / Bas", "Çok tiz", "Orta"], a: "En kalın / Bas", e: "En kalın / Bas doğrudur. Çok tiz ve Orta bu bağlamda geçerli değildir." }, { q: "Müzikteki hissiyatı neye benzer?", options: ["Kalp atışına ve zemin sarsıntısına", "Kuş cıvıltısına", "Rüzgara"], a: "Kalp atışına ve zemin sarsıntısına", e: "Kalp atışına ve zemin sarsıntısına doğru seçenektir. Kuş cıvıltısına ise bu bağlamda uygun değildir." }] },
    { id: 6, title: "6. Hi-Hat Zilleri ve Pedalı", content: "<p>Üst üste kapanan iki zilden oluşur. Sol ayak pedalıyla kontrol edilir. Pedal basılıyken (kapalı hi-hat) kısa 'çık' sesi verir, pedal bırakıldığında (açık hi-hat) uzun 'tısss' sesi verir.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Hi-hat baterinin nefes alan ağzıdır. Ağız kapalıyken (pedal basılı) harfleri kesik kesik söyler, ağız açıkken (pedal serbest) sesi dışarıya doğru uzatıp bağırır.</p>", questions: [{ q: "Hi-Hat nasıl bir yapıya sahiptir?", options: ["Üst üste kapanan iki zilden oluşur", "Tek bir dev zildir", "Tahta bir bloktur"], a: "Üst üste kapanan iki zilden oluşur", e: "Üst üste kapanan iki zilden oluşur — bu sorunun bağlamında en doğru açıklamadır." }, { q: "Sol ayak pedalı neyi kontrol eder?", options: ["Zillerin açılıp kapanmasını", "Trampetin sesini", "Sadece metronomu"], a: "Zillerin açılıp kapanmasını", e: "Zillerin açılıp kapanmasını — bu, söz konusu öğenin temel işlevi/katkısıdır." }, { q: "Kapalı hi-hat nasıl bir ses verir?", options: ["Kısa ve kesik ('çık')", "Uzun ve yankılı ('tısss')", "Çok kalın ('güm')"], a: "Kısa ve kesik ('çık')", e: "Kısa ve kesik ('çık') — bu sorunun bağlamında en doğru açıklamadır." }] },
    { id: 7, title: "7. Tom-Tom Davulları", content: "<p>Baterinin üst kısmında ve sağında (Floor Tom) duran, kortel yayı olmayan yuvarlak sesli davullardır. Farklı boyutları farklı frekanslar verir ve genellikle bateri ataklarında (Fill) kullanılırlar.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Tom-tom'lar şarkının içindeki aksiyon sahneleridir. Ritim sabit akarken aniden bir enerji patlaması (atak) gerektiğinde tom-tom'lar merdivenden yuvarlanırcasına sırayla çalınır.</p>", questions: [{ q: "Tom-Tom'ların trampetten farkı nedir?", options: ["Altında metal yay (kortel) yoktur", "Ayakla çalınırlar", "Hepsi aynı boydadır"], a: "Altında metal yay (kortel) yoktur", e: "Altında metal yay (kortel) yoktur — bu iki kavram arasındaki en belirgin ve temel farktır." }, { q: "En büyük ve yerde duran tom-tom'a ne ad verilir?", options: ["Floor Tom", "High Tom", "Kick"], a: "Floor Tom", e: "Floor Tom bu kavramın doğru karşılığıdır. High Tom ise farklı bir terimdir." }, { q: "Genellikle müzikte nerede kullanılırlar?", options: ["Atak (Fill) bölümlerinde", "Sabit ritim tutmada", "Sessiz kısımlarda"], a: "Atak (Fill) bölümlerinde", e: "Atak (Fill) bölümlerinde — bu, söz konusu öğenin doğru konumudur/yeridir." }] },
    { id: 8, title: "8. Crash ve Ride Zilleri", content: "<p>Crash zili patlayıcı, güçlü bir vurgu (aksam) yaratmak için; Ride zili ise hi-hat yerine ritmi sabit bir şekilde taşımak ve şarkıyı daha geniş/yüzen bir hisse sokmak için kullanılır.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Ride zili otoyolda sabit hızla giden arabanın lastik sesidir. Crash zili ise o arabanın hedefe ulaştığında patlattığı devasa bir havai fişektir.</p>", questions: [{ q: "Patlayıcı ve güçlü vurgular için hangi zil kullanılır?", options: ["Crash", "Ride", "Hi-Hat"], a: "Crash", e: "Crash doğrudur. Ride ve Hi-Hat bu bağlamda geçerli değildir." }, { q: "Sabit ritim taşımak için genelde hangi zil kullanılır?", options: ["Ride", "Crash", "Splash"], a: "Ride", e: "Ride doğrudur. Crash ve Splash bu bağlamda geçerli değildir." }, { q: "Ride zili çalındığında şarkı nasıl hissettirir?", options: ["Geniş ve yüzen bir his", "Çok kesik ve dar", "Sessiz"], a: "Geniş ve yüzen bir his", e: "Geniş ve yüzen bir his — bu sorunun bağlamında en doğru açıklamadır." }] },
    { id: 9, title: "9. Baget Tutuş Teknikleri (Grip)", content: "<p>İki ana tutuş vardır: Matched Grip (iki el de bageti üstten ve aynı şekilde tutar, modern tekniktir) ve Traditional Grip (sol el bageti alttan, avuç içi yukarı bakacak şekilde kavrar, cazda popülerdir).</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Matched grip direksiyonu iki elle eşit tutmaktır, çok güç verir. Traditional grip ise eski model arabalarda vites değiştirmek gibidir, bilek hareketine özel bir incelik katar.</p>", questions: [{ q: "İki elin de bageti aynı (üstten) tuttuğu teknik hangisidir?", options: ["Matched Grip", "Traditional Grip", "French Grip"], a: "Matched Grip", e: "Matched Grip doğrudur. Traditional Grip ve French Grip bu bağlamda geçerli değildir." }, { q: "Sol elin bageti alttan kavradığı eski teknik hangisidir?", options: ["Traditional Grip", "Matched Grip", "German Grip"], a: "Traditional Grip", e: "Traditional Grip doğrudur. Matched Grip ve German Grip bu bağlamda geçerli değildir." }, { q: "Traditional grip günümüzde en çok hangi türde görülür?", options: ["Caz ve Askeri Bando", "Heavy Metal", "Sadece Pop"], a: "Caz ve Askeri Bando", e: "Caz ve Askeri Bando doğrudur. Heavy Metal ve Sadece Pop bu bağlamda geçerli değildir." }] },
    { id: 10, title: "10. Doğru Oturuş ve Postür", content: "<p>Bateri taburesi (Throne) doğru boya ayarlanmalıdır. Omurga dik olmalı, uyluklar yere paralel veya hafif aşağı eğimli olmalıdır. Yanlış oturuş bel fıtığına ve pedal hızının düşmesine sebep olur.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Baterist, bir makinenin motorudur. Eğer motor (omurga) yamuk oturtulursa, pistonlar (kollar ve bacaklar) sürtünme yapar, çabuk yorulur ve arıza verir.</p>", questions: [{ q: "Bateri taburesinin (Throne) boyu nasıl olmalıdır?", options: ["Uyluklar yere paralel veya hafif eğimli", "Çok alçak, dizler göğse değmeli", "Çok yüksek, ayaklar yere değmemeli"], a: "Uyluklar yere paralel veya hafif eğimli", e: "Uyluklar yere paralel veya hafif eğimli — bu sorunun bağlamında en doğru açıklamadır." }, { q: "Yanlış postür neye yol açar?", options: ["Bel fıtığı ve hız kaybı", "Daha iyi ritim", "Sadece terlemeye"], a: "Bel fıtığı ve hız kaybı", e: "Bel fıtığı ve hız kaybı doğru seçenektir. Daha iyi ritim ise bu bağlamda uygun değildir." }, { q: "Çalarken omurga nasıl olmalıdır?", options: ["Dik ve dengeli", "Sürekli kambur", "Sağa yatık"], a: "Dik ve dengeli", e: "Dik ve dengeli — bu sorunun bağlamında en doğru açıklamadır." }] },
    { id: 11, title: "11. Temel Davul Ritmi (Basic Beat)", content: "<p>Pop ve Rock müziğinin %80'ini oluşturan temel ritim: 1. ve 3. vuruşlarda Bas Davul (Kick), 2. ve 4. vuruşlarda Trampet (Snare), ve tüm vuruşlarda 8'lik notalarla Hi-Hat çalınmasıdır.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Bu ritim insanın yürüyüşü gibidir. Sağ ayak (Kick) yere basar, sol ayak (Snare) yere basar. Hi-hat ise bu yürüyüşe eşlik eden kolların ritmik sallanışıdır.</p>", questions: [{ q: "Temel Rock ritminde 1. ve 3. vuruşlarda ne çalınır?", options: ["Bas Davul (Kick)", "Trampet", "Crash"], a: "Bas Davul (Kick)", e: "Bas Davul (Kick) doğru seçenektir. Trampet ise bu bağlamda uygun değildir." }, { q: "2. ve 4. vuruşlarda hangi davul vurulur?", options: ["Trampet (Snare)", "Bas Davul", "Tom-Tom"], a: "Trampet (Snare)", e: "Trampet (Snare) doğrudur. Bas Davul ve Tom-Tom bu bağlamda geçerli değildir." }, { q: "Sabit sekizlik notalarla arka planı kim doldurur?", options: ["Hi-Hat", "Kick", "Trampet"], a: "Hi-Hat", e: "Hi-Hat — bu kişi/grup söz konusu alanda en önemli isimdir." }] },
    { id: 12, title: "12. Metronom Kullanımı", content: "<p>Metronom, dakikada kaç vuruş (BPM) olduğunu tik-tak sesleriyle belirten zamanlayıcıdır. Vurmalı çalgıcılar (davulcular) orkestranın metronomudur, bu yüzden kusursuz bir iç zamanlamaya sahip olmalıdırlar.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Metronom bir tren rayıdır. Eğer baterist metronomdan (raydan) çıkarsa, vagonlar (gitar, bas, vokal) birbirine girer ve şarkı kaza yapar.</p>", questions: [{ q: "Metronomun görevi nedir?", options: ["Sabit ve kusursuz zamanı (BPM) vermek", "Sesi yükseltmek", "Akort yapmak"], a: "Sabit ve kusursuz zamanı (BPM) vermek", e: "Sabit ve kusursuz zamanı (BPM) vermek — bu tanım bu kavramı en doğru şekilde açıklar." }, { q: "Davulcunun orkestradaki lakabı nedir?", options: ["Orkestranın metronomu/kalp atışı", "Orkestranın sesi", "Hiçbiri"], a: "Orkestranın metronomu/kalp atışı", e: "Orkestranın metronomu/kalp atışı — bu tanım bu kavramı en doğru şekilde açıklar." }, { q: "Metronom ile çalışmak neyi geliştirir?", options: ["İç zamanlama ve ritim kararlılığını", "Sadece kol kasını", "Baget tutuşunu"], a: "İç zamanlama ve ritim kararlılığını", e: "İç zamanlama ve ritim kararlılığını — bu, söz konusu öğenin temel işlevi/katkısıdır." }] },
    { id: 13, title: "13. Ghost Notes (Hayalet Notalar)", content: "<p>Trampet üzerinde çok ama çok hafif, adeta fısıldayarak vurulan notalardır. Ritmik boşlukları doldurarak dümdüz bir ritmi anında sallantılı (groovy) ve akıcı hale getirirler.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Normal vuruşlar büyük taşlardır, ghost notalar ise o taşların arasına dökülen kum taneleridir. Yolu (ritmi) dümdüz, pürüzsüz ve yürümesi keyifli hale getirir.</p>", questions: [{ q: "Çok hafif ve fısıldar gibi vurulan notalara ne denir?", options: ["Ghost Notes (Hayalet Notalar)", "Crash", "Kick"], a: "Ghost Notes (Hayalet Notalar)", e: "Ghost Notes (Hayalet Notalar) bu kavramın doğru karşılığıdır. Crash ise farklı bir terimdir." }, { q: "Ghost notaların amacı nedir?", options: ["Ritme akıcılık (groove) katmak", "Sesi patlatmak", "Zilleri susturmak"], a: "Ritme akıcılık (groove) katmak", e: "Ritme akıcılık (groove) katmak — bu tanım bu kavramı en doğru şekilde açıklar." }, { q: "Bu vuruşların şiddeti nasıldır?", options: ["Çok düşük (piano)", "Çok yüksek (forte)", "Aynı şiddette"], a: "Çok düşük (piano)", e: "Çok düşük (piano) — bu sorunun bağlamında en doğru açıklamadır." }] },
    { id: 14, title: "14. Rudiments: Single ve Double Stroke", content: "<p>Rudimentler, davulun alfabesidir. Single Stroke Roll, ellerin sırayla (Sağ-Sol-Sağ-Sol) vurmasıdır. Double Stroke Roll ise her elin ikişer kez (Sağ-Sağ-Sol-Sol) vurmasıdır.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Single stroke yürümektir (Sağ-Sol). Double stroke ise sekmektir (Sağ ayağında iki kez zıpla, sol ayağında iki kez zıpla). Tüm karmaşık davul atakları bu alfabeden türetilir.</p>", questions: [{ q: "Davulun temel kalıplarına (alfabesine) ne ad verilir?", options: ["Rudimentler", "Akorlar", "Gamlar"], a: "Rudimentler", e: "Rudimentler bu kavramın doğru karşılığıdır. Akorlar ise farklı bir terimdir." }, { q: "Sağ-Sol-Sağ-Sol şeklinde ilerleyen kalıp hangisidir?", options: ["Single Stroke Roll", "Double Stroke Roll", "Paradiddle"], a: "Single Stroke Roll", e: "Single Stroke Roll doğrudur. Double Stroke Roll ve Paradiddle bu bağlamda geçerli değildir." }, { q: "Sağ-Sağ-Sol-Sol şeklinde ilerleyen kalıp hangisidir?", options: ["Double Stroke Roll", "Single Stroke Roll", "Flam"], a: "Double Stroke Roll", e: "Double Stroke Roll doğrudur. Single Stroke Roll ve Flam bu bağlamda geçerli değildir." }] },
    { id: 15, title: "15. Rudiments: Paradiddle", content: "<p>En meşhur rudimenttir. Single ve Double stroke'un birleşimidir: Sağ-Sol-Sağ-Sağ, Sol-Sağ-Sol-Sol (RLRR LRLL). Ellerin klavye veya set üzerinde yön değiştirmesini inanılmaz kolaylaştırır.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Bir labirentte koşarken aniden yön değiştirmek gibidir. Çift vuruşlar (Sağ-Sağ), senin sol elini serbest bırakıp başka bir davula yetişmesi için ona zaman kazandırır.</p>", questions: [{ q: "Paradiddle'ın vuruş kalıbı (sticking) nasıldır?", options: ["Sağ-Sol-Sağ-Sağ / Sol-Sağ-Sol-Sol", "Sürekli Sağ-Sol", "Sadece Sağ"], a: "Sağ-Sol-Sağ-Sağ / Sol-Sağ-Sol-Sol", e: "Sağ-Sol-Sağ-Sağ / Sol-Sağ-Sol-Sol — bu sorunun bağlamında en doğru açıklamadır." }, { q: "Hangi iki rudimentin birleşimidir?", options: ["Single ve Double Stroke", "Flam ve Drag", "Kick ve Snare"], a: "Single ve Double Stroke", e: "Single ve Double Stroke doğrudur. Flam ve Drag ve Kick ve Snare bu bağlamda geçerli değildir." }, { q: "Paradiddle bateriste ne gibi bir avantaj sağlar?", options: ["Set üzerinde yön/el değiştirmeyi kolaylaştırır", "Daha yavaş çalmayı sağlar", "Zilleri parlatır"], a: "Set üzerinde yön/el değiştirmeyi kolaylaştırır", e: "Set üzerinde yön/el değiştirmeyi kolaylaştırır doğru seçenektir. Daha yavaş çalmayı sağlar ise bu bağlamda uygun değildir." }] },
    { id: 16, title: "16. Flam ve Drag Teknikleri", content: "<p>Flam, ana vuruştan sadece milisaniyeler önce diğer bagetle yapılan çok hafif bir 'sürtme/ön vuruş'tur (ta-DA). Drag ise ana vuruştan önce iki hafif vuruş yapmaktır (trr-DA). Sesi kalınlaştırır.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Flam, kelimenin ilk harfini kekeleyerek söylemek gibidir (k-KAPI). Sesi tek bir keskin vuruş olmaktan çıkarıp daha hacimli ve yayvan bir tokat hissiyatına çevirir.</p>", questions: [{ q: "Ana vuruştan milisaniyeler önce yapılan hafif ön vuruşa ne denir?", options: ["Flam", "Kick", "Paradiddle"], a: "Flam", e: "Flam bu kavramın doğru karşılığıdır. Kick ise farklı bir terimdir." }, { q: "Flam vuruşu sese ne katar?", options: ["Hacim ve tokat hissiyatı", "Sessizlik", "Daha ince ton"], a: "Hacim ve tokat hissiyatı", e: "Hacim ve tokat hissiyatı — bu, söz konusu öğenin temel işlevi/katkısıdır." }, { q: "Ön vuruş 1 değil 2 tane (trr-DA) olursa ne ad verilir?", options: ["Drag", "Flam", "Roll"], a: "Drag", e: "Drag bu kavramın doğru karşılığıdır. Flam ise farklı bir terimdir." }] },
    { id: 17, title: "17. Davul Akordu Yapmak (Tuning)", content: "<p>Vurmalıların da akordu vardır. Davulun kenarındaki vidalar (lugs) eşit şekilde sıkılarak derinin (head) gerginliği ayarlanır. Çok gergin deri tiz, gevşek deri pes ses verir.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Davul derisi bir trambolin gibidir. Vidaları ne kadar sıkarsan trambolin o kadar gerginleşir, üstüne atladığında (bagetle vurduğunda) o kadar hızlı ve tiz bir sesle seni yukarı fırlatır.</p>", questions: [{ q: "Davulun tiz ses vermesi için derisine ne yapılmalıdır?", options: ["Vidalar (Lugs) daha çok sıkılıp gerilmelidir", "Vidalar gevşetilmelidir", "Deri delinmelidir"], a: "Vidalar (Lugs) daha çok sıkılıp gerilmelidir", e: "Vidalar (Lugs) daha çok sıkılıp gerilmelidir doğru seçenektir. Vidalar gevşetilmelidir ise bu bağlamda uygun değildir." }, { q: "Vidalar (Lugs) nasıl sıkılmalıdır?", options: ["Çaprazlama ve eşit şekilde", "Sadece bir taraftan", "Tamamen rastgele"], a: "Çaprazlama ve eşit şekilde", e: "Çaprazlama ve eşit şekilde — bu sorunun bağlamında en doğru açıklamadır." }, { q: "Vurmalı çalgılarda akort önemsiz midir?", options: ["Hayır, her davulun bir nota/rezonans frekansı vardır", "Evet, hepsi aynıdır", "Sadece ziller akortlanır"], a: "Hayır, her davulun bir nota/rezonans frekansı vardır", e: "Hayır, her davulun bir nota/rezonans frekansı vardır doğru seçenektir. Evet, hepsi aynıdır ise bu bağlamda uygun değildir." }] },
    { id: 18, title: "18. Susturucular ve Dampening", content: "<p>Davul derisi vurulduktan sonra çok uzun süre çınlar (sustain). Bu çınlamayı kesmek ve daha net, odaklı bir ses elde etmek için derinin üzerine jel, bant veya sünger konulmasına Dampening denir.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Davula vurmak koca bir çana vurmak gibidir. Dampening (Susturucu jel), o çanın titreyen kenarına parmağınla hafifçe dokunup yankıyı anında kesmeye benzer.</p>", questions: [{ q: "Davulun gereksiz çınlamasını kesme işlemine ne ad verilir?", options: ["Dampening (Susturma)", "Tuning (Akort)", "Flam"], a: "Dampening (Susturma)", e: "Dampening (Susturma) bu kavramın doğru karşılığıdır. Tuning (Akort) ise farklı bir terimdir." }, { q: "Dampening için ne kullanılır?", options: ["Moongel, bant veya sünger", "Reçine", "Demir parçası"], a: "Moongel, bant veya sünger", e: "Moongel, bant veya sünger doğru seçenektir. Reçine ise bu bağlamda uygun değildir." }, { q: "Dampening işlemi sesi nasıl değiştirir?", options: ["Daha kısa, net ve odaklı yapar", "Daha çok yankılatır", "Daha tiz yapar"], a: "Daha kısa, net ve odaklı yapar", e: "Daha kısa, net ve odaklı yapar — bu sorunun bağlamında en doğru açıklamadır." }] },
    { id: 19, title: "19. Orkestra Vurmalıları: Timpani", content: "<p>Orkestranın en görkemli vurmalısıdır. Yarım küre şeklinde bakır bir kazanı ve üstünde derisi vardır. 'Tuned' (akortlu) bir çalgıdır; yani A, C, G gibi net notalar basabilir.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Timpani, devasa bir çorba kazanı gibidir. İçindeki boşluk, vurulan notanın orkestranın en arkasından en önüne kadar gürleyerek yayılmasını sağlayan bir volkan krateridir.</p>", questions: [{ q: "Timpani hangi gruba girer?", options: ["Tuned (Nota üreten) vurmalılar", "Untuned", "Ziller"], a: "Tuned (Nota üreten) vurmalılar", e: "Tuned (Nota üreten) vurmalılar doğrudur. Untuned ve Ziller bu bağlamda geçerli değildir." }, { q: "Gövdesi genellikle hangi materyalden yapılır?", options: ["Bakır kazan", "Plastik boru", "Tahta kutu"], a: "Bakır kazan", e: "Bakır kazan doğrudur. Plastik boru ve Tahta kutu bu bağlamda geçerli değildir." }, { q: "Orkestradaki rolü genelde nasıldır?", options: ["Görkemli ve güçlü bas/nota desteği", "Çok tiz sololar", "Sadece sessizlik"], a: "Görkemli ve güçlü bas/nota desteği", e: "Görkemli ve güçlü bas/nota desteği — bu sorunun bağlamında en doğru açıklamadır." }] },
    { id: 20, title: "20. Timpani Akordu ve Pedalları", content: "<p>Modern timpanilerde altta bir ayak pedalı bulunur. Çalarken bu pedala basıldığında, deriyi tutan mekanizma anında gerilir ve timpani şarkı devam ederken bile anında notasını değiştirip tizleşebilir.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Arabadaki gaz pedalı gibidir. Vurmaya devam ederken pedala bastığında, sesin frekansı (devir) anında yukarı doğru ivmelenir ve glissando yapar.</p>", questions: [{ q: "Timpani şarkı esnasında notasını nasıl anında değiştirebilir?", options: ["Ayak pedalı mekanizmasıyla", "Tokmak değiştirerek", "Davulu ters çevirerek"], a: "Ayak pedalı mekanizmasıyla", e: "Ayak pedalı mekanizmasıyla — bu sorunun bağlamında en doğru açıklamadır." }, { q: "Pedala basıldığında deriye ne olur?", options: ["Gerilir ve ses tizleşir", "Gevşer", "Yırtılır"], a: "Gerilir ve ses tizleşir", e: "Gerilir ve ses tizleşir doğru seçenektir. Gevşer ise bu bağlamda uygun değildir." }, { q: "Timpani çalan kişiye ne denir?", options: ["Timpanist", "Gitarist", "Vokalist"], a: "Timpanist", e: "Timpanist bu kavramın doğru karşılığıdır. Gitarist ise farklı bir terimdir." }] },
    { id: 21, title: "21. Ksilofon (Xylophone)", content: "<p>Boyları giderek kısalan tahta çubukların (notaların) yan yana dizilmesiyle oluşur. Sert tokmaklarla çalınır ve çok keskin, kuru, kemik sesi gibi tınlayan 'Tuned' bir enstrümandır.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Çizgi filmlerde bir iskeletin kaburgalarına bagetle vurulduğunda çıkan o komik, kuru ve tıkır tıkır sesin gerçek hayattaki karşılığı Ksilofondur.</p>", questions: [{ q: "Ksilofonun çubukları (notaları) hangi malzemeden yapılır?", options: ["Tahta (Ahşap)", "Metal", "Plastik"], a: "Tahta (Ahşap)", e: "Tahta (Ahşap) doğrudur. Metal ve Plastik bu bağlamda geçerli değildir." }, { q: "Ksilofonun ses karakteri nasıldır?", options: ["Kuru, keskin ve kısa", "Çok uzun yankılı", "Çok pes ve kalın"], a: "Kuru, keskin ve kısa", e: "Kuru, keskin ve kısa — bu, söz konusu kavramın yarattığı karakteristik duygusal etkidir." }, { q: "Hangi gruba aittir?", options: ["Tuned (Akortlu)", "Untuned", "Nefesli"], a: "Tuned (Akortlu)", e: "Tuned (Akortlu) doğrudur. Untuned ve Nefesli bu bağlamda geçerli değildir." }] },
    { id: 22, title: "22. Marimba", content: "<p>Ksilofonun çok daha büyük, tahta çubuklu ve altına 'rezonatör' (metal borular) eklenmiş halidir. Yumuşak yün tokmaklarla çalınır; sesi inanılmaz sıcak, derin ve ahşapsıdır.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Ksilofon küçük ve çığırtkan bir çocuksa, Marimba çok derin ve yumuşak sesle masal anlatan bilge bir büyücü gibidir. Altındaki borular sesi bir mağaradaymış gibi büyütür.</p>", questions: [{ q: "Marimbanın ksilofondan en büyük farkı nedir?", options: ["Daha büyük, yumuşak sesli ve rezonatör borulara sahip olması", "Metalden yapılması", "Pedalı olması"], a: "Daha büyük, yumuşak sesli ve rezonatör borulara sahip olması", e: "Daha büyük, yumuşak sesli ve rezonatör borulara sahip olması — bu iki kavram arasındaki en belirgin ve temel farktır." }, { q: "Marimba çubukları (tuşları) nedendir?", options: ["Tahta (Ahşap)", "Metal", "Cam"], a: "Tahta (Ahşap)", e: "Tahta (Ahşap) — bu, söz konusu durumun temel nedenidir/amacıdır." }, { q: "Nasıl tokmaklarla çalınması tercih edilir?", options: ["Yumuşak yün sarılı tokmaklarla", "Sert plastik bagetlerle", "Demirle"], a: "Yumuşak yün sarılı tokmaklarla", e: "Yumuşak yün sarılı tokmaklarla — bu sorunun bağlamında en doğru açıklamadır." }] },
    { id: 23, title: "23. Glockenspiel ve Vibrafon", content: "<p>Glockenspiel, küçük metal çubuklardan oluşur ve çok tiz, parlak bir zil/peri sesi verir. Vibrafon ise metaldir, altında motorlu dönen pervaneler vardır; bu sayede sese doğal bir vibrato (dalgalanma) katar.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Glockenspiel, bir peri masalında uçuşan sihirli tozların sesidir. Vibrafon ise suyun altında şarkı söylemek gibidir; sesi dalga dalga titreşerek yayılır.</p>", questions: [{ q: "Glockenspiel tuşları hangi materyaldendir?", options: ["Metal", "Tahta", "Plastik"], a: "Metal", e: "Metal doğrudur. Tahta ve Plastik bu bağlamda geçerli değildir." }, { q: "Vibrafon sese o meşhur dalgalanmayı nasıl verir?", options: ["Boruların içindeki elektrikli pervanelerle", "Tahta olmasıyla", "Ayakla sallayarak"], a: "Boruların içindeki elektrikli pervanelerle", e: "Boruların içindeki elektrikli pervanelerle — bu sorunun bağlamında en doğru açıklamadır." }, { q: "Glockenspiel sesi nasıldır?", options: ["Çok tiz ve parlak (peri sesi)", "Çok pes ve kalın", "Davul gibi"], a: "Çok tiz ve parlak (peri sesi)", e: "Çok tiz ve parlak (peri sesi) — bu sorunun bağlamında en doğru açıklamadır." }] },
    { id: 24, title: "24. Orkestra Trampeti ve Bas Davulu", content: "<p>Baterideki versiyonlarından farklı olarak, Orkestra Trampeti çok daha hassastır (dinamik aralığı geniştir). Orkestra Bas Davulu (Gran Cassa) ise devasa boyuttadır ve tokmakla elle vurulur, ayakla değil.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Orkestra bas davulu, bir dağdan kopup düşen dev bir çığ veya patlayan bir top mermisidir. O kadar büyüktür ki vurduğunda tüm salonun havası yer değiştirir.</p>", questions: [{ q: "Orkestra Bas Davulu (Gran Cassa) nasıl çalınır?", options: ["Dev bir tokmakla elde", "Ayak pedalıyla", "Sadece fırçayla"], a: "Dev bir tokmakla elde", e: "Dev bir tokmakla elde — bu teknik/yöntem bu işlem için kullanılan standart yaklaşımdır." }, { q: "Orkestra Trampetinde en çok aranan özellik nedir?", options: ["Hassasiyet ve geniş dinamik aralık", "Sadece çok yüksek ses", "Pedalı olması"], a: "Hassasiyet ve geniş dinamik aralık", e: "Hassasiyet ve geniş dinamik aralık — bu tanım bu kavramı en doğru şekilde açıklar." }, { q: "Orkestra bas davulunun etkisi nedir?", options: ["Gök gürültüsü ve top atışı gibi", "Kuş sesi gibi", "Tiz zil sesi"], a: "Gök gürültüsü ve top atışı gibi", e: "Gök gürültüsü ve top atışı gibi — bu tanım bu kavramı en doğru şekilde açıklar." }] },
    { id: 25, title: "25. Orkestra Zilleri (Crash Cymbals)", content: "<p>Baterideki gibi bir sehpaya sabitlenmiş değillerdir. İki elde tutulan deri kayışlı iki devasa zilin birbirine büyük bir şiddetle çarptırılmasıyla çalınır (A la a). Zirve anlarında kullanılır.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Şimşek çakmasıdır. Orkestra bir fırtınaysa, o fırtınanın en tepe noktasında gökyüzünü aydınlatan o şiddetli şimşek, çarpışan bu iki zildir.</p>", questions: [{ q: "Orkestra (Çarpışan) Zilleri nasıl çalınır?", options: ["İki elde tutularak birbirine çarptırılır", "Bagetle vurulur", "Ayakla basılır"], a: "İki elde tutularak birbirine çarptırılır", e: "İki elde tutularak birbirine çarptırılır — bu teknik/yöntem bu işlem için kullanılan standart yaklaşımdır." }, { q: "Genelde eserin neresinde kullanılır?", options: ["En görkemli zirve (Klimaks) anlarında", "Sessiz başlarken", "Sürekli metronom gibi"], a: "En görkemli zirve (Klimaks) anlarında", e: "En görkemli zirve (Klimaks) anlarında — bu, söz konusu öğenin doğru konumudur/yeridir." }, { q: "Zilleri elde tutmak için ne kullanılır?", options: ["Deri kayışlar", "Tahta sap", "Metal vida"], a: "Deri kayışlar", e: "Deri kayışlar doğru seçenektir. Tahta sap ise bu bağlamda uygun değildir." }] },
    { id: 26, title: "26. Üçgen (Triangle) ve Tef (Tambourine)", content: "<p>Üçgen, metal bir çubukla vurulan ve orkestrayı delebilen tiz bir ses verir. Tef ise yuvarlak bir kasnak etrafındaki küçük zillerden oluşur, vurarak veya sallanarak (roll) çalınır.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Üçgen, 100 kişilik gürültülü bir odayı bile bir saniyede delebilen incecik bir iğne gibidir. Ne kadar kalabalık olursa olsun o ince 'çın' sesini duyarsın.</p>", questions: [{ q: "Üçgen (Triangle) orkestrada neden duyulur?", options: ["Çok tiz ve delici bir frekansa sahip olduğu için", "Çok devasa olduğu için", "Mikrofon takıldığı için"], a: "Çok tiz ve delici bir frekansa sahip olduğu için", e: "Çok tiz ve delici bir frekansa sahip olduğu için — bu, söz konusu durumun temel nedenidir/amacıdır." }, { q: "Tef (Tambourine) sesi nereden gelir?", options: ["Kenarındaki küçük metal zillerden", "İçindeki sudan", "Sadece deriden"], a: "Kenarındaki küçük metal zillerden", e: "Kenarındaki küçük metal zillerden — bu, söz konusu öğenin doğru konumudur/yeridir." }, { q: "Tefi sallayarak kesintisiz ses çıkarmaya ne denir?", options: ["Roll", "Pizzicato", "Kick"], a: "Roll", e: "Roll bu kavramın doğru karşılığıdır. Pizzicato ise farklı bir terimdir." }] },
    { id: 27, title: "27. Gong ve Tam-Tam", content: "<p>Asya kökenli devasa metal disklerdir. Gong ortası kubbeli (Tuned/belirli nota verir) yapıdadır. Tam-Tam ise dümdüzdür ve belirli bir notası olmayan, devasa bir gürültü ve yıkım hissi veren untuned versiyondur.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Tam-Tam'a vurmak bir yanardağı uyandırmak gibidir. Önce tokmağın vuruşunu duyarsın, saniyeler sonra o titreşim metalde büyür, büyür ve tüm salonu yutan karanlık bir dalgaya dönüşür.</p>", questions: [{ q: "Gong ve Tam-Tam arasındaki temel fark nedir?", options: ["Gong nota verir (Tuned), Tam-Tam sadece gürültü (Untuned)", "İkisi de aynıdır", "Gong tahtadır"], a: "Gong nota verir (Tuned), Tam-Tam sadece gürültü (Untuned)", e: "Gong nota verir (Tuned), Tam-Tam sadece gürültü (Untuned) — bu iki kavram arasındaki en belirgin ve temel farktır." }, { q: "Tam-Tam'ın ses yapısı nasıldır?", options: ["Vurduktan sonra büyüyen devasa karanlık dalga", "Anında kesilen kısa ses", "Sadece ince ıslık"], a: "Vurduktan sonra büyüyen devasa karanlık dalga", e: "Vurduktan sonra büyüyen devasa karanlık dalga — bu sorunun bağlamında en doğru açıklamadır." }, { q: "Gong'un ortasındaki yapı nasıldır?", options: ["Kubbeli (Tümsek)", "Tamamen düz", "Delik"], a: "Kubbeli (Tümsek)", e: "Kubbeli (Tümsek) — bu sorunun bağlamında en doğru açıklamadır." }] },
    { id: 28, title: "28. Latin Vurmalıları: Konga (Congas)", content: "<p>Küba kökenli, uzun, fıçı şeklinde ahşap davullardır. Tamamen çıplak elle, parmak uçları ve avuç içiyle vurularak çalınır. Tumba, Conga ve Quinto gibi farklı boyutları vardır.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Konga Latin müziğinin bas gitarıdır. Avuç içiyle ortasına vurduğunda kalın ve boğuk, kenarlarına parmakla şaklattığında (Slap) ise keskin ve dans ettiren o meşhur Latin ritmini üretir.</p>", questions: [{ q: "Konga davulları nasıl çalınır?", options: ["Çıplak elle (Avuç ve parmaklar)", "Bagetle", "Pedalla"], a: "Çıplak elle (Avuç ve parmaklar)", e: "Çıplak elle (Avuç ve parmaklar) — bu teknik/yöntem bu işlem için kullanılan standart yaklaşımdır." }, { q: "Kenarlarına sertçe parmakla vurulan keskin tekniğe ne denir?", options: ["Slap", "Kick", "Roll"], a: "Slap", e: "Slap bu kavramın doğru karşılığıdır. Kick ise farklı bir terimdir." }, { q: "Konga hangi müzik türünün kalbidir?", options: ["Latin / Küba", "Klasik", "Heavy Metal"], a: "Latin / Küba", e: "Latin / Küba doğrudur. Klasik ve Heavy Metal bu bağlamda geçerli değildir." }] },
    { id: 29, title: "29. Bongo ve Timbales", content: "<p>Bongolar diz arasına alınan birbirine bitişik çok küçük iki davuldur (çok tizdir). Timbales ise sığ metal kasnaklı, derisi çok gergin, bagetle çalınan ve salsa müziğini çıldırtan patlayıcı davullardır.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Bongo iki küçük konuşkan kuş gibidir, ritmin üzerinde sürekli gevezelik eder. Timbales ise bir silah gibidir, Latin müziği zirveye çıkarken bagetle kasnağına (Mascara) çat-çat diye vurularak ritmi ateşler.</p>", questions: [{ q: "Bongo davullarının özelliği nedir?", options: ["Küçük, birbirine bitişik ve çok tiz olmaları", "Devasa olmaları", "Ayakla çalınmaları"], a: "Küçük, birbirine bitişik ve çok tiz olmaları", e: "Küçük, birbirine bitişik ve çok tiz olmaları — bu tanım bu kavramı en doğru şekilde açıklar." }, { q: "Timbales gövdesi neden yapılır ve nasıl çalınır?", options: ["Metaldir ve bagetle çalınır", "Ahşaptır ve elle çalınır", "Plastiktir"], a: "Metaldir ve bagetle çalınır", e: "Metaldir ve bagetle çalınır — bu teknik/yöntem bu işlem için kullanılan standart yaklaşımdır." }, { q: "Timbales'in metal kenarına (kasnağına) vurulan tekniğe ne ad verilir?", options: ["Mascara (veya Paila)", "Slur", "Vibrato"], a: "Mascara (veya Paila)", e: "Mascara (veya Paila) bu kavramın doğru karşılığıdır. Slur ise farklı bir terimdir." }] },
    { id: 30, title: "30. Cajon (Kahon)", content: "<p>Peru kökenli, üzerinde oturularak çalınan tahta bir kutudur. Ön kapağının arkasında trampet yayları veya teller gizlidir. Ortasına vurunca Bas (Kick), üst köşelerine vurunca Trampet sesi verir.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Cajon, akustik bir sihirbazdır. Koca bir bateri setini alıp, sırt çantası büyüklüğünde tek bir tahta kutunun içine sıkıştırmışlar gibidir.</p>", questions: [{ q: "Cajon fiziksel olarak neye benzer?", options: ["Tahta bir kutuya", "Yuvarlak kazana", "Uzun bir boruya"], a: "Tahta bir kutuya", e: "Tahta bir kutuya doğru seçenektir. Yuvarlak kazana ise bu bağlamda uygun değildir." }, { q: "Cajon nasıl çalınır?", options: ["Üzerine oturup ön yüzeyine elle vurarak", "Ayakta bagetle", "Yatarak"], a: "Üzerine oturup ön yüzeyine elle vurarak", e: "Üzerine oturup ön yüzeyine elle vurarak — bu teknik/yöntem bu işlem için kullanılan standart yaklaşımdır." }, { q: "Üst köşelerine vurunca baterideki hangi aletin sesini taklit eder?", options: ["Trampet (Snare)", "Bas Davul (Kick)", "Zil"], a: "Trampet (Snare)", e: "Trampet (Snare) doğrudur. Bas Davul (Kick) ve Zil bu bağlamda geçerli değildir." }] },
    { id: 31, title: "31. Djembe (Cembe)", content: "<p>Afrika kökenli, kadeh şeklinde ahşap ve keçi derisinden yapılan davuldur. Elle çalınır. İçi boş yapısı sayesinde inanılmaz güçlü bir bas frekansı ve sivri bir 'slap' sesi vardır.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Djembe, Afrika'nın ilk cep telefonudur. Eskiden köyler arası iletişim kurmak için o kadar gür ve uzağa giden bas frekansı kullanılırdı.</p>", questions: [{ q: "Djembe'nin şekli neye benzer?", options: ["Kadehe", "Kutuya", "Üçgene"], a: "Kadehe", e: "Kadehe doğru seçenektir. Kutuya ise bu bağlamda uygun değildir." }, { q: "Kökeni neresidir?", options: ["Afrika", "Güney Amerika", "Asya"], a: "Afrika", e: "Afrika doğru seçenektir. Güney Amerika ise bu bağlamda uygun değildir." }, { q: "Djembe nasıl bir sese sahiptir?", options: ["Çok güçlü bas ve keskin slap (tiz)", "Sadece ince ses", "Sadece metalik ses"], a: "Çok güçlü bas ve keskin slap (tiz)", e: "Çok güçlü bas ve keskin slap (tiz) — bu sorunun bağlamında en doğru açıklamadır." }] },
    { id: 32, title: "32. Darbuka ve Ortadoğu Ritimleri", content: "<p>Türk ve Ortadoğu müziğinin kalbidir. Metal, bakır veya topraktan yapılır. Parmakların (Düm ve Tek vuruşları) çok kıvrak ve hızlı kullanıldığı, süslemelerle (roll) dolu bir çalım tekniği vardır.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Darbuka, 10 parmağın da aynı anda klavyede dans ettiği bir daktilo gibidir. Ana ritmi tutarken, aradaki boşlukları parmakların seri uçuşlarıyla bir dantel gibi işler.</p>", questions: [{ q: "Darbukadaki temel iki vuruşun adı nedir?", options: ["Düm ve Tek", "Ta ve Ka", "Kick ve Snare"], a: "Düm ve Tek", e: "Düm ve Tek bu kavramın doğru karşılığıdır. Ta ve Ka ise farklı bir terimdir." }, { q: "Darbukanın çalım stili nasıldır?", options: ["Çok kıvrak parmak hareketleri ve süslemeler", "Devasa tokmakla ağır vuruşlar", "Sadece ayakla"], a: "Çok kıvrak parmak hareketleri ve süslemeler", e: "Çok kıvrak parmak hareketleri ve süslemeler — bu sorunun bağlamında en doğru açıklamadır." }, { q: "Hangi coğrafyanın temel vurmalısıdır?", options: ["Türk / Ortadoğu", "İskoçya", "Kuzey Amerika"], a: "Türk / Ortadoğu", e: "Türk / Ortadoğu doğrudur. İskoçya ve Kuzey Amerika bu bağlamda geçerli değildir." }] },
    { id: 33, title: "33. Tabla ve Hint Vurmalıları", content: "<p>Hint klasik müziğinin kalbidir. Bayan (Büyük/Bas) ve Dayan (Küçük/Tiz) isimli iki davuldan oluşur. Derinin ortasındaki siyah leke (Syahi) sayesinde sese inanılmaz bir melodik ton ve kaydırma efekti (meend) katılır.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Tabla sadece ritim tutmaz, konuşur. Avucun içi deride kayarken 'bvuooop' diye çıkardığı o meşhur ses, davulun şarkı söylediğini hissettirir.</p>", questions: [{ q: "Tabla kaç davuldan oluşur?", options: ["İki (Bayan ve Dayan)", "Tek", "Beş"], a: "İki (Bayan ve Dayan)", e: "İki (Bayan ve Dayan) doğru değerdir. Bu müzik teorisinde standart olarak kabul edilen bir sayıdır." }, { q: "Ortasındaki siyah leke (Syahi) ne işe yarar?", options: ["Melodik ton ve ağırlık katar", "Sadece süstür", "Delinmesini önler"], a: "Melodik ton ve ağırlık katar", e: "Melodik ton ve ağırlık katar — bu, söz konusu öğenin temel işlevi/katkısıdır." }, { q: "Hangi müziğin ikonik çalgısıdır?", options: ["Hint (Hindistan)", "Çin", "Avrupa"], a: "Hint (Hindistan)", e: "Hint (Hindistan) doğrudur. Çin ve Avrupa bu bağlamda geçerli değildir." }] },
    { id: 34, title: "34. Clave, Cowbell ve Guiro", content: "<p>Latin müziğinin süsleridir. Clave (Klavé) birbirine vurulan iki sert tahta çubuktur. Cowbell (İnek çanı) metaldir. Guiro ise üzerine tırtıklar açılmış, çubuk sürtülerek ('gırç-gırç') çalınan bir kabaktır.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Clave Latin müziğinin metronomudur, tüm grup o tahta çubukların ritmine uyar. Guiro ise o ritme neşe katan bir cırcır böceği gibidir.</p>", questions: [{ q: "Birbirine vurulan iki sert tahta çubuğa ne denir?", options: ["Clave (Klavé)", "Guiro", "Bongo"], a: "Clave (Klavé)", e: "Clave (Klavé) bu kavramın doğru karşılığıdır. Guiro ise farklı bir terimdir." }, { q: "Tırtıklı yüzeyine çubuk sürtülerek çalınan çalgı nedir?", options: ["Guiro", "Cowbell", "Timpani"], a: "Guiro", e: "Guiro — bu tanım bu kavramı en doğru şekilde açıklar." }, { q: "Cowbell (İnek çanı) hangi materyaldendir?", options: ["Metal", "Tahta", "Deri"], a: "Metal", e: "Metal doğrudur. Tahta ve Deri bu bağlamda geçerli değildir." }] },
    { id: 35, title: "35. Vurmalı Notalarını Okumak (Percussion Clef)", content: "<p>Bateri (Untuned) için Treble veya Bass anahtarı kullanılmaz, yerine dikey iki kalın çizgiden oluşan 'Percussion Clef' (Ritim Anahtarı) kullanılır. Portedeki her çizgi farklı bir davulu (örn: alt boşluk Kick, orta çizgi Snare) temsil eder.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Ritim anahtarındaki porte bir apartmansa, bu sefer katlarda Do-Re-Mi oturmuyor; bodrumda Kick amca, orta katta Snare abla, çatıda ise Hi-hat kuşları oturuyor.</p>", questions: [{ q: "Bateri için hangi nota anahtarı kullanılır?", options: ["Percussion Clef (Ritim Anahtarı)", "Sol Anahtarı", "Fa Anahtarı"], a: "Percussion Clef (Ritim Anahtarı)", e: "Percussion Clef (Ritim Anahtarı) doğrudur. Sol Anahtarı ve Fa Anahtarı bu bağlamda geçerli değildir." }, { q: "Portedeki çizgiler neyi temsil eder?", options: ["Farklı davul ve zilleri", "Piyano tuşlarını", "Kemadaki telleri"], a: "Farklı davul ve zilleri", e: "Farklı davul ve zilleri — bu, söz konusu öğenin temel işlevi/katkısıdır." }, { q: "Genelde en alt çizgi veya boşluk hangi alete yazılır?", options: ["Bas Davul (Kick)", "Zil (Crash)", "Trampet"], a: "Bas Davul (Kick)", e: "Bas Davul (Kick) doğrudur. Zil (Crash) ve Trampet bu bağlamda geçerli değildir." }] },
    { id: 36, title: "36. Çoklu Tokmak Tekniği (4-Mallet Grip)", content: "<p>Marimba ve Ksilofon çalarken her elde 2 tane olmak üzere toplam 4 tokmak tutma tekniğidir. Stevens veya Burton Grip olarak bilinir. Bu sayede sadece tekli melodiler değil, aynı anda tam 4 sesli karmaşık akorlar çalınabilir.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> İki işaret parmağıyla daktilo yazmaktan, tüm parmakları kullanarak piyanoda akor basmaya geçiş yapmak gibidir. Oyunu tamamen değiştirir.</p>", questions: [{ q: "Marimbada akor basabilmek için hangi teknik kullanılır?", options: ["4-Mallet Grip (4 Tokmak Tutuşu)", "Single Stroke", "Flam"], a: "4-Mallet Grip (4 Tokmak Tutuşu)", e: "4-Mallet Grip (4 Tokmak Tutuşu) doğrudur. Single Stroke ve Flam bu bağlamda geçerli değildir." }, { q: "Bu tutuşların en bilinen isimleri nelerdir?", options: ["Stevens veya Burton", "Traditional", "Matched"], a: "Stevens veya Burton", e: "Stevens veya Burton doğru seçenektir. Traditional ise bu bağlamda uygun değildir." }, { q: "Bu teknikle tek seferde kaç ses (akor) basılabilir?", options: ["4", "2", "6"], a: "4", e: "4 doğru değerdir. Bu müzik teorisinde standart olarak kabul edilen bir sayıdır." }] },
    { id: 37, title: "37. Roll Tekniği (Davulda Tramolo)", content: "<p>Davulda sesi kesintisiz bir 'zzzzzz' veya gürleme şeklinde uzatmak için yapılan inanılmaz hızlı vuruş dizisidir. Single stroke roll, Double stroke roll veya zillerde yumuşak mallet roll olarak icra edilebilir.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Zile tokmaklarla roll yapmak, durgun suya ardı ardına küçük taşlar atarak suyun yüzeyini sürekli dalgalı ve titreşimli tutmaktır.</p>", questions: [{ q: "Sesi kesintisiz uzatmak için yapılan hızlı vuruşlara ne denir?", options: ["Roll (Tramolo)", "Pizzicato", "Slap"], a: "Roll (Tramolo)", e: "Roll (Tramolo) bu kavramın doğru karşılığıdır. Pizzicato ise farklı bir terimdir." }, { q: "Zillerde okyanus dalgası gibi büyüyen sesi hangi roll verir?", options: ["Mallet Roll (Tokmaklı roll)", "Kick roll", "Single baget roll"], a: "Mallet Roll (Tokmaklı roll)", e: "Mallet Roll (Tokmaklı roll) doğrudur. Kick roll ve Single baget roll bu bağlamda geçerli değildir." }, { q: "Davulda trampet roll ne hissiyatı verir?", options: ["Sürekli bir 'zzzz' veya askeri gürleme", "Tek bir kesik ses", "Sessizlik"], a: "Sürekli bir 'zzzz' veya askeri gürleme", e: "Sürekli bir 'zzzz' veya askeri gürleme doğru seçenektir. Tek bir kesik ses ise bu bağlamda uygun değildir." }] },
    { id: 38, title: "38. Fırça (Brushes) Kullanımı", content: "<p>Caz davulunda baget yerine, uçlarında tel veya naylon saçaklar bulunan fırçalar kullanılır. Trampet derisine vurmak yerine 'sürtülerek' daireler çizilir (Sweeping). Ses hışırtılı ve inanılmaz yumuşaktır.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Normal baget yere vuran bir çekiçse, fırçalar buzda kayan bir patendir. Ritim, trampet derisinin üzerinde kayan o tatlı kum hışırtısıdır.</p>", questions: [{ q: "Cazda çok yumuşak ve hışırtılı ses için ne kullanılır?", options: ["Fırça (Brushes)", "Kalın baget", "Demir tokmak"], a: "Fırça (Brushes)", e: "Fırça (Brushes) doğru seçenektir. Kalın baget ise bu bağlamda uygun değildir." }, { q: "Fırçaların trampetteki temel çalınma şekli nasıldır?", options: ["Deri üzerinde daireler çizerek sürtmek (Sweeping)", "Sertçe vurup kaçmak", "Kenarına vurmak"], a: "Deri üzerinde daireler çizerek sürtmek (Sweeping)", e: "Deri üzerinde daireler çizerek sürtmek (Sweeping) — bu sorunun bağlamında en doğru açıklamadır." }, { q: "Fırça uçları genelde nedendir?", options: ["Tel veya naylon saçak", "Tahta", "Sünger"], a: "Tel veya naylon saçak", e: "Tel veya naylon saçak — bu, söz konusu durumun temel nedenidir/amacıdır." }] },
    { id: 39, title: "39. Bateri Kaydı Temelleri (Mikrofonlama)", content: "<p>Bateri tek bir alet değil, birçok aletin birleşimi olduğu için kaydı çok zordur. Kick için ayrı, Trampet için ayrı mikrofon konur. Setin genel sesini ve zilleri almak için tepeden Overhead (Tavan) mikrofonları sarkıtılır.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Bateri kaydı büyük bir aile fotoğrafı çekmek gibidir. Hem her bireyin yüzüne özel ışık tutman (yakın mikrofon), hem de aileyi bir bütün olarak gösteren geniş açı kamerayı (overhead) doğru kurman gerekir.</p>", questions: [{ q: "Setin genelini ve zilleri kaydetmek için tepeden sarkan mikrofonlara ne denir?", options: ["Overhead", "Kick Mic", "Snare Mic"], a: "Overhead", e: "Overhead bu kavramın doğru karşılığıdır. Kick Mic ise farklı bir terimdir." }, { q: "Bateri kaydı neden diğer çalgılara göre daha zordur?", options: ["Farklı frekanslarda birçok parçadan oluştuğu için", "Sesi çok az olduğu için", "Elektrikli olduğu için"], a: "Farklı frekanslarda birçok parçadan oluştuğu için", e: "Farklı frekanslarda birçok parçadan oluştuğu için — bu, söz konusu durumun temel nedenidir/amacıdır." }, { q: "Bas davul (Kick) için nasıl mikrofon kullanılır?", options: ["Düşük frekans (bas) alabilen özel mikrofon", "Çok tiz mikrofon", "Kamera mikrofonu"], a: "Düşük frekans (bas) alabilen özel mikrofon", e: "Düşük frekans (bas) alabilen özel mikrofon — bu sorunun bağlamında en doğru açıklamadır." }] },
    { id: 40, title: "40. Pratik ve Egzersiz Disiplini", content: "<p>Vurmalı çalgılar tamamen el-ayak koordinasyonuna ve kas hafızasına dayalıdır. Metronom olmadan yapılan pratik çöptür. Sağ, sol el ve iki ayağın tamamen bağımsızlaşması (Independence) için her gün yavaş tempoda rudiment çalışılmalıdır.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Bateri çalmak 4 farklı beyni aynı anda kullanmak gibidir. Sağ elinle mektup yazarken, sol elinle resim çizip, ayaklarınla bisiklet çevirmeye çalışırsın. Bu koordinasyon ancak çok yavaş bir metronomla inşa edilir.</p>", questions: [{ q: "Davulda kolların ve ayakların birbirinden ayrışmasına ne denir?", options: ["Bağımsızlık (Independence)", "Roll", "Akort"], a: "Bağımsızlık (Independence)", e: "Bağımsızlık (Independence) bu kavramın doğru karşılığıdır. Roll ise farklı bir terimdir." }, { q: "Vurmalı pratiğinin vazgeçilmez aracı nedir?", options: ["Metronom", "Amfi", "Distortion Pedalı"], a: "Metronom", e: "Metronom — bu tanım bu kavramı en doğru şekilde açıklar." }, { q: "Koordinasyon kazanmak için en iyi yöntem nedir?", options: ["Çok yavaş tempoda rudiment çalışmak", "Hemen çok hızlı çalmak", "Pratiği bırakmak"], a: "Çok yavaş tempoda rudiment çalışmak", e: "Çok yavaş tempoda rudiment çalışmak — bu tanım bu kavramı en doğru şekilde açıklar." }] }
];

var windInstrumentLessons = [
    { id: 1, title: "1. Üflemeli Çalgılara Giriş", content: "<p>Üflemeliler temelde ikiye ayrılır: Tahta Üflemeliler (Woodwinds) ve Bakır Üflemeliler (Brass). Sesi nefes ve dudak veya kamış titreşimiyle üretirler.</p>", detailedContent: "<p><b>Benzetme:</b> Tahta üflemeliler rüzgarın ağaç yaprakları arasından esmesi gibi naif, bakır üflemeliler ise fırtına gibi güçlü ve metaliktir.</p>", questions: [
            { q: "Üflemeli çalgılar kaça ayrılır?", options: ["2 (Tahta ve Bakır)", "3", "Sadece Tahta"], a: "2 (Tahta ve Bakır)", e: "2 (Tahta ve Bakır) doğru değerdir. Bu müzik teorisinde standart olarak kabul edilen bir sayıdır." },
            { q: "Sesi nasıl üretirler?", options: ["Nefes ve titreşimle", "Tel çekerek", "Yay sürterek"], a: "Nefes ve titreşimle", e: "Nefes ve titreşimle — bu sorunun bağlamında en doğru açıklamadır." },
            { q: "Hangi grup daha metalik ve gürültülüdür?", options: ["Bakır Üflemeliler (Brass)", "Tahta Üflemeliler (Woodwinds)", "Hiçbiri"], a: "Bakır Üflemeliler (Brass)", e: "Bakır Üflemeliler (Brass) doğrudur. Tahta Üflemeliler (Woodwinds) ve Hiçbiri bu bağlamda geçerli değildir." }
        ]},
    { id: 2, title: "2. Diyafram ve Nefes Desteği", content: "<p>Sıradan akciğer nefesi yerine karın boşluğundaki diyafram kası kullanılarak nefesin basıncı ve süresi kontrol edilir. İyi tonun sırrı diyaframdır.</p>", detailedContent: "<p><b>Benzetme:</b> Diyafram, hava dolu bir balonu yavaşça ve sabit bir basınçla söndüren bir vana gibidir. Göğüs nefesi ise balonu aniden patlatmak gibidir.</p>", questions: [
            { q: "Üflemelilerde nefes kontrolü hangi kasla sağlanır?", options: ["Diyafram", "Pazı", "Boyun kasları"], a: "Diyafram", e: "Diyafram doğrudur. Pazı ve Boyun kasları bu bağlamda geçerli değildir." },
            { q: "İyi bir tonun sırrı nedir?", options: ["Nefes desteği ve sabit hava basıncı", "Çok sert üflemek", "Az nefes almak"], a: "Nefes desteği ve sabit hava basıncı", e: "Nefes desteği ve sabit hava basıncı — bu tanım bu kavramı en doğru şekilde açıklar." },
            { q: "Göğüs nefesi neden tercih edilmez?", options: ["Yetersiz ve kontrolsüz olduğu için", "Çok ses çıkardığı için", "Tonu güzelleştirdiği için"], a: "Yetersiz ve kontrolsüz olduğu için", e: "Yetersiz ve kontrolsüz olduğu için — bu, söz konusu durumun temel nedenidir/amacıdır." }
        ]},
    { id: 3, title: "3. Embouchure (Ağızlık Pozisyonu)", content: "<p>Dudakların, dişlerin ve yüz kaslarının ağızlık veya kamış etrafında aldığı özel pozisyondur. Her enstrümanın kendi embouchure kuralı vardır.</p>", detailedContent: "<p><b>Benzetme:</b> Embouchure, bir su hortumunun ucunu parmağınla sıkarak suyun (sesin) tazyikini ve şeklini ayarlamaktır.</p>", questions: [
            { q: "Embouchure nedir?", options: ["Dudak ve yüz kaslarının ağızlık etrafındaki pozisyonu", "Nefes alma tekniği", "Parmak pozisyonu"], a: "Dudak ve yüz kaslarının ağızlık etrafındaki pozisyonu", e: "Dudak ve yüz kaslarının ağızlık etrafındaki pozisyonu — bu tanım bu kavramı en doğru şekilde açıklar." },
            { q: "Her üflemeli çalgının embouchure tekniği aynı mıdır?", options: ["Hayır, her birinin farklıdır", "Evet, hepsi aynıdır", "Sadece bakırlarda aynıdır"], a: "Hayır, her birinin farklıdır", e: "Hayır, her birinin farklıdır doğru seçenektir. Evet, hepsi aynıdır ise bu bağlamda uygun değildir." },
            { q: "Embouchure neyi şekillendirir?", options: ["Sesin tazyikini ve karakterini", "Sadece notanın ritmini", "Enstrümanın ağırlığını"], a: "Sesin tazyikini ve karakterini", e: "Sesin tazyikini ve karakterini — bu, söz konusu öğenin temel işlevi/katkısıdır." }
        ]},
    { id: 4, title: "4. Flüt Anatomisi", content: "<p>Metalden yapılmasına rağmen tahta üflemelidir (çünkü eskiden tahtaydı). Sesi, havayı keskin bir kenara çarptırarak üretir (kamışsızdır).</p>", detailedContent: "<p><b>Benzetme:</b> Boş bir cam şişenin ağzına doğru üfleyip ıslık sesi çıkartmakla tamamen aynı fiziksel prensiple çalışır.</p>", questions: [
            { q: "Flüt hangi aileye aittir?", options: ["Tahta Üflemeliler (Woodwinds)", "Bakır Üflemeliler (Brass)", "Vurmalılar"], a: "Tahta Üflemeliler (Woodwinds)", e: "Tahta Üflemeliler (Woodwinds) doğrudur. Bakır Üflemeliler (Brass) ve Vurmalılar bu bağlamda geçerli değildir." },
            { q: "Flütte kamış (reed) bulunur mu?", options: ["Hayır, havayı kenara çarptırır", "Evet, tek kamış", "Evet, çift kamış"], a: "Hayır, havayı kenara çarptırır", e: "Hayır, havayı kenara çarptırır doğru seçenektir. Evet, tek kamış ise bu bağlamda uygun değildir." },
            { q: "Flütün ses üretimi neye benzer?", options: ["Şişe ağzına üfleyip ıslık çıkarmaya", "Davula vurmaya", "Gitar teli çekmeye"], a: "Şişe ağzına üfleyip ıslık çıkarmaya", e: "Şişe ağzına üfleyip ıslık çıkarmaya doğru seçenektir. Davula vurmaya ise bu bağlamda uygun değildir." }
        ]},
    { id: 5, title: "5. Klarnet ve Tek Kamış (Single Reed)", content: "<p>Klarnet, ağızlığına bağlanan tek bir tahta kamışın alt dudağa sürtünüp titreşmesiyle ses çıkarır. Sesi oldukça yuvarlak ve sıcaktır.</p>", detailedContent: "<p><b>Benzetme:</b> Kamış, rüzgarda titreyen ince bir yaprak gibidir. Nefesin rüzgar, o yaprağı titreştirerek silindirik gövde içinde sesi büyütür.</p>", questions: [
            { q: "Klarnet sesi nasıl üretir?", options: ["Tek bir kamışın (reed) titreşmesiyle", "Çift kamışla", "Dudak titreşimiyle"], a: "Tek bir kamışın (reed) titreşmesiyle", e: "Tek bir kamışın (reed) titreşmesiyle — bu sorunun bağlamında en doğru açıklamadır." },
            { q: "Klarnetin ses karakteri genelde nasıldır?", options: ["Yuvarlak ve sıcak", "Çok keskin ve metalik", "Sessiz"], a: "Yuvarlak ve sıcak", e: "Yuvarlak ve sıcak — bu, söz konusu kavramın yarattığı karakteristik duygusal etkidir." },
            { q: "Kamış nereye takılır?", options: ["Ağızlığa (Mouthpiece)", "Gövdeye", "Tuşlara"], a: "Ağızlığa (Mouthpiece)", e: "Ağızlığa (Mouthpiece) doğru seçenektir. Gövdeye ise bu bağlamda uygun değildir." }
        ]},
    { id: 6, title: "6. Obua ve Çift Kamış (Double Reed)", content: "<p>Obua'da ağızlık yoktur; birbirine bağlanmış iki ince kamışın (çift kamış) doğrudan dudaklar arasında titreştirilmesiyle çok delici ve nazal bir ses çıkarır.</p>", detailedContent: "<p><b>Benzetme:</b> Obua, orkestranın yılan oynatıcısıdır. Sesi o kadar delici ve odaklıdır ki, tüm orkestra akort yapmak için onun verdiği 'A' (La) notasını referans alır.</p>", questions: [
            { q: "Obua nasıl bir kamış sistemi kullanır?", options: ["Çift Kamış (Double Reed)", "Tek Kamış", "Kamışsız"], a: "Çift Kamış (Double Reed)", e: "Çift Kamış (Double Reed) — bu sorunun bağlamında en doğru açıklamadır." },
            { q: "Orkestra akort yapmak için genelde kimin sesini referans alır?", options: ["Obua", "Flüt", "Tuba"], a: "Obua", e: "Obua — bu kişi/grup söz konusu alanda en önemli isimdir." },
            { q: "Obuanın ses karakteri nasıldır?", options: ["Delici ve nazal (burunsu)", "Çok boğuk", "Sıradan"], a: "Delici ve nazal (burunsu)", e: "Delici ve nazal (burunsu) — bu, söz konusu kavramın yarattığı karakteristik duygusal etkidir." }
        ]},
    { id: 7, title: "7. Saksafon Ailesi", content: "<p>Pirinçten yapılmasına rağmen tek kamış (klarnet gibi) kullandığı için tahta üflemeli sayılır. Soprano, Alto, Tenor ve Bariton saksafon türleri vardır.</p>", detailedContent: "<p><b>Benzetme:</b> Saksafon, tahta üflemelilerin (klarnet) beyni ile bakır üflemelilerin (trompet) kas gücünü birleştiren bir melez canavardır. Cazın kralıdır.</p>", questions: [
            { q: "Saksafon metal olmasına rağmen hangi aileye aittir?", options: ["Tahta Üflemeliler (Woodwinds)", "Bakır Üflemeliler (Brass)", "Vurmalılar"], a: "Tahta Üflemeliler (Woodwinds)", e: "Tahta Üflemeliler (Woodwinds) doğrudur. Bakır Üflemeliler (Brass) ve Vurmalılar bu bağlamda geçerli değildir." },
            { q: "Neden tahta üflemeli sayılır?", options: ["Tek tahta kamış kullandığı için", "Tahtadan boyandığı için", "Sessiz çaldığı için"], a: "Tek tahta kamış kullandığı için", e: "Tek tahta kamış kullandığı için — bu, söz konusu durumun temel nedenidir/amacıdır." },
            { q: "En çok hangi müzik türüyle özdeşleşmiştir?", options: ["Caz", "Klasik", "Barok"], a: "Caz", e: "Caz doğrudur. Klasik ve Barok bu bağlamda geçerli değildir." }
        ]},
    { id: 8, title: "8. Fagot (Bassoon)", content: "<p>Obuanın abisidir. Çift kamışlıdır ve çok uzun bir ahşap borunun ikiye katlanmasıyla oluşur. Tahta üflemelilerin bas/pes seslerini sağlar.</p>", detailedContent: "<p><b>Benzetme:</b> Fagot, orkestranın yaşlı ve biraz komik büyükbabasıdır. Homurdanan, kalın ve karakteristik bir sesi vardır.</p>", questions: [
            { q: "Fagot (Bassoon) hangi kamış türünü kullanır?", options: ["Çift Kamış (Double Reed)", "Tek Kamış", "Kamışsız"], a: "Çift Kamış (Double Reed)", e: "Çift Kamış (Double Reed) doğrudur. Tek Kamış ve Kamışsız bu bağlamda geçerli değildir." },
            { q: "Orkestrada tahta üflemelilerin hangi frekansını sağlar?", options: ["Bas (Pes/Kalın)", "Soprano (Tiz)", "Alto"], a: "Bas (Pes/Kalın)", e: "Bas (Pes/Kalın) doğrudur. Soprano (Tiz) ve Alto bu bağlamda geçerli değildir." },
            { q: "Fagotun gövde yapısı nasıldır?", options: ["İkiye katlanmış uzun ahşap boru", "Düz metal boru", "Kısa plastik boru"], a: "İkiye katlanmış uzun ahşap boru", e: "İkiye katlanmış uzun ahşap boru — bu sorunun bağlamında en doğru açıklamadır." }
        ]},
    { id: 9, title: "9. Trompet ve Bakır Üflemeliler", content: "<p>Bakır üflemelilerde (Brass) kamış yoktur. Ses, müzisyenin dudaklarını metal ağızlığın (mouthpiece) içine bastırıp 'buzz' (vızıltı) yapmasıyla üretilir.</p>", detailedContent: "<p><b>Benzetme:</b> Dudaklarınla motor sesi (brrrr) çıkardığını düşün; bu titreşim, trompetin metal tüplerinde dönerek o görkemli fanfar sesine dönüşür.</p>", questions: [
            { q: "Bakır üflemelilerde sesi ne üretir?", options: ["Dudakların vızıldaması (Buzzing)", "Tahta kamış", "Gövdeye vurmak"], a: "Dudakların vızıldaması (Buzzing)", e: "Dudakların vızıldaması (Buzzing) doğru seçenektir. Tahta kamış ise bu bağlamda uygun değildir." },
            { q: "Trompetin sesi genelde nasıldır?", options: ["Parlak, güçlü ve fanfar", "Çok pes ve boğuk", "Sessiz"], a: "Parlak, güçlü ve fanfar", e: "Parlak, güçlü ve fanfar — bu sorunun bağlamında en doğru açıklamadır." },
            { q: "Brass ailesinde kamış (reed) bulunur mu?", options: ["Hayır", "Evet", "Sadece bazılarında"], a: "Hayır", e: "Hayır. Evet veya Sadece bazılarında bu durumda doğru değildir." }
        ]},
    { id: 10, title: "10. Trombon ve Sürgü (Slide)", content: "<p>Trombon, tuş veya valf yerine 'Sürgü' (Slide) adı verilen uzayıp kısalan bir boru sistemi kullanır. Boruyu uzatmak sesi kalınlaştırır.</p>", detailedContent: "<p><b>Benzetme:</b> Trombon bir teleskop gibidir; kolunu uzattıkça boru uzar ve sesin frekansı pürüzsüzce (glissando yaparak) aşağı doğru kayar.</p>", questions: [
            { q: "Trombon nota değiştirmek için ne kullanır?", options: ["Sürgü (Slide)", "Piston / Valf", "Tuş takımı"], a: "Sürgü (Slide)", e: "Sürgü (Slide) doğru seçenektir. Piston / Valf ise bu bağlamda uygun değildir." },
            { q: "Sürgüyü dışarı doğru uzatmak sese ne yapar?", options: ["Pesleştirir (Kalınlaştırır)", "Tizleştirir (İncelir)", "Sesi keser"], a: "Pesleştirir (Kalınlaştırır)", e: "Pesleştirir (Kalınlaştırır) — bu, söz konusu öğenin temel işlevi/katkısıdır." },
            { q: "Hangi efekti yapmak trombon için çok kolaydır?", options: ["Glissando (Kaydırma)", "Çift ses", "Spiccato"], a: "Glissando (Kaydırma)", e: "Glissando (Kaydırma) doğrudur. Çift ses ve Spiccato bu bağlamda geçerli değildir." }
        ]},
    { id: 11, title: "11. Korno (French Horn)", content: "<p>Kıvrımlı dairesel boruları ve çok geniş bir ağzı (bell) vardır. Sağ el, sesin rengini yumuşatmak için enstrümanın geniş ağzının içine sokularak çalınır.</p>", detailedContent: "<p><b>Benzetme:</b> Korno, bir dağdan diğerine yankılanan avcı borazanıdır. Eli çanın içine sokmak, o sesi gizemli, yuvarlak ve uzaklardan geliyormuş gibi yapar.</p>", questions: [
            { q: "Korno çalarken sağ el nerede durur?", options: ["Çanın (Bell) içinde", "Pistonlarda", "Havada"], a: "Çanın (Bell) içinde", e: "Çanın (Bell) içinde — bu, söz konusu öğenin doğru konumudur/yeridir." },
            { q: "Elin çanın içinde olmasının amacı nedir?", options: ["Sesi yumuşatmak ve tonlamak", "Düşmesini engellemek", "Sesi çok yükseltmek"], a: "Sesi yumuşatmak ve tonlamak", e: "Sesi yumuşatmak ve tonlamak — bu tanım bu kavramı en doğru şekilde açıklar." },
            { q: "Kornonun boruları nasıldır?", options: ["Dairesel ve kıvrımlı", "Dümdüz", "Sürgülü"], a: "Dairesel ve kıvrımlı", e: "Dairesel ve kıvrımlı — bu sorunun bağlamında en doğru açıklamadır." }
        ]},
    { id: 12, title: "12. Tuba ve Euphonium", content: "<p>Tuba, bakır üflemelilerin en devasa ve en kalın (bas) sesli üyesidir. Euphonium ise onun bir boy küçüğü (tenor tuba) gibidir, daha melodiktir.</p>", detailedContent: "<p><b>Benzetme:</b> Tuba, yürüyen bir filin ayak sesleri veya kocaman bir gemi kornası gibidir. Bandoların ve orkestraların ritmik bas temelini oluşturur.</p>", questions: [
            { q: "Bakır üflemelilerin en kalın (bas) sesli üyesi hangisidir?", options: ["Tuba", "Trompet", "Korno"], a: "Tuba", e: "Tuba doğrudur. Trompet ve Korno bu bağlamda geçerli değildir." },
            { q: "Euphonium hangi ses aralığındadır?", options: ["Tenor / Bariton", "Çok Tiz (Soprano)", "Kontrbas"], a: "Tenor / Bariton", e: "Tenor / Bariton doğrudur. Çok Tiz (Soprano) ve Kontrbas bu bağlamda geçerli değildir." },
            { q: "Tuba orkestrada genelde ne iş yapar?", options: ["Bas temeli ve ritmi sağlar", "Melodiyi çalar", "Sadece efekt verir"], a: "Bas temeli ve ritmi sağlar", e: "Bas temeli ve ritmi sağlar doğru seçenektir. Melodiyi çalar ise bu bağlamda uygun değildir." }
        ]},
    { id: 13, title: "13. Transpoze Üflemeliler", content: "<p>Klarnet (Bb), Saksafon (Eb) veya Korno (F) gibi enstrümanlar, notada 'Do (C)' gördüklerinde kendi dillerinde çalarak dışarıya farklı bir nota verirler.</p>", detailedContent: "<p><b>Benzetme:</b> İngilizce bir metni okurken onu anında Türkçe telaffuz etmek gibidir. Orkestratör onlara özel 'kaydırılmış' nota yazmak zorundadır.</p>", questions: [
            { q: "Notada C (Do) okuyup dışarı Bb (Si bemol) sesi veren enstrüman nedir?", options: ["Transpoze Enstrüman", "Atonal Enstrüman", "Bozuk Enstrüman"], a: "Transpoze Enstrüman", e: "Transpoze Enstrüman — bu tanım bu kavramı en doğru şekilde açıklar." },
            { q: "Hangi enstrüman Bb (Si bemol) transpozesidir?", options: ["Klarnet", "Piyano", "Flüt"], a: "Klarnet", e: "Klarnet doğrudur. Piyano ve Flüt bu bağlamda geçerli değildir." },
            { q: "Orkestratör transpoze enstrümanlara notayı nasıl yazar?", options: ["Gerçek sesten kaydırılmış (Transposed) halde", "Piyano gibi", "Hiç yazmaz"], a: "Gerçek sesten kaydırılmış (Transposed) halde", e: "Gerçek sesten kaydırılmış (Transposed) halde — bu sorunun bağlamında en doğru açıklamadır." }
        ]},
    { id: 14, title: "14. Valf ve Piston Sistemleri", content: "<p>Trompet ve Tubalarda notaları değiştirmek için pistonlara basılır. Bu pistonlar, havanın geçtiği borunun uzunluğunu değiştirerek sesi inceltir veya kalınlaştırır.</p>", detailedContent: "<p><b>Benzetme:</b> Pistonlar tren raylarındaki makaslar gibidir; havayı anında daha uzun bir yan yola (farklı boruya) sokarak sesi bir anda kalınlaştırır.</p>", questions: [
            { q: "Trompette nota değiştirmeyi sağlayan mekanizma nedir?", options: ["Valf/Piston", "Sürgü (Slide)", "Yay"], a: "Valf/Piston", e: "Valf/Piston — bu tanım bu kavramı en doğru şekilde açıklar." },
            { q: "Pistona basmak fiziksel olarak ne yapar?", options: ["Havanın geçtiği boru uzunluğunu değiştirir", "Dudakları sıkıştırır", "Ses kutusunu açar"], a: "Havanın geçtiği boru uzunluğunu değiştirir", e: "Havanın geçtiği boru uzunluğunu değiştirir — bu, söz konusu öğenin temel işlevi/katkısıdır." },
            { q: "Boru uzarsa sese ne olur?", options: ["Pesleşir (Kalınlaşır)", "Tizleşir (İncelir)", "Aynı kalır"], a: "Pesleşir (Kalınlaşır)", e: "Pesleşir (Kalınlaşır) doğru seçenektir. Tizleşir (İncelir) ise bu bağlamda uygun değildir." }
        ]},
    { id: 15, title: "15. Doğuşkan Dizisi (Harmonic Series)", content: "<p>Bakır üflemelilerde hiçbir pistona basmadan, sadece dudak basıncını artırıp nefesi hızlandırarak farklı ve daha tiz notalar elde edilebilir. Buna Harmonik Dizi denir.</p>", detailedContent: "<p><b>Benzetme:</b> Bahçe hortumuyla su sıkarken parmağınla ucu daralttıkça suyun daha ileri fışkırması gibidir. Dudakları sıkılaştırdıkça ses oktav atlar.</p>", questions: [
            { q: "Hiç pistona basmadan farklı nota çıkarmayı sağlayan diziye ne denir?", options: ["Doğuşkan/Harmonik Dizi", "Kromatik Dizi", "Pentatonik"], a: "Doğuşkan/Harmonik Dizi", e: "Doğuşkan/Harmonik Dizi bu kavramın doğru karşılığıdır. Kromatik Dizi ise farklı bir terimdir." },
            { q: "Harmoniklerde tiz seslere çıkmak için ne yapılır?", options: ["Dudak gerilir ve hava hızı artırılır", "Çok yavaş üflenir", "Pistona basılır"], a: "Dudak gerilir ve hava hızı artırılır", e: "Dudak gerilir ve hava hızı artırılır doğru seçenektir. Çok yavaş üflenir ise bu bağlamda uygun değildir." },
            { q: "Eski çağlarda trompetler nasıldı?", options: ["Pistonsuzdu, sadece harmonik çalardı", "Tuşluydu", "Sürgülüydü"], a: "Pistonsuzdu, sadece harmonik çalardı", e: "Pistonsuzdu, sadece harmonik çalardı — bu sorunun bağlamında en doğru açıklamadır." }
        ]},
    { id: 16, title: "16. Artikülasyon: Tonguing (Dil Vurma)", content: "<p>Üflemeli çalgılarda notaları birbirinden ayırmak ve net başlatmak için dilin ağızlığa veya damağa vurularak hava akışının anlık kesilmesidir (Te veya Ta hecesi gibi).</p>", detailedContent: "<p><b>Benzetme:</b> Konuşurken kelimeleri net söylemek için dilimizi kullanmamız gibidir. Müzikte de notanın ilk harfini 'Ta' diyerek netleştiririz.</p>", questions: [
            { q: "Notaları net başlatmak için hava akışını dille kesmeye ne denir?", options: ["Tonguing (Dil Vurma)", "Legato", "Slur"], a: "Tonguing (Dil Vurma)", e: "Tonguing (Dil Vurma) bu kavramın doğru karşılığıdır. Legato ise farklı bir terimdir." },
            { q: "Dil vururken genelde hangi hece taklit edilir?", options: ["Ta veya Te", "Ooo", "Aaa"], a: "Ta veya Te", e: "Ta veya Te doğrudur. Ooo ve Aaa bu bağlamda geçerli değildir." },
            { q: "Dil vurulmazsa notalar nasıl duyulur?", options: ["Birbirine yapışık ve bulanık", "Çok kesik", "Daha güçlü"], a: "Birbirine yapışık ve bulanık", e: "Birbirine yapışık ve bulanık — bu, söz konusu kavramın yarattığı karakteristik duygusal etkidir." }
        ]},
    { id: 17, title: "17. Çift ve Üçlü Dil (Double/Triple Tonguing)", content: "<p>Çok hızlı notaları çalarken tek dil ('Ta-Ta-Ta') yetmez. Bunun yerine dilin önü ve arkası sırayla kullanılarak 'Ta-Ka-Ta-Ka' (Çift Dil) heceleri üretilir.</p>", detailedContent: "<p><b>Benzetme:</b> Bisiklette tek ayakla pedal çevirmek yerine iki ayağı birden ritmik olarak kullanmak gibidir, hızı anında iki katına çıkarır.</p>", questions: [
            { q: "Çift dil (Double Tonguing) hangi hecelerle taklit edilir?", options: ["Ta-Ka-Ta-Ka", "Ta-Ta-Ta", "Ooo-Aaa"], a: "Ta-Ka-Ta-Ka", e: "Ta-Ka-Ta-Ka doğrudur. Ta-Ta-Ta ve Ooo-Aaa bu bağlamda geçerli değildir." },
            { q: "Neden çift dil kullanılır?", options: ["Aşırı hızlı pasajları net çalabilmek için", "Sesi yükseltmek için", "Yavaşlamak için"], a: "Aşırı hızlı pasajları net çalabilmek için", e: "Aşırı hızlı pasajları net çalabilmek için — bu, söz konusu durumun temel nedenidir/amacıdır." },
            { q: "Üçlü dil (Triple) hangi hece yapısına benzer?", options: ["Ta-Ta-Ka", "Sadece Ka", "Ti-Ti"], a: "Ta-Ta-Ka", e: "Ta-Ta-Ka doğrudur. Sadece Ka ve Ti-Ti bu bağlamda geçerli değildir." }
        ]},
    { id: 18, title: "18. Slur ve Legato", content: "<p>Nefesli çalgılarda Slur, hava akışını hiç kesmeden ve dil vurmadan (tonguing yapmadan) sadece parmaklarla nota değiştirmektir. Pürüzsüz (Legato) bir bağ oluşturur.</p>", detailedContent: "<p><b>Benzetme:</b> Tek bir uzun nefesle, arada hiç duraksamadan uzun ve melodik bir şiir okumak gibidir.</p>", questions: [
            { q: "Dil vurmadan sadece parmaklarla nota değiştirmeye ne denir?", options: ["Slur / Legato", "Staccato", "Marcato"], a: "Slur / Legato", e: "Slur / Legato bu kavramın doğru karşılığıdır. Staccato ise farklı bir terimdir." },
            { q: "Slur tekniği sese nasıl bir etki katar?", options: ["Çok pürüzsüz ve akıcı (Legato)", "Kısa ve kesik", "Gürültülü"], a: "Çok pürüzsüz ve akıcı (Legato)", e: "Çok pürüzsüz ve akıcı (Legato) — bu, söz konusu kavramın yarattığı karakteristik duygusal etkidir." },
            { q: "Slur yaparken hava akışı nasıldır?", options: ["Kesintisiz ve süreklidir", "Sürekli dille kesilir", "Hiç yoktur"], a: "Kesintisiz ve süreklidir", e: "Kesintisiz ve süreklidir — bu sorunun bağlamında en doğru açıklamadır." }
        ]},
    { id: 19, title: "19. Staccato ve Marcato", content: "<p>Staccato, notaların dil ile (Tonguing) çok kısa, zıplayan ve birbirinden ayrı çalınmasıdır. Marcato ise kısa ama çok daha sert, ağır ve vurgulu çalınmasıdır.</p>", detailedContent: "<p><b>Benzetme:</b> Staccato sıcak kumda zıplamaktır. Marcato ise askeri bir yürüyüşte botları yere çok sert ve kesik vurarak yürümektir.</p>", questions: [
            { q: "Notaları kısa ve zıplayarak çalmaya ne denir?", options: ["Staccato", "Slur", "Glissando"], a: "Staccato", e: "Staccato bu kavramın doğru karşılığıdır. Slur ise farklı bir terimdir." },
            { q: "Marcato'nun staccato'dan farkı nedir?", options: ["Daha sert ve ağır vurgulu olması", "Daha uzun olması", "Dil vurulmaması"], a: "Daha sert ve ağır vurgulu olması", e: "Daha sert ve ağır vurgulu olması — bu iki kavram arasındaki en belirgin ve temel farktır." },
            { q: "Staccato'yu iyi yapmak için ne gerekir?", options: ["Temiz ve hızlı bir dil vurma (Tonguing)", "Çok uzun nefes", "Büyük bir ağızlık"], a: "Temiz ve hızlı bir dil vurma (Tonguing)", e: "Temiz ve hızlı bir dil vurma (Tonguing) doğru seçenektir. Çok uzun nefes ise bu bağlamda uygun değildir." }
        ]},
    { id: 20, title: "20. Üflemelilerde Vibrato", content: "<p>Flüt ve obuada diyafram (nefes) basıncının dalgalandırılmasıyla; saksafonda ise çene/dudak baskısının dalgalandırılmasıyla sese titreşim ve duygu katılmasıdır.</p>", detailedContent: "<p><b>Benzetme:</b> Vibrato, bir opera sanatçısının uzun bir notayı tutarken sesini dalgalandırması gibidir. Şarkıya insan sesi sıcaklığı katar.</p>", questions: [
            { q: "Flütte vibrato genelde nasıl yapılır?", options: ["Diyafram nefesinin dalgalanmasıyla", "Dudağı titretmekle", "Aleti sallamakla"], a: "Diyafram nefesinin dalgalanmasıyla", e: "Diyafram nefesinin dalgalanmasıyla — bu teknik/yöntem bu işlem için kullanılan standart yaklaşımdır." },
            { q: "Saksafonda vibrato nasıl yapılır?", options: ["Çene ve alt dudak hareketleriyle", "Sadece nefesle", "Parmakla"], a: "Çene ve alt dudak hareketleriyle", e: "Çene ve alt dudak hareketleriyle — bu teknik/yöntem bu işlem için kullanılan standart yaklaşımdır." },
            { q: "Vibratonun temel amacı nedir?", options: ["Sese duygu ve sıcaklık katmak", "Sesin tonunu bozmak", "Hızı artırmak"], a: "Sese duygu ve sıcaklık katmak", e: "Sese duygu ve sıcaklık katmak — bu tanım bu kavramı en doğru şekilde açıklar." }
        ]},
    { id: 21, title: "21. Glissando (Kaydırma)", content: "<p>Bir notadan diğerine arada hiç kopukluk olmadan, pürüzsüzce kayarak geçmektir. Klarnette parmakları sıyırarak, trombonda ise sürgüyü çekerek yapılır.</p>", detailedContent: "<p><b>Benzetme:</b> Glissando, bir kaydıraktan aşağı kaymak gibidir. Merdiven (notalar) basamak basamak inilmez, tek bir sürtünmeyle pürüzsüzce akılır.</p>", questions: [
            { q: "Pürüzsüzce nota kaydırmaya ne denir?", options: ["Glissando", "Staccato", "Tremolo"], a: "Glissando", e: "Glissando bu kavramın doğru karşılığıdır. Staccato ise farklı bir terimdir." },
            { q: "En meşhur ve kolay glissando hangi çalgıda yapılır?", options: ["Trombon", "Flüt", "Piyano"], a: "Trombon", e: "Trombon doğrudur. Flüt ve Piyano bu bağlamda geçerli değildir." },
            { q: "Gershwin'in Rhapsody in Blue eseri hangi enstrümanın glissandosuyla başlar?", options: ["Klarnet", "Korno", "Fagot"], a: "Klarnet", e: "Klarnet doğrudur. Korno ve Fagot bu bağlamda geçerli değildir." }
        ]},
    { id: 22, title: "22. Mute (Susturucu) Kullanımı", content: "<p>Özellikle trompet ve trombonda, aletin çan (bell) kısmına takılan huni şeklindeki aparatla sesin kısılması ve renginin cızırtılı/metalik yapılmasıdır (Straight, Harmon, Cup mute vs).</p>", detailedContent: "<p><b>Benzetme:</b> Mute, bir megafonun ucuna sünger tıkamak gibidir. Caz müziğindeki o meşhur 'konuşan' veya 'vızıldayan' trompet sesinin sırrı budur.</p>", questions: [
            { q: "Trompette sesi kısmak ve rengini değiştirmek için ne kullanılır?", options: ["Mute (Susturucu)", "Reçine", "Yeni ağızlık"], a: "Mute (Susturucu)", e: "Mute (Susturucu) doğru seçenektir. Reçine ise bu bağlamda uygun değildir." },
            { q: "Mute nereye takılır?", options: ["Çan (Bell) kısmına", "Ağızlığa", "Pistonlara"], a: "Çan (Bell) kısmına", e: "Çan (Bell) kısmına doğru seçenektir. Ağızlığa ise bu bağlamda uygun değildir." },
            { q: "Cazda çok kullanılan 'vızıldayan' sesi genelde hangi mute verir?", options: ["Harmon Mute", "Straight", "Hiçbiri"], a: "Harmon Mute", e: "Harmon Mute doğrudur. Straight ve Hiçbiri bu bağlamda geçerli değildir." }
        ]},
    { id: 23, title: "23. Nefeslilerde Dinamikler", content: "<p>Üflemeli çalgılarda sesi kısmak (Piano) veya açmak (Forte) sadece hava miktarını değiştirmekle olmaz; dudak (embouchure) dengesi de aynı oranda korunmalıdır, yoksa entonasyon bozulur.</p>", detailedContent: "<p><b>Benzetme:</b> Sesi kısmak için havayı azaltırsan araba stop edebilir (ton bozulur). Havayı azaltırken dudakları sıkıp hava akışını dar bir hortumdan fışkırtman gerekir ki kalite düşmesin.</p>", questions: [
            { q: "Sesi kısarken (Piano) entonasyonun bozulmaması için ne yapılmalıdır?", options: ["Dudak dengesi (Embouchure) korunmalıdır", "Nefes tamamen kesilmelidir", "Sadece pistonlara basılmalıdır"], a: "Dudak dengesi (Embouchure) korunmalıdır", e: "Dudak dengesi (Embouchure) korunmalıdır doğru seçenektir. Nefes tamamen kesilmelidir ise bu bağlamda uygun değildir." },
            { q: "Forte (Güçlü) çalmak ne gerektirir?", options: ["Büyük miktarda destekli hava", "Zayıf nefes", "İnce dudaklar"], a: "Büyük miktarda destekli hava", e: "Büyük miktarda destekli hava doğru seçenektir. Zayıf nefes ise bu bağlamda uygun değildir." },
            { q: "Nefes dengesi kaybolursa ne olur?", options: ["Nota (Entonasyon) pesleşir veya çatlak çıkar", "Daha iyi ses gelir", "Enstrüman kırılır"], a: "Nota (Entonasyon) pesleşir veya çatlak çıkar", e: "Nota (Entonasyon) pesleşir veya çatlak çıkar doğru seçenektir. Daha iyi ses gelir ise bu bağlamda uygun değildir." }
        ]},
    { id: 24, title: "24. Çapraz Parmaklama (Cross Fingering)", content: "<p>Tahta üflemelilerde (flüt, obua, saksafon vb.) standart tuş kombinasyonlarının dışında, bazı deliklerin atlanarak farklı alternatif tuşlarla aynı veya kromatik notaların çıkarılmasıdır.</p>", detailedContent: "<p><b>Benzetme:</b> Bir kelimeyi yazarken klavyedeki sağ el yerine sol elle yazmaya çalışmak gibi, aynı sonuca ulaşan alternatif ve bazen pratik olan bir yoldur.</p>", questions: [
            { q: "Alternatif delik/tuş kombinasyonları kullanmaya ne denir?", options: ["Çapraz Parmaklama (Cross Fingering)", "Slur", "Glissando"], a: "Çapraz Parmaklama (Cross Fingering)", e: "Çapraz Parmaklama (Cross Fingering) bu kavramın doğru karşılığıdır. Slur ise farklı bir terimdir." },
            { q: "Neden çapraz parmaklama yapılır?", options: ["Hızlı pasajlarda kolaylık veya kromatik sesler için", "Daha çok ses çıkarmak için", "Enstrüman bozuk olduğu için"], a: "Hızlı pasajlarda kolaylık veya kromatik sesler için", e: "Hızlı pasajlarda kolaylık veya kromatik sesler için — bu, söz konusu durumun temel nedenidir/amacıdır." },
            { q: "Bu teknik hangi aileye özgüdür?", options: ["Tahta Üflemeliler", "Vurmalılar", "Yaylılar"], a: "Tahta Üflemeliler", e: "Tahta Üflemeliler doğrudur. Vurmalılar ve Yaylılar bu bağlamda geçerli değildir." }
        ]},
    { id: 25, title: "25. Overblowing (Oktav Atlama)", content: "<p>Nefesli bir çalgıya çok daha hızlı, basınçlı hava gönderip dudakları sıkarak, parmakları değiştirmeden sesin bir oktav veya harmonik kadar yukarı (tize) sıçramasını sağlamaktır.</p>", detailedContent: "<p><b>Benzetme:</b> Islık çalarken dudaklarını biraz daha gerip daha hızlı üflediğinde sesin aniden incelmesi (çatlaması) gibidir. Üflemelilerde bu bilinçli yapılır.</p>", questions: [
            { q: "Parmakları değiştirmeden sadece nefes basıncıyla tiz sese çıkmaya ne denir?", options: ["Overblowing", "Mute", "Vibrato"], a: "Overblowing", e: "Overblowing bu kavramın doğru karşılığıdır. Mute ise farklı bir terimdir." },
            { q: "Overblowing için ne gereklidir?", options: ["Daha hızlı hava ve gergin dudak", "Çok yavaş nefes", "Büyük tuşlar"], a: "Daha hızlı hava ve gergin dudak", e: "Daha hızlı hava ve gergin dudak doğru seçenektir. Çok yavaş nefes ise bu bağlamda uygun değildir." },
            { q: "Overblowing sese ne yapar?", options: ["Oktav veya harmonik atlatır", "Pesleştirir", "Susturur"], a: "Oktav veya harmonik atlatır", e: "Oktav veya harmonik atlatır — bu, söz konusu öğenin temel işlevi/katkısıdır." }
        ]},
    { id: 26, title: "26. Growling (Hırlama Efekti)", content: "<p>Saksafon ve klarnet gibi çalgılarda, notayı üflerken aynı anda boğazdan hırıltılı bir ses çıkararak veya şarkı söyleyerek enstrümanın sesini yırtıcı ve kirli hale getirmektir.</p>", detailedContent: "<p><b>Benzetme:</b> Normal bir araba egzozuna modifiye yapıp motorun homurdanmasını (growl) sağlamak gibidir. Caz ve Rock'n Roll sololarının vazgeçilmezidir.</p>", questions: [
            { q: "Üflerken boğazdan hırıltı yaparak sesi kirletmeye ne denir?", options: ["Growling", "Slur", "Trill"], a: "Growling", e: "Growling bu kavramın doğru karşılığıdır. Slur ise farklı bir terimdir." },
            { q: "Growling en çok hangi çalgıda popülerdir?", options: ["Saksafon", "Flüt", "Keman"], a: "Saksafon", e: "Saksafon doğrudur. Flüt ve Keman bu bağlamda geçerli değildir." },
            { q: "Nasıl bir his yaratır?", options: ["Yırtıcı, kirli ve rock/caz hissi", "Çok yumuşak ve klasik", "Ninni gibi"], a: "Yırtıcı, kirli ve rock/caz hissi", e: "Yırtıcı, kirli ve rock/caz hissi — bu sorunun bağlamında en doğru açıklamadır." }
        ]},
    { id: 27, title: "27. Flutter Tonguing", content: "<p>Dili damağa dayayıp 'rrrrrr' diyerek titretirken aynı anda enstrümanı üflemektir. Vızıltılı, makineli tüfek gibi veya böcek uçuşu gibi çok özel bir efekt yaratır.</p>", detailedContent: "<p><b>Benzetme:</b> İspanyolca veya İtalyanca'daki 'R' harfini yuvarlayarak söylemek gibidir. Flütte yapıldığında bir arı sürüsünün hücum etmesi gibi duyulur.</p>", questions: [
            { q: "Dili 'rrrr' şeklinde titreterek üflemeye ne denir?", options: ["Flutter Tonguing", "Double Tonguing", "Growling"], a: "Flutter Tonguing", e: "Flutter Tonguing bu kavramın doğru karşılığıdır. Double Tonguing ise farklı bir terimdir." },
            { q: "Flutter Tonguing nasıl bir ses çıkarır?", options: ["Vızıltılı ve makineli tüfek gibi", "Düz ve akıcı", "Sessiz"], a: "Vızıltılı ve makineli tüfek gibi", e: "Vızıltılı ve makineli tüfek gibi — bu sorunun bağlamında en doğru açıklamadır." },
            { q: "Hangi aletlerde çok etkilidir?", options: ["Flüt ve Trompet", "Piyano", "Çello"], a: "Flüt ve Trompet", e: "Flüt ve Trompet doğrudur. Piyano ve Çello bu bağlamda geçerli değildir." }
        ]},
    { id: 28, title: "28. Çalgı Bakımı ve Temizliği", content: "<p>Nefeslilerin içi çalarken tükürük ve nemle dolar. Her çalımdan sonra içinden özel temizlik bezi (swab) geçirilerek kurutulmazsa küflenir, pedler (tuş yastıkları) çürür ve ton kaybolur.</p>", detailedContent: "<p><b>Benzetme:</b> Duş aldıktan sonra kurulanmamak gibidir. Nem içeride kalırsa enstrüman hastalanır (küflenir), valfler paslanır ve bir daha düzgün ses çıkarmaz.</p>", questions: [
            { q: "Nefesli çalgılar çalındıktan sonra ilk ne yapılmalıdır?", options: ["İçi özel bezle (swab) kurutulmalıdır", "Suyla yıkanmalıdır", "Hemen kutuya atılmalıdır"], a: "İçi özel bezle (swab) kurutulmalıdır", e: "İçi özel bezle (swab) kurutulmalıdır doğru seçenektir. Suyla yıkanmalıdır ise bu bağlamda uygun değildir." },
            { q: "İçeride nem kalırsa ne olur?", options: ["Küflenme, pas ve pedlerin (tuş yastıklarının) çürümesi", "Daha güzel ses vermesi", "Ağırlığının artması"], a: "Küflenme, pas ve pedlerin (tuş yastıklarının) çürümesi", e: "Küflenme, pas ve pedlerin (tuş yastıklarının) çürümesi doğru seçenektir. Daha güzel ses vermesi ise bu bağlamda uygun değildir." },
            { q: "Temizlik bezi ne işe yarar?", options: ["Tükürük ve nemi siler", "Dışını parlatır", "Akort yapar"], a: "Tükürük ve nemi siler", e: "Tükürük ve nemi siler — bu, söz konusu öğenin temel işlevi/katkısıdır." }
        ]},
    { id: 29, title: "29. Kamış (Reed) Seçimi ve Bakımı", content: "<p>Klarnet ve Saksafon kamışları ince bir tahtadır (bambu). Çalmadan önce ağızda ıslatılmalı (nemlendirilmeli) ve çalımdan sonra kurumaması veya kırılmaması için özel koruyucu kılıfa konmalıdır.</p>", detailedContent: "<p><b>Benzetme:</b> Kamış, enstrümanın ses telleridir. Çok kuruysa çatlar ve iğrenç bir cızırtı verir, bu yüzden çalmadan önce hafifçe tükürükle canlandırılması gerekir.</p>", questions: [
            { q: "Kamış (Reed) çalmadan önce ne yapılmalıdır?", options: ["Ağızda hafifçe ıslatılmalıdır (nemlendirilmeli)", "Zımparalanmalıdır", "Kurulmalıdır"], a: "Ağızda hafifçe ıslatılmalıdır (nemlendirilmeli)", e: "Ağızda hafifçe ıslatılmalıdır (nemlendirilmeli) doğru seçenektir. Zımparalanmalıdır ise bu bağlamda uygun değildir." },
            { q: "Kuru bir kamışla çalarsan ne olur?", options: ["Çatlar ve cızırtılı (kötü) ses verir", "Daha iyi ses çıkarır", "Hiçbir şey olmaz"], a: "Çatlar ve cızırtılı (kötü) ses verir", e: "Çatlar ve cızırtılı (kötü) ses verir doğru seçenektir. Daha iyi ses çıkarır ise bu bağlamda uygun değildir." },
            { q: "Çalım bittiğinde kamış nereye konur?", options: ["Özel koruyucu kılıfına", "Cebine", "Enstrümanın içinde bırakılır"], a: "Özel koruyucu kılıfına", e: "Özel koruyucu kılıfına doğru seçenektir. Cebine ise bu bağlamda uygun değildir." }
        ]},
    { id: 30, title: "30. Entonasyon Sorunları", content: "<p>Üflemelilerde hava sıcaklığı entonasyonu bozar. Sıcak havada enstrüman genleştiği için ses tizleşir, soğukta pesleşir. Dudak yorulması da akordu anında aşağı çeker.</p>", detailedContent: "<p><b>Benzetme:</b> Nefesli aletler termometre gibidir. Soğuk bir kış günü açık hava konserinde flüt çalarsan tüm sesler pes (kalın) çıkacaktır, bu yüzden ağızlığı hafifçe içeri iterek (kısaltarak) akort etmen gerekir.</p>", questions: [
            { q: "Sıcak havada nefesli bir çalgının sesine ne olur?", options: ["Tizleşir (İncelir)", "Pesleşir (Kalınlaşır)", "Değişmez"], a: "Tizleşir (İncelir)", e: "Tizleşir (İncelir) doğru seçenektir. Pesleşir (Kalınlaşır) ise bu bağlamda uygun değildir." },
            { q: "Dudakların yorulması neye yol açar?", options: ["Entonasyonun (akordun) pesleşmesine", "Hızlanmaya", "Daha net sese"], a: "Entonasyonun (akordun) pesleşmesine", e: "Entonasyonun (akordun) pesleşmesine doğru seçenektir. Hızlanmaya ise bu bağlamda uygun değildir." },
            { q: "Üflemelilerde genel akort nasıl yapılır?", options: ["Ağızlık veya gövde parçaları itilip çekilerek (uzunluk ayarı)", "Burgu çevirerek", "Yay gererek"], a: "Ağızlık veya gövde parçaları itilip çekilerek (uzunluk ayarı)", e: "Ağızlık veya gövde parçaları itilip çekilerek (uzunluk ayarı) — bu teknik/yöntem bu işlem için kullanılan standart yaklaşımdır." }
        ]},
    { id: 31, title: "31. Orkestrada Tahta Üflemelilerin Rolü", content: "<p>Orkestranın renk paletidirler. Flüt kuşlar gibi uçuşan melodileri, Obua dramatik ve hüzünlü temaları, Klarnet akıcı geçişleri, Fagot ise ritmik ve komik basları üstlenir.</p>", detailedContent: "<p><b>Benzetme:</b> Eğer orkestra bir doğa manzarasıysa; yaylılar arka plandaki uçsuz bucaksız deniz, tahta üflemeliler ise o denizin üstünde uçan rengarenk egzotik kuşlardır.</p>", questions: [
            { q: "Tahta üflemeliler orkestrada genelde ne katar?", options: ["Renk, doğa hissiyatı ve solo melodiler", "Sadece kaba gürültü", "Sadece ritim"], a: "Renk, doğa hissiyatı ve solo melodiler", e: "Renk, doğa hissiyatı ve solo melodiler — bu, söz konusu öğenin temel işlevi/katkısıdır." },
            { q: "Hüzünlü, dramatik ve nazal orkestra soloları genelde kimindir?", options: ["Obua", "Tuba", "Bateri"], a: "Obua", e: "Obua — bu kişi/grup söz konusu alanda en önemli isimdir." },
            { q: "Fagotun orkestradaki temel rolü nedir?", options: ["Tahta üflemelilerin bas/pes altyapısını kurmak", "En tiz sesi çıkarmak", "Vurmalıları susturmak"], a: "Tahta üflemelilerin bas/pes altyapısını kurmak", e: "Tahta üflemelilerin bas/pes altyapısını kurmak — bu tanım bu kavramı en doğru şekilde açıklar." }
        ]},
    { id: 32, title: "32. Orkestrada Bakır Üflemelilerin Rolü", content: "<p>Bakır üflemeliler orkestranın kas gücü ve zirvesidir. Epik savaş sahneleri, kahramanlık temaları (fanfar) ve orkestranın en gürültülü (Tutti) kısımlarında ana gücü onlar sağlar.</p>", detailedContent: "<p><b>Benzetme:</b> Bir filmdeki süper kahraman ekranda belirdiğinde veya devasa bir ordu savaşa koşarken duyduğun o tüyler ürperten güçlü ses trompet ve kornoların sesidir.</p>", questions: [
            { q: "Bakır üflemeliler orkestraya ne katar?", options: ["Güç, epik hissiyat ve hacim", "Sessizlik ve gizem", "Sadece ritim"], a: "Güç, epik hissiyat ve hacim", e: "Güç, epik hissiyat ve hacim — bu, söz konusu öğenin temel işlevi/katkısıdır." },
            { q: "Kahramanlık ve savaş temalarında başrol kimindir?", options: ["Trompet ve Korno", "Flüt", "Piyano"], a: "Trompet ve Korno", e: "Trompet ve Korno — bu kişi/grup söz konusu alanda en önemli isimdir." },
            { q: "Orkestranın en gürültülü anını hangi aile belirler?", options: ["Bakır Üflemeliler (Brass)", "Tahta Üflemeliler", "Yaylılar"], a: "Bakır Üflemeliler (Brass)", e: "Bakır Üflemeliler (Brass) doğrudur. Tahta Üflemeliler ve Yaylılar bu bağlamda geçerli değildir." }
        ]},
    { id: 33, title: "33. Caz Müziğinde Nefesliler", content: "<p>Saksafon ve Trompet caz müziğinin ikonlarıdır. Doğaçlama (improvisation) ve insan sesi gibi esnek ifadeler kullanmak caz nefeslilerinin en büyük özelliğidir.</p>", detailedContent: "<p><b>Benzetme:</b> Cazda nota kağıdı sadece bir haritadır; saksafoncu o haritadaki yolu kendi ruh haline göre, ağlayarak veya bağırarak değiştirerek (doğaçlama) yürür.</p>", questions: [
            { q: "Caz müziğinin iki ikonik nefesli çalgısı hangileridir?", options: ["Saksafon ve Trompet", "Fagot ve Obua", "Flüt ve Korno"], a: "Saksafon ve Trompet", e: "Saksafon ve Trompet doğrudur. Fagot ve Obua ve Flüt ve Korno bu bağlamda geçerli değildir." },
            { q: "Cazda müzisyen notaları nasıl çalar?", options: ["Doğaçlama (Improvisation) ve serbest ifadeyle", "Kağıttaki gibi robotik", "Sadece staccato ile"], a: "Doğaçlama (Improvisation) ve serbest ifadeyle", e: "Doğaçlama (Improvisation) ve serbest ifadeyle — bu sorunun bağlamında en doğru açıklamadır." },
            { q: "Caz trompeti sese hangi karakteri katmayı sever?", options: ["İnsan sesi gibi konuşan/ağlayan", "Kilise orgu gibi düz", "Elektronik"], a: "İnsan sesi gibi konuşan/ağlayan", e: "İnsan sesi gibi konuşan/ağlayan doğrudur. Kilise orgu gibi düz ve Elektronik bu bağlamda geçerli değildir." }
        ]},
    { id: 34, title: "34. Multiphonics (Çok Seslilik)", content: "<p>Tek nota çalan üflemeli bir çalgıda özel parmak kombinasyonları ve farklı bir nefes tekniği kullanılarak aynı anda 2 veya 3 farklı notanın gıcırtılı bir şekilde çıkarılmasıdır. Avangart tekniktir.</p>", detailedContent: "<p><b>Benzetme:</b> Normalde sadece düz bir çizgi çizen kalemi, açısını değiştirerek aynı anda üç tane çizik atacak şekilde kullanmaktır. Ses büyüleyici ama biraz rahatsız edicidir.</p>", questions: [
            { q: "Üflemelide aynı anda birden fazla ses çıkarmaya ne denir?", options: ["Multiphonics", "Overblowing", "Slur"], a: "Multiphonics", e: "Multiphonics bu kavramın doğru karşılığıdır. Overblowing ise farklı bir terimdir." },
            { q: "Multiphonics sesi nasıldır?", options: ["Gıcırtılı, kompleks ve avangart", "Çok temiz ve net", "Sadece tek bir kalın ses"], a: "Gıcırtılı, kompleks ve avangart", e: "Gıcırtılı, kompleks ve avangart — bu sorunun bağlamında en doğru açıklamadır." },
            { q: "Bu teknik genelde hangi müzikte kullanılır?", options: ["Modern/Avangart ve Caz", "Klasik Mozart", "Pop"], a: "Modern/Avangart ve Caz", e: "Modern/Avangart ve Caz doğrudur. Klasik Mozart ve Pop bu bağlamda geçerli değildir." }
        ]},
    { id: 35, title: "35. Sirküler Nefes (Circular Breathing)", content: "<p>Ağızdaki havayı dışarı üflerken, aynı milisaniyede burundan akciğerlere yeni nefes çekme sanatıdır. Bu sayede çalgıcı saatlerce hiç durmadan, kesintisiz bir nota çalabilir.</p>", detailedContent: "<p><b>Benzetme:</b> Bir pipetle bardağa baloncuk yaparken, yanaklarını şişirip o havayı dışarı ittiğin esnada, burundan yeni nefesi içine çekmektir. Motor hiç stop etmez.</p>", questions: [
            { q: "Hiç durmadan sürekli üfleme tekniğine ne denir?", options: ["Sirküler Nefes (Circular Breathing)", "Flutter Tonguing", "Diyafram"], a: "Sirküler Nefes (Circular Breathing)", e: "Sirküler Nefes (Circular Breathing) bu kavramın doğru karşılığıdır. Flutter Tonguing ise farklı bir terimdir." },
            { q: "Sirküler nefesin mantığı nedir?", options: ["Ağızdaki havayı iterken burundan nefes almak", "Sadece burundan üflemek", "Nefes tutmak"], a: "Ağızdaki havayı iterken burundan nefes almak", e: "Ağızdaki havayı iterken burundan nefes almak — bu tanım bu kavramı en doğru şekilde açıklar." },
            { q: "Müzikal sonucu nedir?", options: ["Dakikalarca kesintisiz (kopmayan) bir ses", "Çok kısa staccato", "Sesin çatlaması"], a: "Dakikalarca kesintisiz (kopmayan) bir ses", e: "Dakikalarca kesintisiz (kopmayan) bir ses — bu tanım bu kavramı en doğru şekilde açıklar." }
        ]},
    { id: 36, title: "36. Ağızlık (Mouthpiece) Seçimi", content: "<p>Bakır veya tahta üflemelilerde ağızlığın (metal kap veya tahta yuva) derinliği, genişliği ve açısı sesin tamamını değiştirir. Sığ ağızlıklar daha tiz ve parlak, derin ağızlıklar pes ve tok ses verir.</p>", detailedContent: "<p><b>Benzetme:</b> Ağızlık, arabaların egzoz ucu gibidir. Dar egzozdan sivri ve cırtlak bir ses çıkar, geniş egzozdan ise derinden gelen bir gürleme çıkar.</p>", questions: [
            { q: "Sığ (dar) bir ağızlık nasıl bir ses verir?", options: ["Tiz, parlak ve keskin", "Çok pes ve tok", "Sessiz"], a: "Tiz, parlak ve keskin", e: "Tiz, parlak ve keskin — bu sorunun bağlamında en doğru açıklamadır." },
            { q: "Ağızlığın (Mouthpiece) temel işlevi nedir?", options: ["Dudak titreşimini enstrümana aktarmak", "Enstrümanı tutmak", "Temizlemek"], a: "Dudak titreşimini enstrümana aktarmak", e: "Dudak titreşimini enstrümana aktarmak — bu tanım bu kavramı en doğru şekilde açıklar." },
            { q: "Derin bir ağızlık ne sağlar?", options: ["Kalın (pes), yumuşak ve tok bir ton", "Sadece tiz ses", "Hızlı çalmayı"], a: "Kalın (pes), yumuşak ve tok bir ton", e: "Kalın (pes), yumuşak ve tok bir ton — bu, söz konusu öğenin temel işlevi/katkısıdır." }
        ]},
    { id: 37, title: "37. Nefeslilerde Duruş ve Postür", content: "<p>Üflemeli çalarken omurga dik, göğüs kafesi açık olmalıdır. Boynun eğilmesi veya kambur durmak nefes borusunu tıkar ve sesin kısık, cılız çıkmasına neden olur.</p>", detailedContent: "<p><b>Benzetme:</b> Nefes borusunu bir su hortumu olarak düşün. Eğer duruşun eğriyse hortum katlanır ve su (ses) tazyikli akamaz.</p>", questions: [
            { q: "Üflemeli çalgılarda doğru duruş (postür) nasıldır?", options: ["Omurga dik ve göğüs açık", "Kambur ve kapalı", "Boyun eğik"], a: "Omurga dik ve göğüs açık", e: "Omurga dik ve göğüs açık — bu sorunun bağlamında en doğru açıklamadır." },
            { q: "Kambur durmak neye yol açar?", options: ["Nefes borusunun katlanmasına ve kötü sese", "Daha fazla nefes almaya", "Hiçbir şeye"], a: "Nefes borusunun katlanmasına ve kötü sese", e: "Nefes borusunun katlanmasına ve kötü sese doğru seçenektir. Daha fazla nefes almaya ise bu bağlamda uygun değildir." },
            { q: "Açık göğüs kafesi neyi sağlar?", options: ["Akciğerlerin tam kapasite dolmasını", "Enstrümanın ağırlaşmasını", "Nota görmeyi"], a: "Akciğerlerin tam kapasite dolmasını", e: "Akciğerlerin tam kapasite dolmasını — bu, söz konusu öğenin temel işlevi/katkısıdır." }
        ]},
    { id: 38, title: "38. Üflemelilerde Isınma Rutinleri", content: "<p>Soğuk dudak kaslarıyla çalmak dudakları zedeler ve sesi bozar. Çalmadan önce uzun ve uzun notalar (Long Tones) çalınarak dudak kasları ve nefes ısıtılmalıdır.</p>", detailedContent: "<p><b>Benzetme:</b> Futbol maçına çıkmadan önce bacak esnetmek gibidir. Dudak etrafındaki küçük kaslar (embouchure) ısınmadan depar atarsan (hızlı çalarsan) sakatlanırsın veya kramp girer.</p>", questions: [
            { q: "Üflemelilerde en temel ısınma egzersizi nedir?", options: ["Uzun notalar üflemek (Long Tones)", "Hemen en zor şarkıyı çalmak", "Enstrümanı sallamak"], a: "Uzun notalar üflemek (Long Tones)", e: "Uzun notalar üflemek (Long Tones) — bu tanım bu kavramı en doğru şekilde açıklar." },
            { q: "Isınmadan çalmak neye yol açar?", options: ["Dudak zedelenmesine ve kötü tona", "Daha iyi sese", "Hızlanmaya"], a: "Dudak zedelenmesine ve kötü tona", e: "Dudak zedelenmesine ve kötü tona doğru seçenektir. Daha iyi sese ise bu bağlamda uygun değildir." },
            { q: "Uzun notalar (Long tones) neyi geliştirir?", options: ["Nefes kontrolünü ve ton kalitesini", "Sadece parmak hızını", "Okuma hızını"], a: "Nefes kontrolünü ve ton kalitesini", e: "Nefes kontrolünü ve ton kalitesini — bu, söz konusu öğenin temel işlevi/katkısıdır." }
        ]},
    { id: 39, title: "39. Nefesli Çalgılarda Solo Çalım", content: "<p>Bir nefesli solisti sahnedeyken tüm orkestrayı veya grubu yarıp geçebilecek bir projeksiyona (ses yansıtma) sahip olmalıdır. Çekingen çalmak nefeslilerin doğasına aykırıdır.</p>", detailedContent: "<p><b>Benzetme:</b> Nefesli solosu, kalabalık bir odada sözü alıp herkesi susturan o karizmatik konuşmacıdır. Ses tonu net, kararlı ve herkesin duyacağı kadar güçlü olmalıdır.</p>", questions: [
            { q: "Nefesli solistinde en çok aranan özellik nedir?", options: ["Ses projeksiyonu (sesi uzağa duyurma gücü)", "Sessizce çalması", "Sahneden inmesi"], a: "Ses projeksiyonu (sesi uzağa duyurma gücü)", e: "Ses projeksiyonu (sesi uzağa duyurma gücü) — bu tanım bu kavramı en doğru şekilde açıklar." },
            { q: "Çekingen ve az nefesle çalmak neye neden olur?", options: ["Çatlak, cılız ve pes bir entonasyona", "Mükemmel bir caz tonuna", "Seyircinin beğenmesine"], a: "Çatlak, cılız ve pes bir entonasyona", e: "Çatlak, cılız ve pes bir entonasyona — bu, söz konusu durumun temel nedenidir/amacıdır." },
            { q: "Solo çalımda diyafram nasıl çalışmalıdır?", options: ["Çok daha güçlü bir destekle", "Tamamen gevşek", "Sadece burundan"], a: "Çok daha güçlü bir destekle", e: "Çok daha güçlü bir destekle — bu sorunun bağlamında en doğru açıklamadır." }
        ]},
    { id: 40, title: "40. Etüt ve Egzersiz Disiplini", content: "<p>Parmak hızı, dil vurma (tonguing) koordinasyonu ve nefes dayanıklılığını korumak için nefesli çalgıcılar her gün gamlar (scales), arpejler ve teknik etütler çalışmak zorundadır.</p>", detailedContent: "<p><b>Benzetme:</b> Nefesli çalmak ağırlık kaldırmak gibidir. Eğer kaslarını (diyafram ve dudak) bir hafta çalıştırmazsan, gücün ve kondisyonun anında yarı yarıya düşer.</p>", questions: [
            { q: "Nefeslilerde günlük etütlerin temel amacı nedir?", options: ["Dudak/nefes kondisyonunu ve parmak hızını korumak", "Sadece ezber yapmak", "Enstrümanı ısıtmak"], a: "Dudak/nefes kondisyonunu ve parmak hızını korumak", e: "Dudak/nefes kondisyonunu ve parmak hızını korumak — bu tanım bu kavramı en doğru şekilde açıklar." },
            { q: "Enstrüman çalmaya ara verilirse ne olur?", options: ["Dudak (embouchure) kasları güçten düşer", "Hiçbir şey olmaz", "Daha rahat çalınır"], a: "Dudak (embouchure) kasları güçten düşer", e: "Dudak (embouchure) kasları güçten düşer doğru seçenektir. Hiçbir şey olmaz ise bu bağlamda uygun değildir." },
            { q: "Teknik gelişimi en çok ne sağlar?", options: ["Gam (Scale) ve Arpej egzersizleri", "Sadece konser izlemek", "Hızlı pop çalmak"], a: "Gam (Scale) ve Arpej egzersizleri", e: "Gam (Scale) ve Arpej egzersizleri — bu, söz konusu öğenin temel işlevi/katkısıdır." }
        ]}

];

var keyboardInstrumentLessons = [
    {
        id: 1, title: "1. Tuşlu Çalgılara Giriş",
        content: "<p>Tuşlu çalgılar (Keyboard Instruments), sesi üretmek için bir dizi kaldıraç (tuş) mekanizması kullanan enstrüman ailesidir. Piyanodan orglara, klavsenden modern sentezleyicilere kadar çok geniş bir yelpazeyi kapsar. Ortak noktaları, icracının doğrudan tele, deriye veya boruya dokunmak yerine, bir tuşa basarak arka plandaki mekanizmayı tetiklemesi ve sesi bu şekilde oluşturmasıdır.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Tuşlu bir enstrüman çalmak, eski bir daktilo kullanmak gibidir. Parmağınla sadece bir düğmeye basarsın, ancak arka plandaki karmaşık mekanizma o harfin kağıda (veya sese) vurulmasını sağlar. Enstrümanla aranda mekanik bir aracı vardır.</p>",
        questions: [
            { q: "Tuşlu çalgıların en belirgin ortak özelliği nedir?", options: ["Sesi mekanik bir tuş/kaldıraç sistemiyle tetiklemeleri", "Hepsinde tel olması", "Elektrikle çalışmaları"], a: "Sesi mekanik bir tuş/kaldıraç sistemiyle tetiklemeleri", e: "Sesi mekanik bir tuş/kaldıraç sistemiyle tetiklemeleri — bu tanım bu kavramı en doğru şekilde açıklar." },
            { q: "Aşağıdakilerden hangisi tuşlu bir çalgıdır?", options: ["Piyano", "Arp", "Trompet"], a: "Piyano", e: "Piyano doğrudur. Arp ve Trompet bu bağlamda geçerli değildir." },
            { q: "İcracı tuşlu çalgılarda sesi nasıl üretir?", options: ["Tuşa basarak arka plandaki mekanizmayı çalıştırarak", "Doğrudan tele vurarak", "Nefes üfleyerek"], a: "Tuşa basarak arka plandaki mekanizmayı çalıştırarak", e: "Tuşa basarak arka plandaki mekanizmayı çalıştırarak — bu sorunun bağlamında en doğru açıklamadır." }
        ]
    },
    {
        id: 2, title: "2. Akustik Piyano Anatomisi",
        content: "<p>Akustik piyano temel olarak ikiye ayrılır: Kuyruklu Piyano (Grand Piano) ve Duvar Piyanosu (Upright Piano). İkisinde de ses, çelik tellere vuran keçeli çekiçler sayesinde üretilir. Titreşen teller, devasa bir tahta plaka olan 'Ses Tahtası'na (Soundboard) iletilerek sesin tüm odayı dolduracak kadar yükselmesi sağlanır. Standart bir piyanoda 88 tuş bulunur.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Piyanonun telleri arabanın motoru gibidir, enerjiyi üretir. Ses tahtası (Soundboard) ise arabanın hoparlörü veya egzozudur; o zayıf motor sesini alıp dışarıya devasa bir gürültü olarak yansıtır.</p>",
        questions: [
            { q: "Akustik piyanoda sesi yükselten dev ahşap parçanın adı nedir?", options: ["Ses Tahtası (Soundboard)", "Çekiç", "Sürgü"], a: "Ses Tahtası (Soundboard)", e: "Ses Tahtası (Soundboard) bu kavramın doğru karşılığıdır. Çekiç ise farklı bir terimdir." },
            { q: "Standart bir piyanoda toplam kaç tuş bulunur?", options: ["88", "61", "76"], a: "88", e: "88 doğru değerdir. Bu müzik teorisinde standart olarak kabul edilen bir sayıdır." },
            { q: "Kuyruklu ve duvar piyanosu arasındaki temel fark nedir?", options: ["Kasa ve tel yerleşim şekilleri (yatay/dikey)", "Birinin elektrikli olması", "Tuş sayıları"], a: "Kasa ve tel yerleşim şekilleri (yatay/dikey)", e: "Kasa ve tel yerleşim şekilleri (yatay/dikey) — bu iki kavram arasındaki en belirgin ve temel farktır." }
        ]
    },
    {
        id: 3, title: "3. Mekanizma (Action) Sistemi",
        content: "<p>Tuşa bastığınızda, arka planda karmaşık bir tahta kaldıraç sistemi (Action) devreye girer. Keçeyle kaplı bir çekiç tele vurur ve hemen geri seker. Çekiç tele yapışık kalsaydı ses anında kesilirdi. Tuşu bıraktığınızda ise 'Susturucu' (Damper) adı verilen keçe tele geri düşer ve titreşimi sonlandırıp sesi keser.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Mekanizma bir tahterevalli gibidir. Sen bir ucuna (tuşa) bastığında, diğer uçtaki çekiç fırlayıp tele tokat atar ve anında geri kaçar. Eğer tokat attıktan sonra elini telde bekletseydi tel titreyemez, ses boğulurdu.</p>",
        questions: [
            { q: "Tuşa basıldığında tele vuran parçaya ne ad verilir?", options: ["Çekiç (Hammer)", "Susturucu (Damper)", "Pedal"], a: "Çekiç (Hammer)", e: "Çekiç (Hammer) bu kavramın doğru karşılığıdır. Susturucu (Damper) ise farklı bir terimdir." },
            { q: "Çekiç tele vurduktan sonra neden hemen geri çekilir?", options: ["Telin titreşmeye devam edebilmesi için", "Kırılmamak için", "Tuşun kalkması için"], a: "Telin titreşmeye devam edebilmesi için", e: "Telin titreşmeye devam edebilmesi için — bu, söz konusu durumun temel nedenidir/amacıdır." },
            { q: "Tuş bırakıldığında sesi kesen parçanın adı nedir?", options: ["Susturucu (Damper)", "Ses Tahtası", "Klavye"], a: "Susturucu (Damper)", e: "Susturucu (Damper) bu kavramın doğru karşılığıdır. Ses Tahtası ise farklı bir terimdir." }
        ]
    },
    {
        id: 4, title: "4. Piyano Pedalları",
        content: "<p>Klasik bir piyanoda üç pedal bulunur. En sağdaki Sustain (Yankı) pedalıdır; tüm susturucuları tellerin üzerinden kaldırarak notaların birbirine karışmasını ve uzamasını sağlar. En soldaki Una Corda (Yumuşatma) pedalıdır; mekanizmayı hafifçe kaydırarak çekiçlerin daha az tele vurmasını ve sesin kısık çıkmasını sağlar. Ortadaki Sostenuto pedalı ise sadece o an basılı tutulan notaları uzatır.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Sustain (Sağ) pedalı, boş bir mağarada bağırmak gibidir; her ses birbiri üzerine yankılanarak uzar ve havada asılı kalır. Müziğe sihirli bir sis bulutu katar.</p>",
        questions: [
            { q: "Seslerin uzamasını ve birbirine karışmasını sağlayan pedal hangisidir?", options: ["Sustain (Sağ) Pedalı", "Una Corda (Sol) Pedalı", "Sostenuto (Orta) Pedalı"], a: "Sustain (Sağ) Pedalı", e: "Sustain (Sağ) Pedalı doğrudur. Una Corda (Sol) Pedalı ve Sostenuto (Orta) Pedalı bu bağlamda geçerli değildir." },
            { q: "Una Corda (Sol) pedalının temel işlevi nedir?", options: ["Sesi yumuşatmak ve kısmak", "Sesi çok yükseltmek", "Akorları bölmek"], a: "Sesi yumuşatmak ve kısmak", e: "Sesi yumuşatmak ve kısmak — bu tanım bu kavramı en doğru şekilde açıklar." },
            { q: "Sustain pedalı basılıyken susturuculara (dampers) ne olur?", options: ["Hepsi tellerin üzerinden havaya kalkar", "Tellere daha çok bastırılır", "Telleri koparır"], a: "Hepsi tellerin üzerinden havaya kalkar", e: "Hepsi tellerin üzerinden havaya kalkar doğru seçenektir. Tellere daha çok bastırılır ise bu bağlamda uygun değildir." }
        ]
    },
    {
        id: 5, title: "5. Doğru Oturuş ve El Postürü",
        content: "<p>Piyanoda teknik hız ve güç, tamamen doğru vücut postürüne bağlıdır. Taburenin yüksekliği, kolların klavyeye paralel olacağı şekilde ayarlanmalıdır. Sırt dik olmalı ve parmaklar kesinlikle düz değil, hafif kıvrık bir 'C' şeklini almalıdır. Parmak ucunun etli kısmıyla değil, kemikli ucuyla tuşlara basılmalıdır.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Doğru el postürü, avucunun içinde kırılgan, yuvarlak bir elma tutuyormuş gibi ellerini kıvırmaktır. Parmakların düz ve gergin olursa, klavye üzerinde hızlıca koşamaz, sadece hantalca yürürler.</p>",
        questions: [
            { q: "Piyano çalarken parmakların şekli nasıl olmalıdır?", options: ["Hafif kıvrık (C şekli) ve elma tutar gibi", "Tamamen düz ve gergin", "Yumruk şeklinde"], a: "Hafif kıvrık (C şekli) ve elma tutar gibi", e: "Hafif kıvrık (C şekli) ve elma tutar gibi — bu sorunun bağlamında en doğru açıklamadır." },
            { q: "Taburenin yüksekliği neye göre ayarlanmalıdır?", options: ["Kolların klavyeye paralel olmasına göre", "Ayakların yere değmemesine göre", "Sadece boy uzunluğuna göre"], a: "Kolların klavyeye paralel olmasına göre", e: "Kolların klavyeye paralel olmasına göre doğru seçenektir. Ayakların yere değmemesine göre ise bu bağlamda uygun değildir." },
            { q: "Yanlış (düz) parmak pozisyonu neye sebep olur?", options: ["Hız kaybı ve teknik zorluklara", "Daha yüksek ses çıkmasına", "Piyanonun bozulmasına"], a: "Hız kaybı ve teknik zorluklara", e: "Hız kaybı ve teknik zorluklara doğru seçenektir. Daha yüksek ses çıkmasına ise bu bağlamda uygun değildir." }
        ]
    },
    {
        id: 6, title: "6. Klavsen (Harpsichord)",
        content: "<p>Barok dönemin (Bach'ın zamanı) en popüler tuşlu çalgısıdır. Piyanodan en büyük farkı, tuşa basıldığında tellere çekiçle vurulması değil; telin küçük bir mızrap mekanizmasıyla 'çekilerek' (plucking) titreştirilmesidir. Çekilerek çalındığı için tuşa ne kadar sert veya yumuşak basarsanız basın, sesin şiddeti (dinamiği) asla değişmez.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Klavsen, içine hapsedilmiş mekanik bir gitarist robot gibidir. Sen tuşa bastıkça robot içerideki teli gitar penasıyla çeker. Bu yüzden piyanodaki gibi sert/yumuşak vurma hassasiyeti yoktur, ses hep aynı robotik düzeydedir.</p>",
        questions: [
            { q: "Klavsende (Harpsichord) ses nasıl üretilir?", options: ["Teller mızrapla çekilerek (Plucking)", "Çekiçle tele vurarak", "Hava üfleyerek"], a: "Teller mızrapla çekilerek (Plucking)", e: "Teller mızrapla çekilerek (Plucking) — bu teknik/yöntem bu işlem için kullanılan standart yaklaşımdır." },
            { q: "Klavsen çalarken dinamik (ses şiddeti) kontrolü yapılabilir mi?", options: ["Hayır, ses hep aynı şiddette çıkar", "Evet, tuşa sert basılırsa ses artar", "Sadece pedalla yapılır"], a: "Hayır, ses hep aynı şiddette çıkar", e: "Hayır, ses hep aynı şiddette çıkar doğru seçenektir. Evet, tuşa sert basılırsa ses artar ise bu bağlamda uygun değildir." },
            { q: "Klavsen müzik tarihinde en çok hangi dönemde kullanılmıştır?", options: ["Barok Dönemi (Örn: J.S. Bach)", "Caz Dönemi", "Modern Pop Dönemi"], a: "Barok Dönemi (Örn: J.S. Bach)", e: "Barok Dönemi (Örn: J.S. Bach) doğrudur. Caz Dönemi ve Modern Pop Dönemi bu bağlamda geçerli değildir." }
        ]
    },
    {
        id: 7, title: "7. Klavikord (Clavichord)",
        content: "<p>Klavsenin daha küçük ve narin akrabasıdır. Tuşa bastığınızda metal bir çubuk (tangent) tele vurur, ancak piyanodaki gibi geri sekmez, tuşu bırakana kadar telin üzerinde baskı yapmaya devam eder. Bu sayede tuşlu çalgılar arasında benzersiz bir özellik olarak, parmağınızı tuşta sallayarak sese Vibrato (titreşim) verebilirsiniz. Ancak sesi inanılmaz derecede kısıktır.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Klavikord, fısıldayarak konuşan bir müzik kutusudur. Sesi o kadar zayıftır ki, konser salonlarında değil, sadece sessiz ve küçük odalarda, gece geç saatlerde kendi kendine çalmak için kullanılır.</p>",
        questions: [
            { q: "Klavikordun piyanodan ve klavsenden ayıran en özel yeteneği nedir?", options: ["Sese vibrato (titreşim) katılabilmesi", "Çok gürültülü olması", "Elektrikle çalışması"], a: "Sese vibrato (titreşim) katılabilmesi", e: "Sese vibrato (titreşim) katılabilmesi — bu tanım bu kavramı en doğru şekilde açıklar." },
            { q: "Klavikordda metal çubuk tele vurduktan sonra ne yapar?", options: ["Tuş bırakılana kadar telde basılı kalır", "Anında geri seker", "Teli koparır"], a: "Tuş bırakılana kadar telde basılı kalır", e: "Tuş bırakılana kadar telde basılı kalır — bu, söz konusu öğenin temel işlevi/katkısıdır." },
            { q: "Klavikordun genel ses düzeyi nasıldır?", options: ["İnanılmaz derecede kısık ve narin", "Stadyumu inletecek kadar güçlü", "Orta şiddette"], a: "İnanılmaz derecede kısık ve narin", e: "İnanılmaz derecede kısık ve narin — bu sorunun bağlamında en doğru açıklamadır." }
        ]
    },
    {
        id: 8, title: "8. Kilise Orgu (Pipe Organ)",
        content: "<p>Dünyanın en büyük ve karmaşık enstrümanıdır. Teller yerine devasa boyuttaki binlerce metal ve ahşap borudan hava basıncı geçirilerek ses üretilir. İcracı sadece elleriyle kat kat klavyeleri çalmakla kalmaz, aynı zamanda 'Pedalboard' adı verilen devasa ayak klavyesiyle bas notaları da ayaklarıyla çalar.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Kilise orgu tek bir alet değil, devasa bir nefesli çalgılar korosunun makineleşmiş halidir. Bir tuşa bastığında, bir odaya hapsedilmiş dev bir flüt veya kornaya zorla hava üfleniyormuş gibi devasa bir gürültü patlar.</p>",
        questions: [
            { q: "Kilise orgunda sesi üreten fiziksel kaynak nedir?", options: ["Basınçlı havanın borulardan geçmesi", "Çekiçlerin tellere vurması", "Elektronik osilatörler"], a: "Basınçlı havanın borulardan geçmesi", e: "Basınçlı havanın borulardan geçmesi — bu tanım bu kavramı en doğru şekilde açıklar." },
            { q: "Ayaklarla çalınan devasa tuş takımına ne denir?", options: ["Pedalboard", "Sustain Pedalı", "Ayaklık"], a: "Pedalboard", e: "Pedalboard bu kavramın doğru karşılığıdır. Sustain Pedalı ise farklı bir terimdir." },
            { q: "Kilise orgu neden dünyanın en büyük enstrümanı kabul edilir?", options: ["Binlerce dev borudan ve çok katlı klavyelerden oluştuğu için", "Sesi çok kalın olduğu için", "Taşınamadığı için"], a: "Binlerce dev borudan ve çok katlı klavyelerden oluştuğu için", e: "Binlerce dev borudan ve çok katlı klavyelerden oluştuğu için — bu, söz konusu durumun temel nedenidir/amacıdır." }
        ]
    },
    {
        id: 9, title: "9. Akordeon (Accordion)",
        content: "<p>Körük (bellows) adı verilen katlanabilir bir hava haznesi kullanılarak çalınan taşınabilir bir tuşlu çalgıdır. Sağ elde piyano gibi tuşlar, sol elde ise akor ve bas notaları için düğmeler bulunur. Körüğü açıp kapattıkça, içerideki metal kamışlar (free reeds) havayla titreşerek ses üretir.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Akordeon, nefes alan canlı bir kutu gibidir. Kollarıyla açıp kapatarak ona ciğerlerine hava doldurmasını söylersin. Hava bittiğinde sesi anında kesilir, sürekli nefes (körük) kontrolü ister.</p>", questions: [
            { q: "Akordeonda hava basıncını sağlayan katlanabilir mekanizmaya ne denir?", options: ["Körük (Bellows)", "Ses Tahtası", "Pedal"], a: "Körük (Bellows)", e: "Körük (Bellows) bu kavramın doğru karşılığıdır. Ses Tahtası ise farklı bir terimdir." },
            { q: "Akordeonun sol el kısmında ne bulunur?", options: ["Akor ve bas düğmeleri", "Standart piyano tuşları", "Ziller"], a: "Akor ve bas düğmeleri", e: "Akor ve bas düğmeleri doğru seçenektir. Standart piyano tuşları ise bu bağlamda uygun değildir." },
            { q: "Akordeonda sesi üreten iç malzeme nedir?", options: ["Metal kamışlar (Free reeds)", "Çelik teller", "Ahşap borular"], a: "Metal kamışlar (Free reeds)", e: "Metal kamışlar (Free reeds) — bu tanım bu kavramı en doğru şekilde açıklar." }
        ]
    },
    {
        id: 10, title: "10. Elektro Piyanolar (Rhodes ve Wurlitzer)",
        content: "<p>1960'lar ve 70'lerde popüler olan bu aletlerde (Fender Rhodes gibi), tellerin yerine küçük metal çubuklar veya dişler (tines) vardır. Tuşa basıldığında çekiç bu metal dişlere vurur, çıkan çok cılız titreşim elektro gitardaki gibi manyetikler (pickups) tarafından alınıp amfiyle yükseltilir. Çok sıcak, çan gibi caz ve R&B tonları vardır.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Elektro piyano, akustik piyanonun elektro gitar versiyonudur. Fişe takmazsan kendi başına zar zor duyulan tıkırtılar çıkarır, ama bir amfiye bağladığında sıcacık ve efsanevi bir müzikal şölen başlar.</p>",
        questions: [
            { q: "Rhodes gibi elektro piyanolarda tel yerine ne kullanılır?", options: ["Metal dişler/çubuklar (Tines)", "Plastik borular", "Bağırsak teller"], a: "Metal dişler/çubuklar (Tines)", e: "Metal dişler/çubuklar (Tines) doğru seçenektir. Plastik borular ise bu bağlamda uygun değildir." },
            { q: "Sesi nasıl yükseltilir?", options: ["Manyetikler (Pickups) ve amfi ile", "Devasa ahşap ses tahtasıyla", "Mikrofonla üfleyerek"], a: "Manyetikler (Pickups) ve amfi ile", e: "Manyetikler (Pickups) ve amfi ile — bu sorunun bağlamında en doğru açıklamadır." },
            { q: "Hangi dönemin ve türlerin ikonik enstrümanıdır?", options: ["60'lar ve 70'ler, R&B / Caz", "1800'ler Klasik Müzik", "2020 Pop"], a: "60'lar ve 70'ler, R&B / Caz", e: "60'lar ve 70'ler, R&B / Caz doğrudur. 1800'ler Klasik Müzik ve 2020 Pop bu bağlamda geçerli değildir." }
        ]
    },
    {
        id: 11, title: "11. Sentezleyiciler (Synthesizers)",
        content: "<p>İçinde hiçbir tel, çekiç veya akustik parça barındırmayan tamamen elektronik cihazlardır. Elektrik voltajlarını çeşitli devrelerden geçirerek (Osilatörler, Filtreler) sıfırdan tamamen yeni ses dalgaları üretirler veya var olan sesleri değiştirirler. Moog ve Prophet gibi markalar tarih yazmıştır.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Sentezleyici bir 3D ses yazıcısıdır. Ona bir tasarım (frekans dalgası) verirsin, o da plastikten figür basar gibi havadan sana daha önce dünyada hiç duyulmamış yepyeni bir uzaylı sesi basıp çıkarır.</p>",
        questions: [
            { q: "Synthesizer ses üretmek için ne kullanır?", options: ["Elektronik osilatörler ve devreler", "Çekiç ve teller", "Hava basıncı"], a: "Elektronik osilatörler ve devreler", e: "Elektronik osilatörler ve devreler doğru seçenektir. Çekiç ve teller ise bu bağlamda uygun değildir." },
            { q: "Synthesizerların en büyük gücü nedir?", options: ["Sıfırdan tamamen yeni ve yapay sesler üretebilmesi", "Piyanoyu birebir kopyalaması", "Akort istememesi"], a: "Sıfırdan tamamen yeni ve yapay sesler üretebilmesi", e: "Sıfırdan tamamen yeni ve yapay sesler üretebilmesi — bu tanım bu kavramı en doğru şekilde açıklar." },
            { q: "Aşağıdakilerden hangisi efsanevi bir synthesizer markasıdır?", options: ["Moog", "Stradivarius", "Steinway"], a: "Moog", e: "Moog doğrudur. Stradivarius ve Steinway bu bağlamda geçerli değildir." }
        ]
    },
    {
        id: 12, title: "12. MIDI Kontrolcüler (MIDI Controllers)",
        content: "<p>Dışarıdan bakıldığında klavyeye benzerler ancak içlerinde hiçbir ses kartı veya jeneratörü yoktur. Tek başlarına ses çıkaramazlar. Tek görevleri, hangi tuşa ne kadar sert basıldığının 'dijital verisini' (MIDI sinyalini) USB kablosuyla bilgisayara veya başka bir sese dönüştürücüye iletmektir.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> MIDI klavye bir bilgisayar faresi veya PlayStation kolu gibidir. Sen tuşa bastığında oyun kolu kendi kendine ateş etmez veya ses çıkarmaz; sadece konsola (bilgisayara) 'A tuşuna basıldı' bilgisini gönderir, sesi bilgisayar üretir.</p>",
        questions: [
            { q: "MIDI klavye tek başına kulaklık takılıp ses çıkarabilir mi?", options: ["Hayır, kendi ses jeneratörü yoktur", "Evet, içinde hoparlör vardır", "Bazen çıkarır"], a: "Hayır, kendi ses jeneratörü yoktur", e: "Hayır, kendi ses jeneratörü yoktur doğru seçenektir. Evet, içinde hoparlör vardır ise bu bağlamda uygun değildir." },
            { q: "MIDI kontrolcünün temel görevi nedir?", options: ["Tuş vuruş verilerini dijital sinyal olarak bilgisayara iletmek", "Akustik piyano sesi vermek", "Şarkı kaydetmek"], a: "Tuş vuruş verilerini dijital sinyal olarak bilgisayara iletmek", e: "Tuş vuruş verilerini dijital sinyal olarak bilgisayara iletmek — bu tanım bu kavramı en doğru şekilde açıklar." },
            { q: "MIDI klavye neye benzetilebilir?", options: ["Oyun koluna veya klavyeye", "Kasetçalara", "Plağa"], a: "Oyun koluna veya klavyeye", e: "Oyun koluna veya klavyeye doğru seçenektir. Kasetçalara ise bu bağlamda uygun değildir." }
        ]
    },
    {
        id: 13, title: "13. Klavye Coğrafyası (Geography)",
        content: "<p>Piyano klavyesi siyah ve beyaz tuşlardan oluşur. Siyah tuşlar 2'li ve 3'lü gruplar halinde dizilmiştir. Bu siyah tuş grupları, müzisyene klavyede kaybolmamasını sağlayan görsel bir harita sunar. Her iki siyah tuşun hemen solundaki beyaz tuş her zaman C (Do) notasıdır.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Klavye dev bir şehirdir. Siyah tuşlar, gökdelenlerden oluşan 2'li ve 3'lü sokak tabelalarıdır. Bu tabelalar (siyah tuşlar) olmasaydı her yer dümdüz ve birbirinin aynısı olurdu, aradığın evi (notayı) asla bulamazdın.</p>",
        questions: [
            { q: "Klavyedeki siyah tuşlar nasıl gruplanmıştır?", options: ["İkili ve üçlü gruplar halinde", "Dörtlü ve beşli gruplar halinde", "Hiç grup yoktur, hepsi tek tek"], a: "İkili ve üçlü gruplar halinde", e: "İkili ve üçlü gruplar halinde — bu sorunun bağlamında en doğru açıklamadır." },
            { q: "Siyah tuşların temel görsel görevi nedir?", options: ["Müzisyene klavye üzerinde referans/harita sağlamak", "Piyanonun güzel görünmesini sağlamak", "Sadece bemolleri çalmak"], a: "Müzisyene klavye üzerinde referans/harita sağlamak", e: "Müzisyene klavye üzerinde referans/harita sağlamak — bu tanım bu kavramı en doğru şekilde açıklar." },
            { q: "İkili siyah tuş grubunun hemen solundaki beyaz tuş her zaman nedir?", options: ["C (Do)", "F (Fa)", "G (Sol)"], a: "C (Do)", e: "C (Do) — bu tanım bu kavramı en doğru şekilde açıklar." }
        ]
    },
    {
        id: 14, title: "14. Parmak Numaraları (Fingering)",
        content: "<p>Piyano notalarında genellikle küçük sayılar bulunur. Bu sayılar hangi notanın hangi parmakla çalınacağını gösterir. Başparmak 1, işaret parmağı 2, orta parmak 3, yüzük parmağı 4, serçe parmağı ise 5 numaradır. Doğru parmak numarası kullanılmazsa hızlı parçalarda eller birbirine dolanır.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Parmak numaraları, fabrikadaki 5 işçiye görev dağıtımı yapmak gibidir. Herkesin basacağı düğme önceden planlanmazsa, işçiler çarpışır ve üretim bandı (şarkı) durur.</p>",
        questions: [
            { q: "Piyano literatüründe başparmak kaç numaradır?", options: ["1", "5", "0"], a: "1", e: "1 doğru değerdir. Bu müzik teorisinde standart olarak kabul edilen bir sayıdır." },
            { q: "Serçe parmak kaç numarayla gösterilir?", options: ["5", "4", "2"], a: "5", e: "5 doğru değerdir. Bu müzik teorisinde standart olarak kabul edilen bir sayıdır." },
            { q: "Notalara parmak numarası yazılmasının temel amacı nedir?", options: ["Elin klavyede düğümlenmeden akıcı hareket etmesini sağlamak", "Yeni başlayanlara ritmi öğretmek", "Sesi güzelleştirmek"], a: "Elin klavyede düğümlenmeden akıcı hareket etmesini sağlamak", e: "Elin klavyede düğümlenmeden akıcı hareket etmesini sağlamak — bu tanım bu kavramı en doğru şekilde açıklar." }
        ]
    },
    {
        id: 15, title: "15. Başparmak Geçişi (Thumb Under)",
        content: "<p>Elimizde 5 parmak vardır ama bir dizi (scale) 7 notadan oluşur. Diziyi kesintisiz çalabilmek için 3. veya 4. parmağa bastıktan hemen sonra, 1. parmağın (başparmak) avucun altından gizlice kaydırılarak bir sonraki tuşa geçirilmesi gerekir. Buna Başparmak Geçişi (Thumb under) tekniği denir.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Bu hareket yürümeye benzer. Bir adım attığında arkada kalan ayağını gizlice vücudunun altından geçirip öne atarsın, böylece hiç durmadan kilometrelerce yürüyebilirsin. Başparmak geçişi piyanonun yürüme hareketidir.</p>",
        questions: [
            { q: "5 parmaktan daha uzun pasajları kesintisiz çalmak için ne kullanılır?", options: ["Başparmak geçişi (Thumb under)", "Staccato", "Sustain pedalı"], a: "Başparmak geçişi (Thumb under)", e: "Başparmak geçişi (Thumb under) doğru seçenektir. Staccato ise bu bağlamda uygun değildir." },
            { q: "Başparmak geçişi genelde kaçıncı parmaktan sonra yapılır?", options: ["3. veya 4. parmaktan sonra", "Sadece 5. parmaktan sonra", "2. parmaktan sonra"], a: "3. veya 4. parmaktan sonra", e: "3. veya 4. parmaktan sonra doğru değerdir. Bu müzik teorisinde standart olarak kabul edilen bir sayıdır." },
            { q: "Başparmak (1 numara) geçerken nereyi kullanır?", options: ["Diğer parmakların (avucun) altını", "Ellerin üstünden atlayarak", "Yan klavyeyi"], a: "Diğer parmakların (avucun) altını", e: "Diğer parmakların (avucun) altını doğru seçenektir. Ellerin üstünden atlayarak ise bu bağlamda uygun değildir." }
        ]
    },
    {
        id: 16, title: "16. Piyanoda Akor Çevrimleri (Chord Inversions)",
        content: "<p>Bir C Majör akorunu (C-E-G) her seferinde aynı şekilde basmak hem kulağa sıkıcı gelir hem de elin klavyede çok zıplamasına neden olur. Çevrimler (Inversions) notaların sırasını alt üst etmektir. 1. Çevrimde kök nota en üste alınır (E-G-C), 2. Çevrimde ise 3'lü nota da üste alınır (G-C-E). Bu sayede akor geçişleri pürüzsüzleşir.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Elinde Mavi, Kırmızı ve Sarı renkli 3 Lego parçası var. Hangi rengi en alta, hangisini en üste koyarsan koy bu hala aynı üç parçalı lego kulesidir. Çevrimler de budur, malzemeler aynıdır ama inşa şekli (sıralama) değiştiği için görünümü yumuşar.</p>",
        questions: [
            { q: "C-E-G akorunu E-G-C olarak basmaya ne ad verilir?", options: ["1. Çevrim (1st Inversion)", "Kök Durum", "2. Çevrim"], a: "1. Çevrim (1st Inversion)", e: "1. Çevrim (1st Inversion) bu kavramın doğru karşılığıdır. Kök Durum ise farklı bir terimdir." },
            { q: "Piyanoda çevrim yapmanın en büyük pratik faydası nedir?", options: ["Akorlar arası geçerken elin zıplamasını engellemek (Voice leading)", "Sesi daha tiz yapmak", "Tuşları korumak"], a: "Akorlar arası geçerken elin zıplamasını engellemek (Voice leading)", e: "Akorlar arası geçerken elin zıplamasını engellemek (Voice leading) — bu tanım bu kavramı en doğru şekilde açıklar." },
            { q: "Kök notası G (Sol) olan ve en altta yer alan C Majör akoru (G-C-E) hangi çevrimdir?", options: ["2. Çevrim (2nd Inversion)", "1. Çevrim", "Kök Durum"], a: "2. Çevrim (2nd Inversion)", e: "2. Çevrim (2nd Inversion) doğrudur. 1. Çevrim ve Kök Durum bu bağlamda geçerli değildir." }
        ]
    },
    {
        id: 17, title: "17. Arpej Çalımı (Arpeggios)",
        content: "<p>Akor notalarına aynı anda (blok halinde) vurmak yerine onları sırayla tek tek çalma tekniğidir. Piyano repertuvarının temelidir. Genellikle sol el geniş arpejlerle bas eşliğini oluştururken sağ el melodiyi çalar. Beethoven'ın Moonlight Sonata eseri arpej kullanımının en iyi örneğidir.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Bir kova suyu masanın üzerine aniden 'şap' diye dökmek blok akordur. Suyu musluktan ince bir ip gibi yavaş yavaş akıtmak ise arpejdir. Melodik bir akıcılık ve su dalgası hissi verir.</p>",
        questions: [
            { q: "Akor notalarının aynı anda değil, sırayla çalınmasına ne denir?", options: ["Arpej (Arpeggio)", "Staccato", "Gam (Scale)"], a: "Arpej (Arpeggio)", e: "Arpej (Arpeggio) bu kavramın doğru karşılığıdır. Staccato ise farklı bir terimdir." },
            { q: "Arpej çalımı müziğe genelde ne hissiyatı katar?", options: ["Akıcı bir dalga ve melodik genişlik", "Sert ve vurmalı", "Sessizlik"], a: "Akıcı bir dalga ve melodik genişlik", e: "Akıcı bir dalga ve melodik genişlik doğru seçenektir. Sert ve vurmalı ise bu bağlamda uygun değildir." },
            { q: "Aynı anda tüm akor notalarına tek hamlede basmaya ne ad verilir?", options: ["Blok Akor (Block Chord)", "Arpej", "Inversion"], a: "Blok Akor (Block Chord)", e: "Blok Akor (Block Chord) bu kavramın doğru karşılığıdır. Arpej ise farklı bir terimdir." }
        ]
    },
    { id: 18, title: "18. İki Elin Bağımsızlığı (Hand Independence)", content: "<p>Piyano çalmanın en büyük zorluğudur. Sol el belirli bir ritim ve kalıpta (örneğin yürüyen baslar veya arpejler) hareket ederken, sağ elin ondan tamamen farklı bir ritimde ve düzende melodi çalabilmesi yeteneğidir. Beyin loblarının birbirinden bağımsız komutlar göndermesini gerektirir.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Bu, sağ elinizle kafanızı ritmik olarak okşarken sol elinizle karnınızı dairesel olarak sıvazlamaya benzer. Başta beyniniz kilitlenir ama pratikle (yavaş çalışarak) iki elin komutları birbirinden koparılır ve özgürleşir.</p>", questions: [{ q: "Piyano çalarken iki elin farklı ritim ve işleri yapabilmesine ne denir?", options: ["Bağımsızlık (Independence)", "Polifoni", "Deşifre"], a: "Bağımsızlık (Independence)", e: "Bağımsızlık (Independence) bu kavramın doğru karşılığıdır. Polifoni ise farklı bir terimdir." }, { q: "Bu yetenek en iyi nasıl kazanılır?", options: ["Çok yavaş tempoda ve elleri ayrı ayrı çalışarak", "Hızlıca ezberleyerek", "Sadece sağ elle çalarak"], a: "Çok yavaş tempoda ve elleri ayrı ayrı çalışarak", e: "Çok yavaş tempoda ve elleri ayrı ayrı çalışarak — bu sorunun bağlamında en doğru açıklamadır." }, { q: "Piyanoda genelde hangi el eşlik (ritim/bas), hangi el melodi çalar?", options: ["Sol el eşlik, Sağ el melodi", "Sağ el eşlik, Sol el melodi", "İkisi de melodi"], a: "Sol el eşlik, Sağ el melodi", e: "Sol el eşlik, Sağ el melodi doğrudur. Sağ el eşlik, Sol el melodi ve İkisi de melodi bu bağlamda geçerli değildir." }] },
    { id: 19, title: "19. Polifoni ve Kontrpuan Piyanoda", content: "<p>Polifoni, 'çok seslilik' demektir. Piyanoda sadece bir melodi ve ona eşlik eden akorlar çalmak (Homofoni) yerine, aynı anda iki veya daha fazla tamamen bağımsız ana melodinin iç içe geçerek çalınmasıdır. Bach'ın Füg'leri bunun en zirve noktasıdır.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Piyanoda polifoni çalmak, aynı masada oturan iki kişinin aynı anda farklı birer masal anlatması ve bu iki farklı masalın dinleyicide tek bir büyüleyici hikayeye dönüşmesi gibidir.</p>", questions: [{ q: "Piyanoda aynı anda birden fazla bağımsız ana melodinin çalınmasına ne denir?", options: ["Polifoni (Çok seslilik)", "Homofoni", "Monofoni"], a: "Polifoni (Çok seslilik)", e: "Polifoni (Çok seslilik) bu kavramın doğru karşılığıdır. Homofoni ise farklı bir terimdir." }, { q: "Polifoni ustası kabul edilen ve Füg formunu şaha kaldıran besteci kimdir?", options: ["J.S. Bach", "Chopin", "Mozart"], a: "J.S. Bach", e: "J.S. Bach — bu kişi/grup söz konusu alanda en önemli isimdir." }, { q: "Sadece tek bir melodi ve arkasında akorlarla eşlik edilen stile ne denir?", options: ["Homofoni", "Polifoni", "Atonal"], a: "Homofoni", e: "Homofoni bu kavramın doğru karşılığıdır. Polifoni ise farklı bir terimdir." }] },
    { id: 20, title: "20. Deşifre (Sight-Reading)", content: "<p>Bir nota kağıdını hayatında ilk defa önüne koyduğunda, önceden hiçbir hazırlık veya ezber yapmadan, parçayı notadan anında okuyarak iki elle birden çalabilme yeteneğidir. Müzisyenliğin en prestijli becerilerinden biridir.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Deşifre yapmak, hayatında hiç okumadığın bir kitabı eline alıp, hiç teklemeden, vurguları ve duygusuyla yüksek sesle kalabalığa okumaktır. Göz daima çaldığın ölçüden bir sonraki ölçüyü taramalıdır.</p>", questions: [{ q: "İlk defa görülen bir notayı hazırlıksız anında çalıp okuma yeteneğine ne denir?", options: ["Deşifre (Sight-Reading)", "Ezber (Memorization)", "Doğaçlama"], a: "Deşifre (Sight-Reading)", e: "Deşifre (Sight-Reading) bu kavramın doğru karşılığıdır. Ezber (Memorization) ise farklı bir terimdir." }, { q: "İyi bir deşifre yapmak için gözler nerede olmalıdır?", options: ["Çalınan ölçünün her zaman ilerisinde (bir sonraki ölçüde)", "Tam olarak basılan notada", "Ellerde/Tuşlarda"], a: "Çalınan ölçünün her zaman ilerisinde (bir sonraki ölçüde)", e: "Çalınan ölçünün her zaman ilerisinde (bir sonraki ölçüde) — bu, söz konusu öğenin doğru konumudur/yeridir." }, { q: "Deşifrenin en büyük faydası nedir?", options: ["Yeni eserleri anında öğrenip provalara hazır olmak", "Sesi güzelleştirmek", "Piyanonun ömrünü uzatmak"], a: "Yeni eserleri anında öğrenip provalara hazır olmak", e: "Yeni eserleri anında öğrenip provalara hazır olmak — bu tanım bu kavramı en doğru şekilde açıklar." }] },
    { id: 21, title: "21. Dinamik Kontrolü Piyanoda", content: "<p>Piyanonun tam adı 'Pianoforte'dir, yani hem yumuşak (piano) hem de güçlü (forte) çalabilen alet demektir. Çekicin tele vurma hızı parmağınızın tuşa basma hızıyla doğru orantılıdır. Bir eserin duygusu, tuşlara uyguladığınız bu hassas dinamik (şiddet) kontrolüyle ortaya çıkar.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Arabadaki gaz pedalı gibidir. Eğer pedala hep aynı şiddette basarsan araba dümdüz ve sıkıcı gider. Ama bazen usulca basıp bazen köklemek (dinamik kontrolü), sürüşe (müziğe) ruh ve aksiyon katar.</p>", questions: [{ q: "Piyanonun adındaki 'Piano' ve 'Forte' kelimeleri ne anlama gelir?", options: ["Yumuşak ve Güçlü", "Hızlı ve Yavaş", "Büyük ve Küçük"], a: "Yumuşak ve Güçlü", e: "Yumuşak ve Güçlü doğru seçenektir. Hızlı ve Yavaş ise bu bağlamda uygun değildir." }, { q: "Sesi daha gür (Forte) çıkarmak için piyanoda ne yapılmalıdır?", options: ["Tuşlara daha hızlı ve ivmeli basılmalıdır", "Pedala basılmalıdır", "Tuşlara daha yavaş basılmalıdır"], a: "Tuşlara daha hızlı ve ivmeli basılmalıdır", e: "Tuşlara daha hızlı ve ivmeli basılmalıdır doğru seçenektir. Pedala basılmalıdır ise bu bağlamda uygun değildir." }, { q: "Dinamik kontrolü müziğe ne katar?", options: ["Duygu, karakter ve ifade", "Bozuk akort", "Sadece uzunluk"], a: "Duygu, karakter ve ifade", e: "Duygu, karakter ve ifade — bu, söz konusu öğenin temel işlevi/katkısıdır." }] },
    { id: 22, title: "22. Legato Çalım", content: "<p>Notaların birbirine hiç boşluk kalmadan, pürüzsüzce bağlanarak çalınmasıdır. Piyanoda legato yapmak için, bir sonraki tuşa basana kadar önceki tuşu bırakmamanız, tam basma anında önceki tuştan parmağınızı usulca kaldırmanız gerekir. Parmaklar adeta tuşlar üzerinde yürür.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Örümcek Adam'ın binalar arasında ağ atarak ilerlemesi gibidir. Bir sonraki binaya (tuşa) ağını yapıştırmadan önceki binadaki ağını bırakmaz. Böylece hiç yere düşmeden (sessizliğe girmeden) havada asılı kalarak akıp gider.</p>", questions: [{ q: "Notaları birbirine pürüzsüzce bağlayarak çalmaya ne denir?", options: ["Legato", "Staccato", "Marcato"], a: "Legato", e: "Legato bu kavramın doğru karşılığıdır. Staccato ise farklı bir terimdir." }, { q: "Legato çalarken parmaklar nasıl hareket etmelidir?", options: ["Yeni tuşa basana kadar eski tuş bırakılmamalıdır", "İki tuş arasında zıplamalıdır", "Hepsi aynı anda bırakılmalıdır"], a: "Yeni tuşa basana kadar eski tuş bırakılmamalıdır", e: "Yeni tuşa basana kadar eski tuş bırakılmamalıdır — bu sorunun bağlamında en doğru açıklamadır." }, { q: "Sustain pedalı olmadan legato yapılabilir mi?", options: ["Evet, sadece parmak tekniğiyle yapılabilir", "Hayır, pedal şarttır", "Sadece klavsende yapılır"], a: "Evet, sadece parmak tekniğiyle yapılabilir", e: "Evet, sadece parmak tekniğiyle yapılabilir doğru seçenektir. Hayır, pedal şarttır ise bu bağlamda uygun değildir." }] },
    { id: 23, title: "23. Staccato Çalım", content: "<p>Legatonun tam zıttıdır. Notaların çok kısa, kesik kesik ve zıplayarak çalınmasıdır. Tuşa bastığınız an parmağınızı anında havaya kaldırırsınız. Notaların üzerinde küçük bir nokta (.) ile gösterilir ve müziğe oyuncu, enerjik veya gergin bir hava katar.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Parmak uçlarının sobaya değmesi gibidir. Tuşun (sobanın) kızgın olduğunu düşün; bastığın an yanmamak için elini anında refleksle yukarı çekersin. Çıkan ses kısa, keskin ve refleksiftir.</p>", questions: [{ q: "Notaların kısa, kesik ve zıplayarak çalınmasına ne denir?", options: ["Staccato", "Legato", "Tenuto"], a: "Staccato", e: "Staccato bu kavramın doğru karşılığıdır. Legato ise farklı bir terimdir." }, { q: "Staccato notaların üzerinde hangi işaret bulunur?", options: ["Nokta (.)", "Kısa çizgi (-)", "Virgül (,)"], a: "Nokta (.)", e: "Nokta (.) doğrudur. Kısa çizgi (-) ve Virgül (,) bu bağlamda geçerli değildir." }, { q: "Staccato çalımı için fiziksel hareket nasıldır?", options: ["Tuşa basar basmaz anında havaya çekilir", "Tuşta uzun süre beklenir", "Sadece siyah tuşlara basılır"], a: "Tuşa basar basmaz anında havaya çekilir", e: "Tuşa basar basmaz anında havaya çekilir — bu sorunun bağlamında en doğru açıklamadır." }] },
    { id: 24, title: "24. Rubato Tekniği", content: "<p>Zamanı çalmak (esnetmek) anlamına gelir. Robotik ve metronomik bir zamanlamayla çalmak yerine, ifadenin doruk noktalarında tempoyu hafifçe yavaşlatıp, sonra o çalınan zamanı geri vermek için hafifçe hızlanmaktır. Romantik dönem eserlerinde (özellikle Chopin) çok kullanılır.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Rubato, rüzgarda sallanan bir ağaç dalı gibidir. Kökleri (temel metronom) sağlamdır ama üst dallar rüzgarın esişine göre bir sağa bir sola esneyerek (yavaşlayıp hızlanarak) organik ve duygusal bir dans eder.</p>", questions: [{ q: "Tempoyu duygusal ifade için anlık esnetmeye (yavaşlatıp hızlandırmaya) ne denir?", options: ["Rubato", "Crescendo", "Legato"], a: "Rubato", e: "Rubato bu kavramın doğru karşılığıdır. Crescendo ise farklı bir terimdir." }, { q: "Rubato terimi hangi dönemin müzikleriyle özdeşleşmiştir?", options: ["Romantik Dönem (Örn: Chopin)", "Barok Dönem", "Elektronik Müzik"], a: "Romantik Dönem (Örn: Chopin)", e: "Romantik Dönem (Örn: Chopin) doğrudur. Barok Dönem ve Elektronik Müzik bu bağlamda geçerli değildir." }, { q: "Rubato yapan bir piyanist nasıl çalar?", options: ["Duyguya göre zamanı hafifçe ileri geri esneterek", "Sürekli metronomla robot gibi", "Notaları değiştirerek"], a: "Duyguya göre zamanı hafifçe ileri geri esneterek", e: "Duyguya göre zamanı hafifçe ileri geri esneterek — bu sorunun bağlamında en doğru açıklamadır." }] },
    { id: 25, title: "25. Voicing (Akor Dizilimi)", content: "<p>Bir akordaki (örneğin 4 veya 5 notalı karmaşık bir caz akoru) notaları, piyanoda sol ve sağ ele nasıl dağıttığınıza Voicing denir. Eğer notaları birbirine çok yakın (sıkışık) basarsanız Closed Voicing, notaları klavyenin en soluyla en sağına genişçe yayarak basarsanız Open Voicing yapmış olursunuz.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Voicing, bir odadaki mobilyaları yerleştirmek gibidir. Tüm mobilyaları (notaları) odanın tam ortasına sıkıştırırsan boğucu olur (Closed), ama köşelere ve geniş alanlara dengeli dağıtırsan ferah ve gösterişli (Open) bir alan elde edersin.</p>", questions: [{ q: "Bir akoru oluşturan notaların ellere ve klavyeye dağıtılış şekline ne denir?", options: ["Voicing", "Arpej", "Fingering"], a: "Voicing", e: "Voicing bu kavramın doğru karşılığıdır. Arpej ise farklı bir terimdir." }, { q: "Notaların klavyeye çok geniş bir aralıkta dağıtılmasına ne ad verilir?", options: ["Open Voicing (Açık Dizilim)", "Closed Voicing", "Kümeleme"], a: "Open Voicing (Açık Dizilim)", e: "Open Voicing (Açık Dizilim) bu kavramın doğru karşılığıdır. Closed Voicing ise farklı bir terimdir." }, { q: "Caz müziğinde Voicing neden çok önemlidir?", options: ["Aynı akorun tamamen farklı ve zengin tınlamasını sağladığı için", "Şarkıyı hızlandırdığı için", "Sesi kapattığı için"], a: "Aynı akorun tamamen farklı ve zengin tınlamasını sağladığı için", e: "Aynı akorun tamamen farklı ve zengin tınlamasını sağladığı için — bu, söz konusu durumun temel nedenidir/amacıdır." }] },
    { id: 26, title: "26. Melodiyi Öne Çıkarmak (Voicing the Melody)", content: "<p>Piyanoda sağ el ile bir akor basarken, o akorun içindeki en üst notanın (genellikle serçe parmağın bastığı nota) melodiyi oluşturması durumunda, diğer parmakların kuvvetini azaltıp tüm ağırlığı serçe parmağına verme tekniğidir. Bu sayede kalabalık akorlar içinde melodi şarkı söylüyormuş gibi öne çıkar.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Bu durum, kalabalık bir koroda arka plandaki vokalistlerin (akor notaları) sesini kısıp, en öndeki ana solistin (serçe parmağındaki melodi) mikrofonunun sesini sonuna kadar açmak gibidir.</p>", questions: [{ q: "Akorun en üst notasını diğer notalardan daha baskın çalmaya ne ad verilir?", options: ["Melodiyi öne çıkarmak (Voicing the Melody)", "Staccato", "Susturmak"], a: "Melodiyi öne çıkarmak (Voicing the Melody)", e: "Melodiyi öne çıkarmak (Voicing the Melody) bu kavramın doğru karşılığıdır. Staccato ise farklı bir terimdir." }, { q: "Genellikle bu işi sağ elin hangi parmağı üstlenir?", options: ["Serçe veya yüzük parmağı (Dış parmaklar)", "Başparmak", "Orta parmak"], a: "Serçe veya yüzük parmağı (Dış parmaklar)", e: "Serçe veya yüzük parmağı (Dış parmaklar) doğrudur. Başparmak ve Orta parmak bu bağlamda geçerli değildir." }, { q: "Diğer notalar (eşlik notaları) nasıl çalınmalıdır?", options: ["Daha hafif ve arka planda (kısık sesle)", "Aynı sertlikte", "Daha güçlü"], a: "Daha hafif ve arka planda (kısık sesle)", e: "Daha hafif ve arka planda (kısık sesle) — bu sorunun bağlamında en doğru açıklamadır." }] },
    { id: 27, title: "27. Caz Komping (Comping)", content: "<p>'Accompanying' (Eşlik Etme) kelimesinin cazdaki kısaltmasıdır. Caz piyanisti, saksafon veya trompet solosuna eşlik ederken dümdüz ritimlerle akor basmaz; solistin çaldığı melodiye göre boşlukları dolduran, reaktif, düzensiz ve son derece senkoplu akor darbeleri vurur.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Komping yapan piyanist, ringdeki bir boksörün (solist) antrenörü gibidir. Boksör yumruk atarken antrenör ona ritmik olarak dışarıdan 'vur, bekle, şimdi geç' diyerek anlık tepkilerle cesaret ve boşluk desteği verir.</p>", questions: [{ q: "Cazda soliste anlık ve düzensiz ritimlerle akor eşliği yapmaya ne denir?", options: ["Comping", "Soloing", "Walking Bass"], a: "Comping", e: "Comping bu kavramın doğru karşılığıdır. Soloing ise farklı bir terimdir." }, { q: "Comping'in kelime kökeni nereden gelir?", options: ["Accompanying (Eşlik Etme)", "Composing (Beste)", "Computer"], a: "Accompanying (Eşlik Etme)", e: "Accompanying (Eşlik Etme) — bu, söz konusu öğenin doğru konumudur/yeridir." }, { q: "Comping çalarken ritim nasıldır?", options: ["Reaktif, senkoplu ve düzensiz", "Sürekli 4/4'lük robotik metronom", "Hiç akor basılmaz"], a: "Reaktif, senkoplu ve düzensiz", e: "Reaktif, senkoplu ve düzensiz — bu sorunun bağlamında en doğru açıklamadır." }] },
    { id: 28, title: "28. Bas Yürüyüşleri (Walking Bass)", content: "<p>Özellikle kontrbasın olmadığı caz triolarında, piyanistin sol eliyle her bir vuruşta bir nota çalarak sürekli hareket eden (yürüyen) bas çizgileri üretmesidir. Akorların geçiş tonlarını kullanarak armonik bir temel sağlar ve hiç durmaz.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Yürüyen bas, şarkının altından sürekli ve kararlı bir şekilde akan güçlü bir nehir gibidir. Üstte tekneler (sağ el melodisi) takla da atsa, batsa da çıksa da o nehir ritmi daima ileri doğru taşır.</p>", questions: [{ q: "Piyanistin sol eliyle sürekli hareket eden ritmik bas hatları çalmasına ne denir?", options: ["Walking Bass (Yürüyen Bas)", "Arpej", "Tremolo"], a: "Walking Bass (Yürüyen Bas)", e: "Walking Bass (Yürüyen Bas) bu kavramın doğru karşılığıdır. Arpej ise farklı bir terimdir." }, { q: "Walking Bass genelde hangi ritmik birimle çalınır?", options: ["Her vuruşa bir dörtlük nota (Kesintisiz yürüyüş)", "Sadece 1. vuruşlara", "Çok hızlı 64'lüklerle"], a: "Her vuruşa bir dörtlük nota (Kesintisiz yürüyüş)", e: "Her vuruşa bir dörtlük nota (Kesintisiz yürüyüş) doğrudur. Sadece 1. vuruşlara ve Çok hızlı 64'lüklerle bu bağlamda geçerli değildir." }, { q: "Hangi durumda piyanist bu tekniği kullanmak zorunda kalır?", options: ["Grupta bir kontrbas/bas gitarist yoksa", "Sadece yalnız çalarken", "Sahnede elektrik kesilirse"], a: "Grupta bir kontrbas/bas gitarist yoksa", e: "Grupta bir kontrbas/bas gitarist yoksa doğrudur. Sadece yalnız çalarken ve Sahnede elektrik kesilirse bu bağlamda geçerli değildir." }] },
    { id: 29, title: "29. Glissando Piyanoda", content: "<p>Parmağın tırnak ucu veya kaygan bir yüzeyi kullanılarak, klavye boyunca sağa (tiz) veya sola (pes) doğru hiç duraksamadan tüm tuşlara sürtünerek hızla kayılmasıdır. Gösterişli, patlayıcı bir efekt yaratır (Jerry Lee Lewis'in ikonik hareketidir).</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Piyanoda glissando yapmak, elindeki bir tahta parçasıyla çitlerin (tuşların) üzerinden hızla koşarken tırrtt diye ses çıkararak kaymak gibidir. Hem eğlenceli hem de aşırı dikkat çekicidir.</p>", questions: [{ q: "Tırnak ucuyla tuşlar üzerinde boydan boya hızla kaymaya ne denir?", options: ["Glissando", "Sforzando", "Pizzicato"], a: "Glissando", e: "Glissando bu kavramın doğru karşılığıdır. Sforzando ise farklı bir terimdir." }, { q: "Piyanoda glissando yaparken en çok neye dikkat edilmelidir?", options: ["Parmak derisini yaralamamak için tırnak ucu veya doğru açı kullanmaya", "Tuşlara çok sert vurmaya", "Pedala basmamaya"], a: "Parmak derisini yaralamamak için tırnak ucu veya doğru açı kullanmaya", e: "Parmak derisini yaralamamak için tırnak ucu veya doğru açı kullanmaya doğru seçenektir. Tuşlara çok sert vurmaya ise bu bağlamda uygun değildir." }, { q: "Glissando genellikle müziğe nasıl bir etki katar?", options: ["Patlayıcı, şov ve Rock'n Roll havası", "Çok hüzünlü ve ağlak", "Sıradan bir geçiş"], a: "Patlayıcı, şov ve Rock'n Roll havası", e: "Patlayıcı, şov ve Rock'n Roll havası — bu, söz konusu kavramın yarattığı karakteristik duygusal etkidir." }] },
    { id: 30, title: "30. Tremolo ve Tril (Trill) Piyanoda", content: "<p>Tril (Trill), birbirine komşu iki tuşun parmaklarla (genelde 2. ve 3. parmak) inanılmaz bir hızla ardı ardına çalınmasıdır. Tremolo ise birbirine daha uzak iki notanın (örneğin bir oktav) bilek hareketiyle sağa sola sallanarak çok hızlı çalınmasıdır. İkisi de sesi uzatıp dalgalandırır.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Tril, bir kuşun ince ve neşeli şakıması (titremesi) gibidir. Tremolo ise eline aldığın bir davul tokmağını iki duvar (uzak tuşlar) arasında deli gibi sağa sola savurmaktır; daha kaba ve hacimli bir gürültü yaratır.</p>", questions: [{ q: "İki komşu notanın çok hızlı ardı ardına çalınmasına ne denir?", options: ["Tril (Trill)", "Tremolo", "Arpej"], a: "Tril (Trill)", e: "Tril (Trill) bu kavramın doğru karşılığıdır. Tremolo ise farklı bir terimdir." }, { q: "Tremolo'nun trilden temel farkı nedir?", options: ["Daha uzak mesafedeki (örn: oktav) iki nota arasında yapılması", "Daha yavaş olması", "Sadece siyah tuşlarda yapılması"], a: "Daha uzak mesafedeki (örn: oktav) iki nota arasında yapılması", e: "Daha uzak mesafedeki (örn: oktav) iki nota arasında yapılması — bu iki kavram arasındaki en belirgin ve temel farktır." }, { q: "Tremolo piyanoda teknik olarak nasıl sağlanır?", options: ["Bileğin hızlıca sağa sola rotasyon (dönme) hareketiyle", "Kolların tamamen havaya kalkmasıyla", "Sadece başparmakla"], a: "Bileğin hızlıca sağa sola rotasyon (dönme) hareketiyle", e: "Bileğin hızlıca sağa sola rotasyon (dönme) hareketiyle — bu sorunun bağlamında en doğru açıklamadır." }] },
    { id: 31, title: "31. Sentezleyici Osilatörleri (Oscillators)", content: "<p>Bir Synthesizer'ın kalbidir. Sesin ilk üretildiği kaynaktır ve elektrik voltajını bir ses dalgasına çevirir. Temel dalga formları vardır: Sinüs (çok pürüzsüz), Kare (Nintendo gibi oyunlu), Testere/Saw (Çok keskin ve zengin) ve Üçgen dalga.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Osilatörler bir yemeğin ana malzemesidir. Aşçı (sentezleyici) önce temeli seçer: Et mi (Testere dalga), tavuk mu (Kare dalga) yoksa sebze mi (Sinüs) pişirecek? Sesin hamuru buradan gelir.</p>", questions: [{ q: "Sentezleyicide sesi (dalgayı) ilk üreten elektronik kaynağa ne denir?", options: ["Osilatör (Oscillator)", "Filtre", "Klavye"], a: "Osilatör (Oscillator)", e: "Osilatör (Oscillator) bu kavramın doğru karşılığıdır. Filtre ise farklı bir terimdir." }, { q: "Çok parlak ve keskin olan, üflemeli veya yaylı sesleri taklit eden dalga formu hangisidir?", options: ["Testere Dalga (Sawtooth)", "Sinüs Dalga (Sine)", "Dümdüz çizgi"], a: "Testere Dalga (Sawtooth)", e: "Testere Dalga (Sawtooth) doğrudur. Sinüs Dalga (Sine) ve Dümdüz çizgi bu bağlamda geçerli değildir." }, { q: "Eski 8-bit atari oyunlarının (Mario vs.) karakteristik sesi hangi dalgadan gelir?", options: ["Kare Dalga (Square)", "Sinüs Dalga", "Üçgen Dalga"], a: "Kare Dalga (Square)", e: "Kare Dalga (Square) doğrudur. Sinüs Dalga ve Üçgen Dalga bu bağlamda geçerli değildir." }] },
    { id: 32, title: "32. Sentezleyici Filtreleri (Filters)", content: "<p>Osilatörden çıkan ham ve çok parlak (gürültülü) sesi yontmak için kullanılır. En yaygını Low-Pass (LPF) filtredir; sadece pes (kalın) frekansların geçmesine izin verir, üstteki cırtlak tizleri keserek sesi yumuşatır ve daha müzikal hale getirir.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Filtre, parlak ve göz alan bir güneşe karşı taktığın güneş gözlüğüdür. Işık (ses) hala oradadır ama gözlüğü (filtreyi) ne kadar kapatırsan, parlaklığı o kadar keser ve seni rahatlatır.</p>", questions: [{ q: "Sentezleyicide sesin parlaklığını/tizlerini kesip yontan bölüme ne denir?", options: ["Filtre (Filter)", "Osilatör", "LFO"], a: "Filtre (Filter)", e: "Filtre (Filter) bu kavramın doğru karşılığıdır. Osilatör ise farklı bir terimdir." }, { q: "Low-Pass Filter (LPF) ne işe yarar?", options: ["Sadece pes/kalın frekansları geçirir, tizleri keser", "Sadece tizleri geçirir", "Sesi tamamen kapatır"], a: "Sadece pes/kalın frekansları geçirir, tizleri keser", e: "Sadece pes/kalın frekansları geçirir, tizleri keser — bu, söz konusu öğenin temel işlevi/katkısıdır." }, { q: "Filtre tamamen açılırsa (Cutoff en üstte) ses nasıl duyulur?", options: ["Tüm parlaklığı ve cırtlaklığıyla", "Çok boğuk", "Hiç duyulmaz"], a: "Tüm parlaklığı ve cırtlaklığıyla", e: "Tüm parlaklığı ve cırtlaklığıyla — bu, söz konusu kavramın yarattığı karakteristik duygusal etkidir." }] },
    { id: 33, title: "33. Envelope (ADSR: Attack, Decay, Sustain, Release)", content: "<p>Bir tuşa bastığınız an ile bıraktığınız an arasında sesin hacminin (Volume) zaman içinde nasıl davranacağını çizer. Attack: Ses ne kadar hızlı başlayacak? Decay: Zirveden nereye düşecek? Sustain: Tuş basılıyken hangi seviyede kalacak? Release: Tuş bırakılınca ne kadar uzayıp bitecek?</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> ADSR bir havai fişek gösterisidir. Attack: Fişeğin gökyüzüne fırlama hızıdır. Decay: Fişeğin patlayıp asıl şeklini almasıdır. Sustain: O parıltının havada asılı kaldığı süredir. Release: Küllerin yavaşça sönerek yere düşmesidir.</p>", questions: [{ q: "ADSR zarfında (Envelope) tuşa basıldığı an sesin gelme hızını belirleyen ayar nedir?", options: ["Attack (Saldırı)", "Release", "Sustain"], a: "Attack (Saldırı)", e: "Attack (Saldırı) — bu tanım bu kavramı en doğru şekilde açıklar." }, { q: "Tuş bırakıldıktan sonra sesin yankılanarak bitme süresini ne belirler?", options: ["Release (Bırakma)", "Decay", "Attack"], a: "Release (Bırakma)", e: "Release (Bırakma) doğru seçenektir. Decay ise bu bağlamda uygun değildir." }, { q: "ADSR genelde sentezleyicide neyi şekillendirir?", options: ["Sesin hacminin (Volume) zaman içindeki haritasını", "Sadece notanın yüksekliğini", "Cihazın rengini"], a: "Sesin hacminin (Volume) zaman içindeki haritasını", e: "Sesin hacminin (Volume) zaman içindeki haritasını — bu, söz konusu öğenin temel işlevi/katkısıdır." }] },
    { id: 34, title: "34. LFO (Low Frequency Oscillator)", content: "<p>İnsan kulağının duyamayacağı kadar düşük bir frekansta (örn: 2-5 Hz) titreşen ve sesi değil, sentezleyicinin ayarlarını (sesin şiddetini veya perdesini) görünmez bir el gibi otomatik olarak ritmik şekilde sallayan/dalgalandıran modülatördür. Vibrato ve Dubstep 'Wobble' baslarını yapar.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> LFO, stüdyoda ses düğmesini sürekli ve ritmik olarak milimetrik şekilde açıp kapatan görünmez küçük bir robottur. Senin yerine sese dalgalanma katar.</p>", questions: [{ q: "Sesi otomatik ve ritmik olarak dalgalandıran görünmez modülatöre ne denir?", options: ["LFO (Low Frequency Oscillator)", "ADSR", "Filtre"], a: "LFO (Low Frequency Oscillator)", e: "LFO (Low Frequency Oscillator) bu kavramın doğru karşılığıdır. ADSR ise farklı bir terimdir." }, { q: "LFO, notanın yüksekliğine (Pitch) bağlanırsa ortaya ne çıkar?", options: ["Vibrato (Dalgalı ses)", "Sessizlik", "Daha yüksek ses"], a: "Vibrato (Dalgalı ses)", e: "Vibrato (Dalgalı ses) doğru seçenektir. Sessizlik ise bu bağlamda uygun değildir." }, { q: "LFO'nun kendi frekansını (titreşimini) duyabilir miyiz?", options: ["Hayır, insanın duyma sınırının altındadır", "Evet, hep duyarız", "Sadece amfiden duyarız"], a: "Hayır, insanın duyma sınırının altındadır", e: "Hayır, insanın duyma sınırının altındadır doğru seçenektir. Evet, hep duyarız ise bu bağlamda uygun değildir." }] },
    { id: 35, title: "35. Pitch Bend ve Modülasyon Tekerleği", content: "<p>Neredeyse tüm dijital klavyelerin sol kenarında iki tekerlek (wheel) bulunur. Pitch Bend (yaylı tekerlek) sesi gitar teli büker gibi yarım veya bir tam ses aşağı/yukarı kaydırır ve bırakınca merkeze döner. Modülasyon tekerleği (Mod Wheel) ise yaylı değildir, sese LFO'yu (vibrato) ne kadar karıştıracağınızı ayarladığınız bir debriyaj gibidir.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Pitch Bend, otomobilin direksiyonudur; anlık olarak şeritten (notadan) kayarsın ve bırakınca araba düzelir. Mod Wheel ise silecek koludur; ne kadar açarsan cam o kadar hızlı silinir (titreşim/vibrato artar).</p>", questions: [{ q: "Klavyenin solunda sesi anlık olarak kaydırmaya (bükmeye) yarayan tekerleğin adı nedir?", options: ["Pitch Bend Wheel", "Modulation Wheel", "Volume Knob"], a: "Pitch Bend Wheel", e: "Pitch Bend Wheel bu kavramın doğru karşılığıdır. Modulation Wheel ise farklı bir terimdir." }, { q: "Pitch Bend tekerleği bırakıldığında ne olur?", options: ["Kendi içindeki yay sayesinde sıfır noktasına (orijinal notaya) geri döner", "Kaldığı yerde asılı kalır", "Klavye kapanır"], a: "Kendi içindeki yay sayesinde sıfır noktasına (orijinal notaya) geri döner", e: "Kendi içindeki yay sayesinde sıfır noktasına (orijinal notaya) geri döner doğru seçenektir. Kaldığı yerde asılı kalır ise bu bağlamda uygun değildir." }, { q: "Modulation Wheel (Mod Tekerleği) genelde sese ne eklemek için kullanılır?", options: ["Vibrato veya efekt yoğunluğunu ayarlamak", "Sesi tamamen kapatmak", "Şarkıyı durdurmak"], a: "Vibrato veya efekt yoğunluğunu ayarlamak", e: "Vibrato veya efekt yoğunluğunu ayarlamak doğru seçenektir. Sesi tamamen kapatmak ise bu bağlamda uygun değildir." }] },
    { id: 36, title: "36. Akustik Piyano Akordu ve Bakımı", content: "<p>Bir kuyruklu piyanoda yaklaşık 230 adet aşırı gergin çelik tel bulunur. Bunlar zamanla, nemle ve ısıyla gevşer. Bir piyano müzisyen tarafından değil, özel bir akort anahtarı (tuning lever) kullanan profesyonel piyano akortçuları tarafından, her bir telin milimetrik şekilde sıkılmasıyla (yaklaşık 1.5 saat sürer) akort edilir.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Gitarı akort etmek bisikletin zincirini yağlamak gibidir, 1 dakikada kendin yaparsın. Piyanoyu akort etmek ise bir araba motorunun triger kayışını değiştirmek gibidir, özel aletleri olan usta bir tamirci (akortör) şarttır.</p>", questions: [{ q: "Akustik piyanoların akordunu kim yapar?", options: ["Özel aletleri olan profesyonel piyano akortçuları", "Piyanistin kendisi çalım öncesi", "Sadece fabrikası"], a: "Özel aletleri olan profesyonel piyano akortçuları", e: "Özel aletleri olan profesyonel piyano akortçuları — bu kişi/grup söz konusu alanda en önemli isimdir." }, { q: "Piyanoda ortalama kaç adet çelik tel bulunur?", options: ["Yaklaşık 230", "Sadece 88", "10"], a: "Yaklaşık 230", e: "Yaklaşık 230 doğru değerdir. Bu müzik teorisinde standart olarak kabul edilen bir sayıdır." }, { q: "Piyano akordunu en çok ne bozar?", options: ["Odadaki nem, sıcaklık değişimleri ve zaman", "Çok hızlı çalmak", "Piyanoyu tozlu bırakmak"], a: "Odadaki nem, sıcaklık değişimleri ve zaman", e: "Odadaki nem, sıcaklık değişimleri ve zaman doğru seçenektir. Çok hızlı çalmak ise bu bağlamda uygun değildir." }] },
    { id: 37, title: "37. Transpoze Özelliği (Dijital)", content: "<p>Dijital piyanolar ve klavyelerde bulunan 'Transpose' butonu, çaldığınız notayı beyinsel olarak kaydırır. Örneğin siz hep alıştığınız C Majör (sadece beyaz tuşlar) çalıyorsunuzdur, ancak Transpose'u +2 yaparsanız, klavye dışarıya D Majör (içinde siyah tuşlar olan) sesleri gönderir. Soliste eşlik ederken hayat kurtarır.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Ekranda Türkçe altyazılı bir film izlerken zorlanıyorsan, kumandadan tek tuşa basıp filmin sesini tamamen Türkçe dublaja çevirmek gibidir. Sen aynı filme (aynı tuşlara) bakarsın ama dışarı çıkan dil (nota) değişmiştir.</p>", questions: [{ q: "Dijital piyanoda 'Transpose' özelliği ne işe yarar?", options: ["Tuşların çıkardığı notaları dijital olarak kaydırmaya (pes veya tiz)", "Sesi daha kaliteli yapmaya", "Klavyeyi kapatmaya"], a: "Tuşların çıkardığı notaları dijital olarak kaydırmaya (pes veya tiz)", e: "Tuşların çıkardığı notaları dijital olarak kaydırmaya (pes veya tiz) — bu, söz konusu öğenin temel işlevi/katkısıdır." }, { q: "Bu özellik en çok hangi durumda kullanılır?", options: ["Solistin ses aralığına zor bir ton denk geldiğinde kolayca eşlik etmek için", "Piyano bozulduğunda", "Metronom ayarlarken"], a: "Solistin ses aralığına zor bir ton denk geldiğinde kolayca eşlik etmek için", e: "Solistin ses aralığına zor bir ton denk geldiğinde kolayca eşlik etmek için doğrudur. Piyano bozulduğunda ve Metronom ayarlarken bu bağlamda geçerli değildir." }, { q: "Transpose +2 yapılıp 'Do (C)' tuşuna basılırsa hangi ses çıkar?", options: ["Re (D)", "Do (C)", "Si (B)"], a: "Re (D)", e: "Re (D) doğrudur. Do (C) ve Si (B) bu bağlamda geçerli değildir." }] },
    { id: 38, title: "38. Split ve Layer Özellikleri", content: "<p>Dijital klavyelerin gelişmiş performans özellikleridir. Split (Bölme), klavyenin örneğin sol yarısına Bas Gitar, sağ yarısına Piyano sesi atayarak tek aletten iki farklı enstrüman çalmanızı sağlar. Layer (Katmanlama) ise, bir tuşa bastığınızda hem Piyano hem de Keman sesinin üst üste aynı anda çıkmasını sağlar.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Split, bir pizzanın yarısına sucuklu yarısına peynirli malzeme koymaktır; nereyi yersen o tat gelir. Layer ise, pizzanın her dilimine hem sucuk hem peynir koyup o iki tadın ağzında aynı anda patlamasını sağlamaktır.</p>", questions: [{ q: "Klavyenin sağına farklı, soluna farklı ses atamaya ne denir?", options: ["Split (Bölme)", "Layer", "Transpose"], a: "Split (Bölme)", e: "Split (Bölme) bu kavramın doğru karşılığıdır. Layer ise farklı bir terimdir." }, { q: "Bir tuşa basıldığında aynı anda iki farklı sesin (Örn: Piyano+Keman) çıkmasını sağlayan özellik nedir?", options: ["Layer (Katmanlama)", "Split", "Sustain"], a: "Layer (Katmanlama)", e: "Layer (Katmanlama) — bu iki kavram arasındaki en belirgin ve temel farktır." }, { q: "Split özelliği en çok ne için kullanılır?", options: ["Sol elle bas eşliği yapıp sağ elle melodi çalmak için", "Sesi daha çok açmak için", "Klavyeyi satmak için"], a: "Sol elle bas eşliği yapıp sağ elle melodi çalmak için", e: "Sol elle bas eşliği yapıp sağ elle melodi çalmak için doğru seçenektir. Sesi daha çok açmak için ise bu bağlamda uygun değildir." }] },
    { id: 39, title: "39. Piyano Kaydı Mikrofonlaması", content: "<p>Akustik bir kuyruklu piyanoyu stüdyoda kaydetmek çok zordur çünkü ses tahtası devasadır. Genellikle stereo (ikili) mikrofonlama yapılır: Bir mikrofon tiz (ince) tellerin olduğu bölüme yakın yerleştirilir, diğer mikrofon ise bas (kalın) tellerin olduğu bölüme. Bu sayede piyanoyu kulaklıkla dinlediğinizde geniş bir mekansal duyum elde edilir.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Devasa bir dağ manzarasını tek bir küçük kamerayla çekemezsin. Biri sağdan ormanı, diğeri soldan şelaleyi çeken iki kamera (stereo mikrofon) koyup bu iki görüntüyü birleştirirsen, izleyici kendini tam o dağın ortasında hisseder.</p>", questions: [{ q: "Kuyruklu piyano kaydında genelde kaç mikrofon (Stereo) kullanılır?", options: ["En az 2 (Biri pesler, biri tizler için)", "Sadece 1", "0 (Kablo takılır)"], a: "En az 2 (Biri pesler, biri tizler için)", e: "En az 2 (Biri pesler, biri tizler için) doğru değerdir. Bu müzik teorisinde standart olarak kabul edilen bir sayıdır." }, { q: "Neden iki mikrofon birbirine uzak (bas ve tiz) yerleştirilir?", options: ["Geniş bir stereo (mekansal) duyum ve denge elde etmek için", "Mikrofonlar çok ısınmasın diye", "Kablolar karışmasın diye"], a: "Geniş bir stereo (mekansal) duyum ve denge elde etmek için", e: "Geniş bir stereo (mekansal) duyum ve denge elde etmek için — bu, söz konusu durumun temel nedenidir/amacıdır." }, { q: "Kuyruklu piyanonun kapağı kayıtta genelde nasıl olur?", options: ["Açık (Ses tahtasının ses vermesi için)", "Tamamen kapalı ve kilitli", "Sadece yarım açık"], a: "Açık (Ses tahtasının ses vermesi için)", e: "Açık (Ses tahtasının ses vermesi için) — bu sorunun bağlamında en doğru açıklamadır." }] },
    { id: 40, title: "40. Düzenli Pratik ve Hanon Egzersizleri", content: "<p>Piyano tekniğini geliştirmek, parmak kaslarının (özellikle zayıf olan 4. ve 5. yüzük/serçe parmaklarının) tamamen bağımsız ve eşit güçte olmasını gerektirir. 'Hanon' ve 'Czerny' gibi ustaların yazdığı teknik etüt kitapları, her gün sıkılmadan saatlerce tekrarlanması gereken, kasları inşa eden ağırlık antrenmanlarıdır.</p>", detailedContent: "<p><b>Benzetme (Analogy):</b> Hanon egzersizleri, bir boksörün kum torbasını yumruklaması veya halter kaldırmasıdır. Sahnede gösterişli bir maç (konser) çıkarmak istiyorsan, arkada o sıkıcı ve zorlayıcı kas inşa etme (etüt) sürecinden geçmek zorundasın.</p>", questions: [{ q: "Parmakları güçlendirmek ve eşitlemek için çalınan teknik kitapların en meşhur yazarı kimdir?", options: ["Hanon (veya Czerny)", "Beethoven", "Hans Zimmer"], a: "Hanon (veya Czerny)", e: "Hanon (veya Czerny) — bu kişi/grup söz konusu alanda en önemli isimdir." }, { q: "İnsan elinde piyanoda en zayıf ve geliştirilmesi en zor olan parmaklar hangileridir?", options: ["4. (Yüzük) ve 5. (Serçe) parmaklar", "1. (Başparmak)", "2. (İşaret) parmağı"], a: "4. (Yüzük) ve 5. (Serçe) parmaklar", e: "4. (Yüzük) ve 5. (Serçe) parmaklar doğrudur. 1. (Başparmak) ve 2. (İşaret) parmağı bu bağlamda geçerli değildir." }, { q: "Teknik etütlerin (egzersizlerin) temel amacı nedir?", options: ["Kasları güçlendirmek ve mekanik eşitlik sağlamak", "Konserde seyirciye çalmak", "Piyanoyu akort etmek"], a: "Kasları güçlendirmek ve mekanik eşitlik sağlamak", e: "Kasları güçlendirmek ve mekanik eşitlik sağlamak — bu tanım bu kavramı en doğru şekilde açıklar." }] }
];

var orchestraLessons = [
    {
        id: 1, title: "1. Orkestraya Giriş (Introduction to the Orchestra)",
        content: "<p>Orkestra, yaylılar, tahta üflemeliler, bakır üflemeliler ve vurmalı çalgılar ailelerinin bir araya gelerek tek bir devasa enstrüman gibi tınladığı müzikal topluluktur. Birkaç enstrümandan oluşan oda müziğinin aksine, Senfoni Orkestrası 80 ile 120 arasında müzisyeni barındırır. Orkestranın temel amacı, bestecinin zihnindeki devasa renk ve duygu yelpazesini (ses paletini) dinleyiciye aktarmaktır.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Orkestrayı dev bir mutfak, besteciyi şef aşçı, enstrümanları ise malzemeler olarak düşün. Sadece domates (keman) veya sadece et (trompet) ile yapılan yemekler güzeldir, ama orkestra tüm bu malzemelerin milimetrik oranlarla karıştırılıp dünyanın en zengin ziyafetinin sunulduğu yerdir.</p>",
        questions: [
            { q: "Senfoni orkestrası yaklaşık kaç müzisyenden oluşur?", options: ["80 - 120", "10 - 20", "5 - 10"], a: "80 - 120", e: "80 - 120 doğru değerdir. Bu müzik teorisinde standart olarak kabul edilen bir sayıdır." },
            { q: "Orkestranın temel amacı nedir?", options: ["Bestecinin geniş ses ve renk paletini sunmak", "Sadece ritim tutmak", "Tek bir aleti öne çıkarmak"], a: "Bestecinin geniş ses ve renk paletini sunmak", e: "Bestecinin geniş ses ve renk paletini sunmak — bu tanım bu kavramı en doğru şekilde açıklar." },
            { q: "Aşağıdakilerden hangisi orkestranın 4 temel ailesinden biri değildir?", options: ["Elektronik Sentezleyiciler", "Yaylılar", "Tahta Üflemeliler"], a: "Elektronik Sentezleyiciler", e: "Elektronik Sentezleyiciler doğrudur. Yaylılar ve Tahta Üflemeliler bu bağlamda geçerli değildir." }
        ]
    },
    {
        id: 2, title: "2. Tarihsel Gelişim: Barok Orkestrası",
        content: "<p>Orkestranın kökenleri 1600'lü yıllara (Barok döneme) dayanır. J.S. Bach ve Vivaldi döneminde orkestralar çok küçüktü (15-30 kişi). Temelini yaylı çalgılar ve onlara eşlik eden, sürekli bası (Basso Continuo) çalan bir Klavsen (Harpsichord) oluştururdu. Tahta ve bakır üflemeliler sadece özel renkler katmak için nadiren kullanılırdı ve klarnet henüz icat edilmemişti.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Barok orkestrası küçük bir butik kafe gibidir. Menü (enstrüman çeşidi) dardır, klavsen (Harpsichord) mekanın işletmecisi gibi sürekli arka planda ritim ve akorları tutarak dükkanı ayakta tutar.</p>",
        questions: [
            { q: "Barok orkestrasında sürekli akor ve ritim eşliğini (Basso Continuo) hangi çalgı yapardı?", options: ["Klavsen (Harpsichord)", "Tuba", "Saksafon"], a: "Klavsen (Harpsichord)", e: "Klavsen (Harpsichord) doğrudur. Tuba ve Saksafon bu bağlamda geçerli değildir." },
            { q: "Barok dönemde orkestranın çekirdeğini hangi aile oluştururdu?", options: ["Yaylılar", "Vurmalılar", "Bakır Üflemeliler"], a: "Yaylılar", e: "Yaylılar doğrudur. Vurmalılar ve Bakır Üflemeliler bu bağlamda geçerli değildir." },
            { q: "Barok orkestrasında hangi çalgı henüz icat edilmediği için bulunmazdı?", options: ["Klarnet", "Keman", "Flüt"], a: "Klarnet", e: "Klarnet doğrudur. Keman ve Flüt bu bağlamda geçerli değildir." }
        ]
    },
    {
        id: 3, title: "3. Tarihsel Gelişim: Klasik Dönem",
        content: "<p>1750-1820 yılları arasında Haydn, Mozart ve Beethoven'ın öncülük ettiği Klasik dönemde orkestra standartlaşmaya başladı. Klavsen kullanımdan kalktı, armoni yükünü üflemeliler devraldı. Klarnet orkestraya katıldı. Orkestra 'ikili' (Woodwinds in pairs) sisteme oturdu; yani 2 flüt, 2 obua, 2 klarnet, 2 fagot, 2 korno ve 2 trompet standart hale geldi.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Klasik dönem, orkestranın vahşi doğadan çıkıp askeri bir düzene (simetriye) girmesidir. Her şeyin bir eşi (ikili sistem) vardır. Denge, zarafet ve matematiksel kusursuzluk bu dönemin anayasasıdır.</p>",
        questions: [
            { q: "Klasik dönem orkestrasında üflemeliler genelde kaçarlı gruplar halinde (standart) yazılırdı?", options: ["İkili (Pairs)", "Dörtlü", "Tekli"], a: "İkili (Pairs)", e: "İkili (Pairs) doğru değerdir. Bu müzik teorisinde standart olarak kabul edilen bir sayıdır." },
            { q: "Klasik dönemde orkestradan atılan enstrüman hangisidir?", options: ["Klavsen", "Keman", "Fagot"], a: "Klavsen", e: "Klavsen doğrudur. Keman ve Fagot bu bağlamda geçerli değildir." },
            { q: "Hangi besteciler bu dönemin standartlarını belirlemiştir?", options: ["Haydn ve Mozart", "Hans Zimmer ve John Williams", "Sadece Bach"], a: "Haydn ve Mozart", e: "Haydn ve Mozart doğrudur. Hans Zimmer ve John Williams ve Sadece Bach bu bağlamda geçerli değildir." }
        ]
    },
    {
        id: 4, title: "4. Tarihsel Gelişim: Romantik Dönem",
        content: "<p>19. yüzyılda (Beethoven sonrası, Wagner, Çaykovski) müziğin ifade gücü ve dinamikleri devasa boyutlara ulaştı. Yeni icat edilen pistonlu (valfli) bakır üflemeliler tüm notaları çalabilir hale geldiği için orkestranın kas gücü arttı. Trombon ve Tuba orkestranın daimi üyesi oldu. İkili sistem, üçlü veya dörtlü sisteme çıktı ve orkestra 100 kişiye ulaştı.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Romantik dönem, orkestranın spor salonuna gidip vücut geliştirmesidir. Klasik dönemin o zarif, kibar yapısı yıkılmış; yerine bağıran, ağlayan, dünyayı sarsan duygusal bir dev gelmiştir.</p>",
        questions: [
            { q: "Romantik dönemde bakır üflemelilerin güçlenmesini sağlayan teknolojik icat nedir?", options: ["Piston/Valf sistemi", "Tahta kamışlar", "Elektrikli amfiler"], a: "Piston/Valf sistemi", e: "Piston/Valf sistemi — bu tanım bu kavramı en doğru şekilde açıklar." },
            { q: "Romantik dönemde orkestra boyutu nasıldı?", options: ["Çok büyüdü ve 100 kişiye ulaştı", "Barok dönemden daha küçüldü", "Sadece 10 kişi kaldı"], a: "Çok büyüdü ve 100 kişiye ulaştı", e: "Çok büyüdü ve 100 kişiye ulaştı — bu sorunun bağlamında en doğru açıklamadır." },
            { q: "Hangi çalgılar orkestranın daimi ağır (bas) gücü olarak eklendi?", options: ["Trombon ve Tuba", "Klavsen ve Ud", "Saksafon ve Bateri"], a: "Trombon ve Tuba", e: "Trombon ve Tuba doğrudur. Klavsen ve Ud ve Saksafon ve Bateri bu bağlamda geçerli değildir." }
        ]
    },
    {
        id: 5, title: "5. Orkestra Şefi (Conductor) Ne İş Yapar?",
        content: "<p>Orkestra şefinin görevi sadece metronom gibi ritim tutmak (1-2-3-4) değildir. Şef, eserin temposunu, duygusunu, dinamiklerini (şiddetini) ve girişleri (cuing) yönetir. Yüzlerce kişinin aynı anda aynı 'müzikal yoruma' (interpretation) sahip olmasını sağlayan tek liderdir. 19. yüzyıla kadar şef yoktu, birinci kemancı (Konzertmeister) grubu yönetirdi.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Şef, bir film yönetmenidir. Notalar (senaryo) bellidir, oyuncular (müzisyenler) yeteneklidir ama repliğin öfkeli mi yoksa ağlamaklı mı söyleneceğine, kimin ne zaman sahneye çıkacağına sadece yönetmen (şef) karar verir.</p>",
        questions: [
            { q: "Orkestra şefinin en önemli rolü nedir?", options: ["Eserin temposunu, dengesini ve duygusal yorumunu koordine etmek", "Notaları yazmak", "Bilet satmak"], a: "Eserin temposunu, dengesini ve duygusal yorumunu koordine etmek", e: "Eserin temposunu, dengesini ve duygusal yorumunu koordine etmek — bu tanım bu kavramı en doğru şekilde açıklar." },
            { q: "Eskiden (şeflik icat edilmeden önce) orkestrayı kim yönetirdi?", options: ["Birinci Kemancı (Konzertmeister)", "Seyirci", "Timpani çalan kişi"], a: "Birinci Kemancı (Konzertmeister)", e: "Birinci Kemancı (Konzertmeister) — bu kişi/grup söz konusu alanda en önemli isimdir." },
            { q: "Şefin müzisyenlere tam girecekleri anı işaret etmesine ne denir?", options: ["Cuing (Giriş vermek)", "Bowing", "Tuning"], a: "Cuing (Giriş vermek)", e: "Cuing (Giriş vermek) bu kavramın doğru karşılığıdır. Bowing ise farklı bir terimdir." }
        ]
    },
    {
        id: 6, title: "6. Şefin Bageti (Baton) ve El Hareketleri",
        content: "<p>Şef genellikle sağ elinde Baget (Baton) adı verilen beyaz ince bir çubuk tutar. Sağ el sadece ölçüdeki zamanı (beat pattern) gösterir (Aşağı=1, Sola=2, Sağa=3, Yukarı=4). Sol el ise baget tutmaz; duyguyu, sesin şiddetini (crescendo/decrescendo), uzunluğunu ve belirli çalgıların giriş anlarını kontrol eden 'ifade' elidir.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Şefin sağ eli bir saatin yelkovanı gibidir, zamanın nasıl aktığını milisaniyesine kadar orkestraya gösterir. Sol eli ise kalbin atışıdır; ritmin sert mi, yumuşak mı, öfkeli mi olduğunu belirler.</p>",
        questions: [
            { q: "Şefin sağ eli (baget olan el) temelde neyi kontrol eder?", options: ["Ölçüdeki zamanı ve tempoyu (Beat)", "Müziğin ses yüksekliğini", "Enstrümanların akordunu"], a: "Ölçüdeki zamanı ve tempoyu (Beat)", e: "Ölçüdeki zamanı ve tempoyu (Beat) — bu, söz konusu öğenin temel işlevi/katkısıdır." },
            { q: "Şefin sol eli (bagetsiz el) ne işe yarar?", options: ["Duyguyu, dinamikleri ve ifadeyi şekillendirir", "O da ritim tutar", "Bageti yedekler"], a: "Duyguyu, dinamikleri ve ifadeyi şekillendirir", e: "Duyguyu, dinamikleri ve ifadeyi şekillendirir — bu, söz konusu öğenin temel işlevi/katkısıdır." },
            { q: "Şefin tuttuğu ince çubuğun adı nedir?", options: ["Baton (Baget)", "Arşe", "Tokmak"], a: "Baton (Baget)", e: "Baton (Baget) bu kavramın doğru karşılığıdır. Arşe ise farklı bir terimdir." }
        ]
    },
    {
        id: 7, title: "7. Partisyon (Score) Nedir?",
        content: "<p>Partisyon (Score), orkestradaki tüm enstrümanların notalarının aynı anda alt alta yazıldığı devasa bir kitaptır. Bir orkestra müzisyeni (örn: Flütçü) sadece kendi notasını (Part) okurken, Orkestra Şefi herkesin ne çaldığını aynı anda görebilmek için tüm sayfayı kaplayan bu karmaşık Partisyonu (Full Score) okur.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Partisyon, bir binanın devasa mimari projesi (blueprint) gibidir. Tesisatçı sadece boru planına (kendi notasına), elektrikçi sadece kablo planına bakar ama baş mimar (Şef) tüm binanın (Partisyonun) kesitini aynı anda görmek zorundadır.</p>",
        questions: [
            { q: "Tüm orkestra enstrümanlarının alt alta yazıldığı nota kitabına ne denir?", options: ["Partisyon (Full Score)", "Tablatura", "Repertuvar"], a: "Partisyon (Full Score)", e: "Partisyon (Full Score) bu kavramın doğru karşılığıdır. Tablatura ise farklı bir terimdir." },
            { q: "Orkestra müzisyeni kendi sehpasına konan hangi notayı okur?", options: ["Sadece kendi enstrümanının bölümünü (Part)", "Tüm partisyonu", "Şefin notalarını"], a: "Sadece kendi enstrümanının bölümünü (Part)", e: "Sadece kendi enstrümanının bölümünü (Part) doğrudur. Tüm partisyonu ve Şefin notalarını bu bağlamda geçerli değildir." },
            { q: "Partisyonu baştan sona aynı anda analiz etmesi gereken kişi kimdir?", options: ["Orkestra Şefi", "Solo Kemancı", "Biletçi"], a: "Orkestra Şefi", e: "Orkestra Şefi — bu kişi/grup söz konusu alanda en önemli isimdir." }
        ]
    },
    {
        id: 8, title: "8. Partisyon Düzeni (Score Order)",
        content: "<p>Andrew Hugill'in 'The Orchestra' kitabında belirttiği gibi partisyon düzeni kutsal ve değişmezdir. Sayfanın en üstünden en altına doğru sıralama şöyledir: 1. Tahta Üflemeliler (Woodwinds), 2. Bakır Üflemeliler (Brass), 3. Vurmalılar (Percussion), 4. Varsa Piyano/Arp/Koro, 5. Yaylılar (Strings). Şef bu sırayı ezbere bilir.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Bu dizilim bir dünya haritası gibidir. Şef, trompetin sesini duymak istediğinde sayfanın rastgele bir yerine bakmaz; gözleri otomatik olarak haritanın tam ortasına (bakır üflemelilerin enlemine) kayar. Bu evrensel bir standarttır.</p>",
        questions: [
            { q: "Partisyonun en üst sırasında her zaman hangi aile bulunur?", options: ["Tahta Üflemeliler (Woodwinds)", "Yaylılar (Strings)", "Vurmalılar"], a: "Tahta Üflemeliler (Woodwinds)", e: "Tahta Üflemeliler (Woodwinds) doğrudur. Yaylılar (Strings) ve Vurmalılar bu bağlamda geçerli değildir." },
            { q: "Partisyonun en alt (zemin) kısmında her zaman hangi aile bulunur?", options: ["Yaylılar (Strings)", "Bakır Üflemeliler", "Timpani"], a: "Yaylılar (Strings)", e: "Yaylılar (Strings) doğrudur. Bakır Üflemeliler ve Timpani bu bağlamda geçerli değildir." },
            { q: "Bu standart dizilim neden vardır?", options: ["Şefin binlerce nota içinde saniyeler içinde aradığını bulması için", "Kağıda daha güzel sığdığı için", "Rastgele oluşmuştur"], a: "Şefin binlerce nota içinde saniyeler içinde aradığını bulması için", e: "Şefin binlerce nota içinde saniyeler içinde aradığını bulması için — bu, söz konusu durumun temel nedenidir/amacıdır." }
        ]
    },
    {
        id: 9, title: "9. Tahta Üflemelilerin Partisyon İçi Dizilimi",
        content: "<p>Sadece ana ailelerin değil, o ailenin içindeki enstrümanların da alt alta dizilim kuralı vardır. Tahta üflemelilerde sıralama frekansa (tizden pese) göre yapılır: En üstte Flüt (ve Pikolo), altında Obua (ve İngiliz Kornosu), onun altında Klarnet, en altta ise Fagot bulunur.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Korodaki insanları boy sırasına dizmek gibidir. En ince ve tiz sesi çıkaran flüt en üst rafa konur. Giderek kalınlaşan sesler (fagot) tahta üflemeli rafının en altına yerleştirilir.</p>",
        questions: [
            { q: "Tahta üflemeliler partisyonda kendi içinde neye göre sıralanır?", options: ["Frekanslarına (tizden pese) göre", "Alfabetik sıraya göre", "Satın alınma fiyatına göre"], a: "Frekanslarına (tizden pese) göre", e: "Frekanslarına (tizden pese) göre doğru seçenektir. Alfabetik sıraya göre ise bu bağlamda uygun değildir." },
            { q: "Tahta üflemeli blokunun en üstünde hangi çalgı yer alır?", options: ["Flüt (ve Pikolo)", "Fagot", "Klarnet"], a: "Flüt (ve Pikolo)", e: "Flüt (ve Pikolo) doğrudur. Fagot ve Klarnet bu bağlamda geçerli değildir." },
            { q: "Tahta üflemeli blokunun en altında (pes) hangi çalgı bulunur?", options: ["Fagot", "Obua", "Flüt"], a: "Fagot", e: "Fagot doğrudur. Obua ve Flüt bu bağlamda geçerli değildir." }
        ]
    },
    {
        id: 10, title: "10. Partisyonda Transpoze Enstrüman Okumak",
        content: "<p>Orkestra şefi partisyonu okurken inanılmaz bir beyin jimnastiği yapar. Çünkü Klarnet (Bb) veya Korno (F) gibi enstrümanların notaları, gerçekte duyulan sesten farklı (transpoze edilmiş) yazılır. Şef kağıtta 'C (Do)' görse bile, kulağıyla orkestradan Korno için 'F (Fa)', Klarnet için 'Bb (Si bemol)' duyacağını anında hesaplamak zorundadır.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Şefin beyni anlık çalışan bir çeviri makinesi gibidir. Aynı anda Fransızca, İngilizce ve İspanyolca konuşan bir kalabalığı dinleyip, o saniyede hepsinin aslında ne demek istediğini Türkçe olarak zihninde birleştiren bir tercümandır.</p>",
        questions: [
            { q: "Şef, Korno'nun notasında C (Do) okursa orkestradan hangi sesi duymayı bekler?", options: ["F (Fa)", "C (Do)", "G (Sol)"], a: "F (Fa)", e: "F (Fa) doğrudur. C (Do) ve G (Sol) bu bağlamda geçerli değildir." },
            { q: "Partisyonda neden bazı enstrümanlar gerçek sesinden farklı yazılır?", options: ["Transpoze enstrüman oldukları için (örn: Bb Klarnet)", "Sayfaya sığması için", "Şefi zorlamak için"], a: "Transpoze enstrüman oldukları için (örn: Bb Klarnet)", e: "Transpoze enstrüman oldukları için (örn: Bb Klarnet) — bu, söz konusu durumun temel nedenidir/amacıdır." },
            { q: "Bu durumu yönetmek kimin görevidir?", options: ["Orkestra Şefinin beyni", "Seyircinin", "Vurmalıların"], a: "Orkestra Şefinin beyni", e: "Orkestra Şefinin beyni — bu kişi/grup söz konusu alanda en önemli isimdir." }
        ]
    },
    {
        id: 11, title: "11. Orkestra Yerleşimi (Seating Plan): Geleneksel Amerikan/Modern Düzen",
        content: "<p>Modern orkestralarda yerleşim akustik dengeye göre yapılır. Şefin tam solunda 1. Kemanlar, onların yanında 2. Kemanlar, sağ içte Viyolalar, şefin tam sağında ise Çellolar oturur. Kontrbaslar çelloların hemen arkasındadır. Üflemeliler sahnenin ortasında, vurmalılar ise en arkada yer alır.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Bu yerleşim bir ev sinema sistemi gibidir. Tiz hoparlörler (kemanlar) solda, orta sesler (viyola/çello) merkez ve sağda, dev subwoofer'lar (kontrbas ve vurmalılar) ise arkada tüm odayı titretecek şekilde konumlandırılır.</p>",
        questions: [
            { q: "Modern düzende şefin tam solunda (seyirciye göre sol ön) kim oturur?", options: ["1. Kemanlar", "Timpani", "Flütler"], a: "1. Kemanlar", e: "1. Kemanlar — bu kişi/grup söz konusu alanda en önemli isimdir." },
            { q: "Gürültülü vurmalılar ve bakır üflemeliler nerede konumlanır?", options: ["Sahnenin en arkasında", "Şefin tam önünde", "Seyircinin arasında"], a: "Sahnenin en arkasında", e: "Sahnenin en arkasında — bu, söz konusu öğenin doğru konumudur/yeridir." },
            { q: "Kontrbaslar orkestranın neresindedir?", options: ["Çelloların arkasında (genelde sağ veya sağ arka)", "En önde sol tarafta", "Vurmalıların önünde"], a: "Çelloların arkasında (genelde sağ veya sağ arka)", e: "Çelloların arkasında (genelde sağ veya sağ arka) — bu, söz konusu öğenin doğru konumudur/yeridir." }
        ]
    },
    {
        id: 12, title: "12. Orkestra Yerleşimi: Klasik Avrupa (Alman) Düzeni",
        content: "<p>Avrupa'da (özellikle klasik dönem eserlerinde) farklı bir dizilim kullanılır. 1. Kemanlar solda kalırken, 2. Kemanlar şefin tam sağına (çelloların modern yerinede) oturtulur. Bu sayede 1. ve 2. kemanların karşılıklı atışmaları (antiphonal efekt) seyircinin sağ ve sol kulağından stereo olarak duyulur.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Bu düzen bir tenis maçı gibidir. 1. kemanlar soldan topu (melodiyi) vurur, 2. kemanlar sağdan karşılar. Seyirci müziği kafasını sağa sola çevirerek bir maç izler gibi stereofonik bir lezzetle dinler.</p>",
        questions: [
            { q: "Klasik Avrupa (Alman) düzeninin en belirgin özelliği nedir?", options: ["1. ve 2. Kemanların şefin sağında ve solunda karşılıklı oturması", "Tüm kemanların arkada olması", "Yaylıların olmaması"], a: "1. ve 2. Kemanların şefin sağında ve solunda karşılıklı oturması", e: "1. ve 2. Kemanların şefin sağında ve solunda karşılıklı oturması — bu tanım bu kavramı en doğru şekilde açıklar." },
            { q: "Kemanların karşılıklı oturması seyirciye nasıl bir etki sağlar?", options: ["Stereofonik atışma (Antiphonal) efekti", "Sesi kısma efekti", "Görsel bir kargaşa"], a: "Stereofonik atışma (Antiphonal) efekti", e: "Stereofonik atışma (Antiphonal) efekti — bu, söz konusu kavramın yarattığı karakteristik duygusal etkidir." },
            { q: "Bu düzen genelde hangi dönem bestecileri (örn: Mozart) için daha uygundur?", options: ["Klasik Dönem", "Modern Elektronik", "Heavy Metal"], a: "Klasik Dönem", e: "Klasik Dönem doğrudur. Modern Elektronik ve Heavy Metal bu bağlamda geçerli değildir." }
        ]
    },
    {
        id: 13, title: "13. Orkestrasyon vs. Enstrümantasyon",
        content: "<p>Enstrümantasyon, sadece her enstrümanın fiziksel sınırlarını (ses aralığı, nefes kapasitesi, çalma teknikleri) bilmektir. Orkestrasyon ise, bu enstrümanları bir ressamın paletindeki renkler gibi karıştırarak yepyeni ses dokuları ve duygular yaratma, yani müziği enstrümanlara sanatsal bir şekilde dağıtma (scoring) eylemidir.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Enstrümantasyon bilmek, mutfaktaki her malzemenin (tuzun, biberin, etin) tadını tek tek bilmektir. Orkestrasyon ise, bu malzemeleri karıştırıp ortaya daha önce dünyada hiç tadılmamış, kusursuz bir Michelin yıldızlı yemek (beste) çıkarmaktır.</p>",
        questions: [
            { q: "Enstrümantasyon nedir?", options: ["Enstrümanların teknik sınırlarını ve kapasitelerini bilmek", "Müziği renklendirme sanatı", "Sadece piyano çalmak"], a: "Enstrümanların teknik sınırlarını ve kapasitelerini bilmek", e: "Enstrümanların teknik sınırlarını ve kapasitelerini bilmek — bu tanım bu kavramı en doğru şekilde açıklar." },
            { q: "Orkestrasyon neyi ifade eder?", options: ["Enstrümanları sanatsal bir uyumla birleştirip (scoring) renk yaratmayı", "Sadece aletleri tamir etmeyi", "Bilet fiyatlarını belirlemeyi"], a: "Enstrümanları sanatsal bir uyumla birleştirip (scoring) renk yaratmayı", e: "Enstrümanları sanatsal bir uyumla birleştirip (scoring) renk yaratmayı — bu, söz konusu öğenin temel işlevi/katkısıdır." },
            { q: "Hangisi bir 'bilgi', diğeri ise bir 'sanat'tır?", options: ["Enstrümantasyon (Bilgi) - Orkestrasyon (Sanat)", "İkisi de aynıdır", "Hiçbiri"], a: "Enstrümantasyon (Bilgi) - Orkestrasyon (Sanat)", e: "Enstrümantasyon (Bilgi) - Orkestrasyon (Sanat) doğrudur. İkisi de aynıdır ve Hiçbiri bu bağlamda geçerli değildir." }
        ]
    },
    {
        id: 14, title: "14. Ses Renklerini Karıştırmak (Blending)",
        content: "<p>Orkestrasyonun en büyük sırrı 'Blending' (Harmanlama) işlemidir. İki farklı enstrüman aynı notayı aynı anda çaldığında, kulak bunu iki ayrı ses (Örn: Flüt ve Obua) olarak değil, yepyeni bir 'üçüncü ses' (Flut-obua melezi) olarak algılar. Besteciler bu tekniği yeni tınılar (Timbres) icat etmek için kullanır.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Ressamın paletindeki renklere benzer. Flüt (Sarı) ile Klarneti (Mavi) aynı anda çaldırırsan, seyirci sarı ve maviyi ayrı ayrı duymaz; kulaklarına pürüzsüz ve yepyeni bir Yeşil renk ulaşır.</p>",
        questions: [
            { q: "Farklı enstrümanların seslerini birleştirip yeni bir tını yaratmaya ne denir?", options: ["Blending (Harmanlama)", "Staccato", "Divisi"], a: "Blending (Harmanlama)", e: "Blending (Harmanlama) bu kavramın doğru karşılığıdır. Staccato ise farklı bir terimdir." },
            { q: "Blending başarılı olursa seyirci ne duyar?", options: ["Sanki orkestrada yepyeni bir enstrüman varmış gibi tek bir yeni ses", "Karmakarışık bir gürültü", "Sadece en kalın sesi"], a: "Sanki orkestrada yepyeni bir enstrüman varmış gibi tek bir yeni ses", e: "Sanki orkestrada yepyeni bir enstrüman varmış gibi tek bir yeni ses doğru seçenektir. Karmakarışık bir gürültü ise bu bağlamda uygun değildir." },
            { q: "Bu tekniğin amacı nedir?", options: ["Yeni tınılar (Timbres) yaratmak", "Müzisyenleri dinlendirmek", "Seyirciyi uyutmak"], a: "Yeni tınılar (Timbres) yaratmak", e: "Yeni tınılar (Timbres) yaratmak — bu tanım bu kavramı en doğru şekilde açıklar." }
        ]
    },
    {
        id: 15, title: "15. Unison (Eşsesli) Çalım",
        content: "<p>Unison, orkestradaki tüm kemanların (örneğin 16 kemanın birden) birebir aynı notayı, aynı oktavda ve aynı yay hareketiyle çalmasıdır. Bu, sesi devasa bir güçle kalınlaştırır, zenginleştirir ve inanılmaz bir koro (Chorus) etkisi yaratır.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Unison, bir futbol stadyumunda 10 bin kişinin aynı anda aynı tezahüratı birebir aynı ses tonuyla bağırmasıdır. Tek bir kişinin sesi gibidir ama inanılmaz kalın, hacimli ve tüyler ürpertici bir gücü vardır.</p>",
        questions: [
            { q: "Birden fazla müzisyenin birebir aynı notayı aynı anda çalmasına ne denir?", options: ["Unison (Eşsesli)", "Divisi", "Polifoni"], a: "Unison (Eşsesli)", e: "Unison (Eşsesli) bu kavramın doğru karşılığıdır. Divisi ise farklı bir terimdir." },
            { q: "Orkestrada 16 keman unison çalarsa ne olur?", options: ["Ses inanılmaz kalınlaşır ve koro efekti yaratır", "Ses kısılır", "Atonalite oluşur"], a: "Ses inanılmaz kalınlaşır ve koro efekti yaratır", e: "Ses inanılmaz kalınlaşır ve koro efekti yaratır doğru seçenektir. Ses kısılır ise bu bağlamda uygun değildir." },
            { q: "Unison genellikle nerede kullanılır?", options: ["Güçlü, kararlı ve gövde gösterisi yapılan melodilerde", "Arka plan sessizliğinde", "Akor basarken"], a: "Güçlü, kararlı ve gövde gösterisi yapılan melodilerde", e: "Güçlü, kararlı ve gövde gösterisi yapılan melodilerde — bu, söz konusu öğenin doğru konumudur/yeridir." }
        ]
    },
    {
        id: 16, title: "16. Doubling (Katlama): Oktav Katlamaları",
        content: "<p>Bir melodinin orkestrada daha geniş ve parlak duyulması için, aynı melodinin bir oktav tizden veya bir oktav pesten başka enstrümanlara çaldırılmasıdır. Örneğin, Çellolar ana melodiyi çalarken, Flütler o melodinin 2 oktav yukarısını (tizini) çalarak o melodiye görünmez bir 'parlaklık/haley' katar.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Oktav katlama, karanlıkta giden bir arabanın farları (Çello) üzerine, bir de üstten güçlü bir sis farı (Flüt) eklemek gibidir. Ana yol (melodi) aynıdır ama aydınlatması (genişliği ve parlaklığı) devasa boyutlara çıkar.</p>",
        questions: [
            { q: "Aynı melodinin farklı oktavlarda aynı anda çalınmasına ne denir?", options: ["Doubling (Oktav Katlaması)", "Divisi", "Solo"], a: "Doubling (Oktav Katlaması)", e: "Doubling (Oktav Katlaması) bu kavramın doğru karşılığıdır. Divisi ise farklı bir terimdir." },
            { q: "Tiz oktavdan katlama (Örn: Flüt) melodiye ne katar?", options: ["Parlaklık ve genişlik (hale) efekti", "Bas ağırlığı", "Çamur hissi"], a: "Parlaklık ve genişlik (hale) efekti", e: "Parlaklık ve genişlik (hale) efekti — bu, söz konusu öğenin temel işlevi/katkısıdır." },
            { q: "Pes oktavdan katlama (Örn: Kontrbas) melodiye ne katar?", options: ["Ağırlık, derinlik ve gövde", "Tiz bir çınlama", "Hız"], a: "Ağırlık, derinlik ve gövde", e: "Ağırlık, derinlik ve gövde — bu, söz konusu öğenin temel işlevi/katkısıdır." }
        ]
    },
    {
        id: 17, title: "17. Aile İçi ve Aileler Arası Katlama (Cross-Family Doubling)",
        content: "<p>Melodiyi güçlendirmek için sadece kemanlarla viyolaları (aile içi) katlayabilirsiniz. Ancak asıl büyü, Keman (Yaylı) ile Kornonun (Bakır Üflemeli) aynı melodiyi çalması gibi Aileler Arası Katlamalarda (Cross-Family Doubling) ortaya çıkar. Yaylıların sıcaklığı, bakırın parlaklığına inanılmaz bir yumuşaklık katar.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Keman ile Kornoyu aynı melodide katlamak, çok parlak parlayan metalik bir kılıcın (Korno) etrafına, onu tutması kolay olsun diye kadifeden yumuşacık bir kılıf (Keman) geçirmek gibidir.</p>",
        questions: [
            { q: "Keman ve Viyolanın aynı melodiyi çalmasına ne denir?", options: ["Aile İçi Katlama", "Çapraz Katlama", "Divisi"], a: "Aile İçi Katlama", e: "Aile İçi Katlama bu kavramın doğru karşılığıdır. Çapraz Katlama ise farklı bir terimdir." },
            { q: "Keman ve Kornonun aynı melodiyi çalmasına ne denir?", options: ["Aileler Arası (Cross-Family) Katlama", "Unison", "Oktav"], a: "Aileler Arası (Cross-Family) Katlama", e: "Aileler Arası (Cross-Family) Katlama bu kavramın doğru karşılığıdır. Unison ise farklı bir terimdir." },
            { q: "Kemanın sıcaklığı Kornonun nesini dengeler?", options: ["Metalik ve parlak keskinliğini", "Hızını", "Sessizliğini"], a: "Metalik ve parlak keskinliğini", e: "Metalik ve parlak keskinliğini doğru seçenektir. Hızını ise bu bağlamda uygun değildir." }
        ]
    },
    {
        id: 18, title: "18. Divisi (Bölünme) Tekniği",
        content: "<p>Unison'un tam zıttıdır. Orkestrada 1. Keman grubunda oturan 16 müzisyene aniden 'Divisi' (Bölünün) komutu yazılır. Kemanların yarısı (8 kişi) bir notayı, diğer yarısı (8 kişi) farklı bir notayı (akoru) çalar. Bu, yaylılardan oluşan çok sesli ve zengin akorlar (voicings) yaratmayı sağlar ancak sesin fiziksel gücünü yarı yarıya düşürür.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Divisi, geniş bir nehri (unison) ortasından bir adaylı iki ince dereye bölmek gibidir. Nehre çok daha estetik ve karmaşık bir manzara katar, ancak suyun akış gücü (ses şiddeti) zayıflar.</p>",
        questions: [
            { q: "Aynı masada oturan kemancıların farklı notalar (akor) çalmasına ne denir?", options: ["Divisi (Bölünme)", "Unison (Eşsesli)", "Doubling"], a: "Divisi (Bölünme)", e: "Divisi (Bölünme) bu kavramın doğru karşılığıdır. Unison (Eşsesli) ise farklı bir terimdir." },
            { q: "Divisi komutu orkestranın ses gücüne ne yapar?", options: ["Kişi sayısı bölündüğü için ses şiddeti zayıflar", "Ses 10 katına çıkar", "Hiçbir şey yapmaz"], a: "Kişi sayısı bölündüğü için ses şiddeti zayıflar", e: "Kişi sayısı bölündüğü için ses şiddeti zayıflar — bu, söz konusu öğenin temel işlevi/katkısıdır." },
            { q: "Neden divisi tekniğine ihtiyaç duyulur?", options: ["Zengin ve çok sesli akorlar (Harmoni) yaratmak için", "Orkestrayı susturmak için", "Daha hızlı çalmak için"], a: "Zengin ve çok sesli akorlar (Harmoni) yaratmak için", e: "Zengin ve çok sesli akorlar (Harmoni) yaratmak için — bu, söz konusu durumun temel nedenidir/amacıdır." }
        ]
    },
    {
        id: 19, title: "19. Akorları Orkestraya Dağıtmak (Chord Voicing)",
        content: "<p>Bir piyano akorunu orkestraya çevirirken, notaları rastgele enstrümanlara veremezsiniz. Alt sesler (bas) çok aralıklı ve geniş yazılmalıdır ki çamurlaşmasın. Orta sesler (korno, viyola) akorun etini doldurur (yakın aralıklar). Tiz sesler (flüt, 1. keman) ise geniş ve havadar yazılır. Buna 'Aşırı ton dizilimi' (Over-tone voicing) kuralı denir.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Bir ağaç çizerken (akor yaparken), kökleri ve kalın gövdeyi (bas notaları) sağlam ve geniş aralıklı çizersin. Yukarı doğru çıktıkça dallar sıklaşır, yapraklar (tiz notalar) birbirine çok daha yakın, cıvıl cıvıl ve kalabalık olur.</p>",
        questions: [
            { q: "Orkestrada bas/kalın frekanslı notalar nasıl dizilmelidir?", options: ["Geniş aralıklı (Çamurlaşmaması için)", "Çok sıkışık", "Birbirine yapışık"], a: "Geniş aralıklı (Çamurlaşmaması için)", e: "Geniş aralıklı (Çamurlaşmaması için) — bu sorunun bağlamında en doğru açıklamadır." },
            { q: "Doğadaki 'Doğuşkan (Overtone)' serisine uygun orkestral akor dizilimi nasıldır?", options: ["Altta geniş, yukarı çıktıkça sıkışan", "Altta sıkışık, üstte geniş", "Dümdüz"], a: "Altta geniş, yukarı çıktıkça sıkışan", e: "Altta geniş, yukarı çıktıkça sıkışan — bu sorunun bağlamında en doğru açıklamadır." },
            { q: "Bas sesleri çok dar aralıklı basarsan ne olur?", options: ["Sesler birbirine girer ve çamur (Muddy) olur", "Mükemmel duyulur", "Çok tiz çıkar"], a: "Sesler birbirine girer ve çamur (Muddy) olur", e: "Sesler birbirine girer ve çamur (Muddy) olur doğru seçenektir. Mükemmel duyulur ise bu bağlamda uygun değildir." }
        ]
    },
    {
        id: 20, title: "20. Orkestral Denge (Balance) ve Ön Plan/Arka Plan",
        content: "<p>Orkestrasyon 3 boyutlu bir resim gibidir. Bir Ön Plan (Foreground - Ana Melodi), bir Orta Plan (Middleground - Kontrpuan veya Ritim) ve bir Arka Plan (Background - Akor Eşlikleri/Pedallar) olmak zorundadır. Eğer her enstrüman aynı şiddette ana melodiyi çalarsa veya eşlikler melodiyi ezerse orkestral denge (Balance) tamamen çöker.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Bir sinema filmi sahnesi düşün. Ana karakter (Ana Melodi) odak noktasında net olmalıdır. Arkadan geçen arabalar veya gökyüzü (Arka plan/Eşlik) flu (bulanık) olmalıdır. Eğer arka plan ana karakterden daha net veya parlak olursa, seyircinin dikkati dağılır ve sahne çöker.</p>",
        questions: [
            { q: "Orkestrasyonda ana melodinin bulunduğu katmana ne denir?", options: ["Ön Plan (Foreground)", "Arka Plan (Background)", "Zemin"], a: "Ön Plan (Foreground)", e: "Ön Plan (Foreground) bu kavramın doğru karşılığıdır. Arka Plan (Background) ise farklı bir terimdir." },
            { q: "Akorların ve sabit armonik pedalların (uzun seslerin) bulunduğu yer neresidir?", options: ["Arka Plan (Background)", "Ön Plan", "Tavan"], a: "Arka Plan (Background)", e: "Arka Plan (Background) doğru seçenektir. Ön Plan ise bu bağlamda uygun değildir." },
            { q: "Arka plandaki bakır üflemeliler, öndeki flüt solosunu bastırırsa ne bozulmuş olur?", options: ["Orkestral Denge (Balance)", "Şarkının sözleri", "Yayların akordu"], a: "Orkestral Denge (Balance)", e: "Orkestral Denge (Balance) doğru seçenektir. Şarkının sözleri ise bu bağlamda uygun değildir." }
        ]
    },
    {
        id: 21, title: "21. Dinamik Denge (Dynamic Balance): Kim Daha Güçlü?",
        content: "<p>Fiziksel olarak 1 Trompet, 10 tane Kemana bedel bir ses şiddetine sahiptir. Orkestratör partisyon yazarken eğer her iki gruba da 'Forte' (Güçlü) yazarsa, trompetler tüm yaylıları haritadan siler. Trompetlerin altına 'Mezzo-Piano' (Orta-hafif), kemanlara ise 'Forte' yazarak matematiksel bir 'Dinamik Denge' kurmak zorundadır.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Bu durum, dev bir tır ile küçük bir bisikletin aynı hızda (Forte) gitmesini istemek gibidir. Eşit hızda gitmeleri için tırın motorunu yavaşlatman (Mezzo-Piano), bisikletçiye ise son gücüyle pedal çevirtmen (Forte) gerekir.</p>",
        questions: [
            { q: "Fiziksel ses şiddeti olarak 1 Trompet yaklaşık kaç kemana denktir?", options: ["10 Keman", "1 Keman", "Hiç (Kemandan kısıktır)"], a: "10 Keman", e: "10 Keman doğru değerdir. Bu müzik teorisinde standart olarak kabul edilen bir sayıdır." },
            { q: "Orkestratör fiziksel ses gücü farkını nasıl dengeler?", options: ["Güçlülere hafif (p), zayıflara güçlü (f) yazarak", "Zayıfları orkestradan atarak", "Trompetleri susturarak"], a: "Güçlülere hafif (p), zayıflara güçlü (f) yazarak", e: "Güçlülere hafif (p), zayıflara güçlü (f) yazarak — bu sorunun bağlamında en doğru açıklamadır." },
            { q: "Herkesin kağıdına dümdüz 'Forte' yazılırsa ne olur?", options: ["Bakır ve Vurmalılar tüm orkestrayı ezer/boğar", "Çok dengeli bir ses çıkar", "Piyano gibi tınlar"], a: "Bakır ve Vurmalılar tüm orkestrayı ezer/boğar", e: "Bakır ve Vurmalılar tüm orkestrayı ezer/boğar doğru seçenektir. Çok dengeli bir ses çıkar ise bu bağlamda uygun değildir." }
        ]
    },
    {
        id: 22, title: "22. Tınısal Boşlukları Doldurmak (Filling the Gap)",
        content: "<p>Bazen besteci melodiyi çok tizden çaldırır (Flütler), basları ise çok aşağıdan verir (Kontrbaslar). Ortada koskoca bir frekans boşluğu kalır ve müzik 'içi boş, cılız' duyulur. Usta bir orkestratör, Korno veya Viyolaları kullanarak o orta frekansa yumuşak, akorlu bir 'yapıştırıcı' (filler) yazar ve boşluğu tıkar.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Bir sandviç düşün. En üstte ekmek (tiz melodi), en altta ekmek (bas) var ama içinde hiç köfte ve marul (orta sesler) yok. Bu sandviç (orkestrasyon) yavan gelir. Korno ve viyola o sandviçin içini dolduran kalın ve lezzetli köftedir.</p>",
        questions: [
            { q: "Sadece çok tiz ve çok pes sesler yazılıp orta frekanslar boş bırakılırsa ne olur?", options: ["Müzik içi boş ve cılız duyulur", "Çok gürültülü olur", "Dünyanın en iyi orkestrasyonu olur"], a: "Müzik içi boş ve cılız duyulur", e: "Müzik içi boş ve cılız duyulur doğru seçenektir. Çok gürültülü olur ise bu bağlamda uygun değildir." },
            { q: "Orkestranın 'orta frekans (middle)' boşluğunu dolduran en meşhur yapıştırıcı çalgılar hangileridir?", options: ["Korno ve Viyola", "Timpani ve Trampet", "Pikolo ve Keman"], a: "Korno ve Viyola", e: "Korno ve Viyola doğrudur. Timpani ve Trampet ve Pikolo ve Keman bu bağlamda geçerli değildir." },
            { q: "Bu tekniğe İngilizcede ne ad verilir?", options: ["Filling the Gap (Boşluğu doldurmak)", "Double Tonguing", "Divisi"], a: "Filling the Gap (Boşluğu doldurmak)", e: "Filling the Gap (Boşluğu doldurmak) bu kavramın doğru karşılığıdır. Double Tonguing ise farklı bir terimdir." }
        ]
    },
    {
        id: 23, title: "23. Orkestral Doku (Texture): Monofonik",
        content: "<p>Orkestrada tüm enstrümanların (veya bir grubun) istisnasız olarak tek bir ezgiyi, tek bir çizgi halinde (başka hiçbir akor veya eşlik olmadan) çalması durumudur. Doku çok incedir ama odak noktası %100 o melodinin üzerindedir.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Monofonik doku, karanlık ve bomboş bir tiyatro sahnesinde tek bir oyuncunun üzerine yukarıdan vuran tek bir spot ışığı gibidir. Başka hiçbir detay yoktur, pür ve keskin bir odaklanmadır.</p>",
        questions: [
            { q: "Hiçbir eşlik veya akor olmadan, sadece tek bir melodik çizginin duyulduğu dokuya ne denir?", options: ["Monofonik (Tek sesli) Doku", "Homofonik Doku", "Polifonik Doku"], a: "Monofonik (Tek sesli) Doku", e: "Monofonik (Tek sesli) Doku bu kavramın doğru karşılığıdır. Homofonik Doku ise farklı bir terimdir." },
            { q: "Orkestrada 40 kişinin unison (eşsesli) olarak tek bir melodiyi çalması hangi dokuya örnektir?", options: ["Monofonik Doku", "Atonalite", "Gürültü"], a: "Monofonik Doku", e: "Monofonik Doku doğrudur. Atonalite ve Gürültü bu bağlamda geçerli değildir." },
            { q: "Monofonik dokunun etkisi nedir?", options: ["Dinleyicinin odağını %100 tek bir çizgiye kilitler", "Kafasını karıştırır", "Uyutur"], a: "Dinleyicinin odağını %100 tek bir çizgiye kilitler", e: "Dinleyicinin odağını %100 tek bir çizgiye kilitler — bu tanım bu kavramı en doğru şekilde açıklar." }
        ]
    },
    {
        id: 24, title: "24. Orkestral Doku (Texture): Homofonik",
        content: "<p>Klasik dönem, Film müziği ve Pop müziğin temel taşıdır. Açık, net bir ana melodi (Foreground) vardır ve orkestranın geri kalanı bu melodiye altından akorlarla, ritimlerle eşlik (Background) eder. Roller kesin çizgilerle (Ana karakter ve Figüranlar olarak) ayrılmıştır.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Homofonik orkestrasyon, arkasında çok iyi çalan bir grubun olduğu meşhur bir pop starı (Solo keman veya trompet) konserine benzer. Herkes starı (melodiyi) desteklemek ve yüceltmek için arkada uyum içinde çalışır.</p>",
        questions: [
            { q: "Açık bir ana melodi ve altında ona eşlik eden akor blokları/ritimler olan dokuya ne denir?", options: ["Homofonik Doku", "Polifonik Doku", "Sessizlik"], a: "Homofonik Doku", e: "Homofonik Doku bu kavramın doğru karşılığıdır. Polifonik Doku ise farklı bir terimdir." },
            { q: "Günümüz film ve pop müziklerinin %90'ı hangi dokudadır?", options: ["Homofonik", "Monofonik", "Atonal"], a: "Homofonik", e: "Homofonik doğrudur. Monofonik ve Atonal bu bağlamda geçerli değildir." },
            { q: "Homofonik dokunun özelliği nedir?", options: ["Roller (Melodi ve Eşlik) kesin olarak ayrılmıştır", "Herkes kafasına göre farklı melodi çalar", "Hiç akor basılmaz"], a: "Roller (Melodi ve Eşlik) kesin olarak ayrılmıştır", e: "Roller (Melodi ve Eşlik) kesin olarak ayrılmıştır — bu tanım bu kavramı en doğru şekilde açıklar." }
        ]
    },
    {
        id: 25, title: "25. Orkestral Doku (Texture): Polifonik",
        content: "<p>Birden fazla, bağımsız, eşit derecede önemli melodinin (Örn: Flüt bir melodi çalarken, Çellonun tamamen farklı ama uyumlu başka bir melodi çalması) orkestra içinde birbiriyle örülmesidir. Barok dönemin (Füg) zirvesidir. Dinleyici kime odaklanacağını bilemez, inanılmaz zengin bir dokudur.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Polifonik orkestrasyon, usta bir örümceğin ördüğü karmaşık ve devasa bir ağ gibidir. Çizgiler birbirinin üstünden ve altından çaprazlama geçer, hiçbiri diğerinden daha önemli değildir, hepsi birlikte o devasa yapıyı ayakta tutar.</p>",
        questions: [
            { q: "Birden fazla bağımsız ve önemli melodinin aynı anda çalındığı orkestral dokuya ne denir?", options: ["Polifonik (Çok sesli) Doku", "Monofonik Doku", "Sessizlik"], a: "Polifonik (Çok sesli) Doku", e: "Polifonik (Çok sesli) Doku bu kavramın doğru karşılığıdır. Monofonik Doku ise farklı bir terimdir." },
            { q: "Polifoni en çok hangi dönem bestecilerinde (örn: Bach) görülür?", options: ["Barok Dönem", "Elektronik Müzik", "Taş Devri"], a: "Barok Dönem", e: "Barok Dönem doğrudur. Elektronik Müzik ve Taş Devri bu bağlamda geçerli değildir." },
            { q: "Dinleyici polifonik bir eserde ne hisseder?", options: ["Odaklanacak tek bir melodi bulamaz, zengin ve karmaşık bir ağ hisseder", "Çok sıkıcı ve dümdüz", "Sadece ritim duyar"], a: "Odaklanacak tek bir melodi bulamaz, zengin ve karmaşık bir ağ hisseder", e: "Odaklanacak tek bir melodi bulamaz, zengin ve karmaşık bir ağ hisseder doğru seçenektir. Çok sıkıcı ve dümdüz ise bu bağlamda uygun değildir." }
        ]
    },
    {
        id: 26, title: "26. Arka Plan: Susturulmuş Armonik Pedallar (Pedal Points)",
        content: "<p>Orkestrasyonda 'Pedal', dakikalar boyunca hiç durmadan dümdüz, tek bir çizgi halinde uzatılan arka plan notasıdır. Genelde Kornolar (orta frekans) veya Kontrbaslar (bas frekans) tarafından tutulur. Bu uzun soluklu nota, müziğin diğer tüm hareketli parçalarını bir tutkal gibi birbirine bağlar.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Ufuk çizgisi gibidir. Gökyüzünde fırtınalar kopabilir, şimşekler çakabilir (ön plan melodileri), ama o ufuk çizgisi (pedal noktası) dümdüz, sakin ve sabit bir şekilde her şeyi üzerinde taşımaya devam eder.</p>",
        questions: [
            { q: "Orkestrada ölçülerce uzatılan sabit ve kesintisiz arka plan notasına ne ad verilir?", options: ["Pedal Point (Pedal Noktası)", "Kısa Atak", "Senkop"], a: "Pedal Point (Pedal Noktası)", e: "Pedal Point (Pedal Noktası) bu kavramın doğru karşılığıdır. Kısa Atak ise farklı bir terimdir." },
            { q: "Orta frekanslarda 'pedal' (uzun notalar) tutmak için en ideal enstrüman hangisidir?", options: ["Korno (French Horn)", "Trampet", "Pikolo"], a: "Korno (French Horn)", e: "Korno (French Horn) doğrudur. Trampet ve Pikolo bu bağlamda geçerli değildir." },
            { q: "Pedal notası müziğe nasıl bir katkı sağlar?", options: ["Farklı melodileri bir tutkal gibi birleştirip zemin hazırlar", "Müziği hızlandırır", "Susturur"], a: "Farklı melodileri bir tutkal gibi birleştirip zemin hazırlar", e: "Farklı melodileri bir tutkal gibi birleştirip zemin hazırlar — bu sorunun bağlamında en doğru açıklamadır." }
        ]
    },
    {
        id: 27, title: "27. Arka Plan: Ritmik İtici Güç (Rhythmic Ostinato)",
        content: "<p>Ostinato (İnatçı ritim), arka planda hiç durmadan kendini tekrar eden kısa bir ritmik kalıptır. Yaylıların veya Vurmalıların arka planda aralıksız çaldığı (Ostinato) bu figürler, sanki yaklaşan bir tehlike veya durmayan bir tren varmış gibi müziğe 'Ritmik Sürüş' (Rhythmic Drive) ve tansiyon katar.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Ostinato, bir trenin tekerleklerinden gelen hiç bitmeyen 'çuf-çuf-çuf-çuf' sesidir. Trenin (şarkının) sürekli ileriye doğru durmaksızın aktığı o inatçı ve hipnotik motor hissiyatını sağlar.</p>",
        questions: [
            { q: "Orkestrada arka planda hiç durmadan kendini tekrar eden ritmik kalıplara ne denir?", options: ["Ostinato", "Solo", "Kreşendo"], a: "Ostinato", e: "Ostinato bu kavramın doğru karşılığıdır. Solo ise farklı bir terimdir." },
            { q: "Ostinato müziğe nasıl bir hissiyat katar?", options: ["İleriye doğru sürekli bir itici güç (Sürüş/Drive) ve tansiyon", "Derin bir sessizlik", "Ritim bozukluğu"], a: "İleriye doğru sürekli bir itici güç (Sürüş/Drive) ve tansiyon", e: "İleriye doğru sürekli bir itici güç (Sürüş/Drive) ve tansiyon — bu, söz konusu kavramın yarattığı karakteristik duygusal etkidir." },
            { q: "Kelimenin kökeni olan İtalyanca 'Ostinato' ne demektir?", options: ["İnatçı", "Yumuşak", "Güçlü"], a: "İnatçı", e: "İnatçı doğru seçenektir. Yumuşak ise bu bağlamda uygun değildir." }
        ]
    },
    {
        id: 28, title: "28. Yaylı Korosunun Merkezi Rolü (The Core)",
        content: "<p>Yaylı çalgılar (Keman, Viyola, Çello, Kontrbas), orkestranın kalbi, temeli ve ana gövdesidir. Bunun sebebi, nefesliler gibi dinlenmek zorunda olmamaları, yorulmamaları, durmaksızın saatlerce çalabilmeleri ve hem çok yumuşak hem de çok gürültülü (geniş dinamik yelpaze) tınlayabilmeleridir. Her şey yaylı korosunun üzerine inşa edilir.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Bir binanın çelik konstrüksiyonu ve betonarme temelidir. Üzerine renkli boyalar (tahta üflemeliler) veya devasa şatafatlı pencereler (bakır üflemeliler) ekleyebilirsin, ama binayı saatlerce yıkılmadan ayakta tutan tek şey yaylılardır.</p>",
        questions: [
            { q: "Orkestranın en temel, kalbi sayılan ve yorulmayan ana ailesi hangisidir?", options: ["Yaylılar Ailesi (Strings)", "Vurmalılar", "Sentezleyiciler"], a: "Yaylılar Ailesi (Strings)", e: "Yaylılar Ailesi (Strings) doğrudur. Vurmalılar ve Sentezleyiciler bu bağlamda geçerli değildir." },
            { q: "Neden orkestranın temeli üflemeliler değil de yaylılardır?", options: ["Nefes almak (dinlenmek) zorunda olmadıkları ve saatlerce çalabilecekleri için", "Daha ucuz oldukları için", "Çok bağırdıkları için"], a: "Nefes almak (dinlenmek) zorunda olmadıkları ve saatlerce çalabilecekleri için", e: "Nefes almak (dinlenmek) zorunda olmadıkları ve saatlerce çalabilecekleri için — bu, söz konusu durumun temel nedenidir/amacıdır." },
            { q: "Yaylıların dinamik kapasitesi nasıldır?", options: ["Fısıltıdan devasa bir gürültüye kadar çok geniş bir yelpazesi vardır", "Hep aynı seste çalarlar", "Sadece kısık çalarlar"], a: "Fısıltıdan devasa bir gürültüye kadar çok geniş bir yelpazesi vardır", e: "Fısıltıdan devasa bir gürültüye kadar çok geniş bir yelpazesi vardır — bu sorunun bağlamında en doğru açıklamadır." }
        ]
    },
    {
        id: 29, title: "29. Tahta Üflemelilerin Rolü: Renk Paleti",
        content: "<p>Tahta üflemeliler (Flüt, Obua, Klarnet, Fagot) orkestranın solistleri, boyaları ve renk paletidir. Yaylıların o standart ve homojen sıcaklığından sıkıldığınızda, aradan fırlayan bir Obua solosu veya Flüt geçişi müziğe anında doğa (pastoral), kuş, hüzün veya masalsı karakterler ekler. Akorlara kontrast ve süsleme katarlar.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Yaylılar yemeğin doyurucu makarnasıysa, Tahta Üflemeliler o makarnanın üzerine atılan fesleğen, karabiber ve özel soslardır. Tek başlarına karın doyurmazlar ama tüm lezzeti, aromayı ve rengi onlar verir.</p>",
        questions: [
            { q: "Tahta üflemeliler orkestrada en çok ne olarak kullanılır?", options: ["Renk (Color), solo ve karakter katıcı olarak", "Devasa bas ritmi tutucu olarak", "Vurmalı alet olarak"], a: "Renk (Color), solo ve karakter katıcı olarak", e: "Renk (Color), solo ve karakter katıcı olarak doğru seçenektir. Devasa bas ritmi tutucu olarak ise bu bağlamda uygun değildir." },
            { q: "Doğa, pastoral hisler veya kuş sesleri dendiğinde akla hangi orkestra ailesi gelir?", options: ["Tahta Üflemeliler (Örn: Flüt)", "Yaylılar", "Piyanolar"], a: "Tahta Üflemeliler (Örn: Flüt)", e: "Tahta Üflemeliler (Örn: Flüt) doğrudur. Yaylılar ve Piyanolar bu bağlamda geçerli değildir." },
            { q: "Tahta üflemeliler yaylı korosuyla aynı melodiyi çalarsa (Blending) ne olur?", options: ["Yaylıların pürüzsüz tonuna özel bir renk / aroma eklenmiş olur", "Kemanlar bozulur", "Ses kısılır"], a: "Yaylıların pürüzsüz tonuna özel bir renk / aroma eklenmiş olur", e: "Yaylıların pürüzsüz tonuna özel bir renk / aroma eklenmiş olur doğru seçenektir. Kemanlar bozulur ise bu bağlamda uygun değildir." }
        ]
    },
    {
        id: 30, title: "30. Bakır Üflemelilerin Rolü: Epik Güç",
        content: "<p>Bakır üflemeliler (Trompet, Korno, Trombon, Tuba) orkestranın ağır topçularıdır. Sesi o kadar güçlüdür ki tek başlarına tüm salonu titretebilirler. Kahramanlık temalarında (Heroic fanfares), savaş sahnelerinde veya bir dini ayin (Chorale) ciddiyetinde kullanılırlar. Tüm orkestrayı sarıp sarmalayan bir altın kafes gibidirler.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Bir savaş gemisinin en büyük ana toplarıdır. Sürekli ateşlenmezler, genelde beklerler ama ateşlendiklerinde (Tutti girdiklerinde) tüm orkestrayı ve seyirciyi koltuğuna çivileyen o devasa patlamayı yaratırlar.</p>",
        questions: [
            { q: "Orkestranın fiziksel olarak en gürültülü ve güçlü ailesi hangisidir?", options: ["Bakır Üflemeliler (Brass)", "Tahta Üflemeliler", "Kemanlar"], a: "Bakır Üflemeliler (Brass)", e: "Bakır Üflemeliler (Brass) doğrudur. Tahta Üflemeliler ve Kemanlar bu bağlamda geçerli değildir." },
            { q: "Genellikle hangi hissiyatı vermek için zirve anlarında kullanılırlar?", options: ["Kahramanlık, epik ve savaş sahneleri", "Ninni", "Uyku"], a: "Kahramanlık, epik ve savaş sahneleri", e: "Kahramanlık, epik ve savaş sahneleri doğrudur. Ninni ve Uyku bu bağlamda geçerli değildir." },
            { q: "Dört sesli bir dini ilahi (Chorale) çalınırken genelde hangi grup bu koro hissini mükemmel verir?", options: ["Bakır Üflemeliler (Özellikle Trombon ve Korno)", "Ziller", "Kontrbas"], a: "Bakır Üflemeliler (Özellikle Trombon ve Korno)", e: "Bakır Üflemeliler (Özellikle Trombon ve Korno) doğrudur. Ziller ve Kontrbas bu bağlamda geçerli değildir." }
        ]
    },
    {
        id: 31, title: "31. Vurmalıların Rolü: Vurgu (Punctuation)",
        content: "<p>Klasik orkestrada Vurmalılar (Timpani, Ziller, Trampet) bateri gibi hiç durmadan 4/4 ritim tutmazlar. Aksine, orkestral müzikte vurmalılar müziğin noktalama işaretleri (Punctuation) gibi çalışır. Önemli bir akorun altını çizer (Ünlem işareti), bir bölümü bitirir (Nokta) veya zillerle bir kreşendoyu zirveye taşır.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Vurmalılar bir cümlenin sonundaki ünlem (!), soru işareti (?) veya vurgulayıcı kalın yazılardır (Bold). Cümleyi oluşturmazlar ama cümlenin tüm etkisini ve patlama noktasını onlar dikte eder.</p>",
        questions: [
            { q: "Klasik orkestrasyonda Vurmalılar (Timpani vb.) en çok hangi amaçla kullanılır?", options: ["Noktalama işareti ve müzikal vurgu (Punctuation) olarak", "Sürekli pop ritmi tutmak için", "Melodi çalmak için"], a: "Noktalama işareti ve müzikal vurgu (Punctuation) olarak", e: "Noktalama işareti ve müzikal vurgu (Punctuation) olarak doğrudur. Sürekli pop ritmi tutmak için ve Melodi çalmak için bu bağlamda geçerli değildir." },
            { q: "Aşağıdakilerden hangisi vurmalıların orkestradaki görevlerinden biridir?", options: ["Güçlü akorların altını çizmek ve kreşendolara güç katmak", "Yaylılara akort vermek", "Sadece sessiz durmak"], a: "Güçlü akorların altını çizmek ve kreşendolara güç katmak", e: "Güçlü akorların altını çizmek ve kreşendolara güç katmak doğrudur. Yaylılara akort vermek ve Sadece sessiz durmak bu bağlamda geçerli değildir." },
            { q: "Vurmalılar klasik orkestrada hiç durmadan ritim çalar mı?", options: ["Genelde hayır, sadece gerekli anlarda girip vurgu yaparlar", "Evet, sürekli trampet çalarlar", "Sadece şef uyuduğunda"], a: "Genelde hayır, sadece gerekli anlarda girip vurgu yaparlar", e: "Genelde hayır, sadece gerekli anlarda girip vurgu yaparlar doğru seçenektir. Evet, sürekli trampet çalarlar ise bu bağlamda uygun değildir." }
        ]
    },
    {
        id: 32, title: "32. Orkestral Kreşendo (Tutti Crescendo)",
        content: "<p>Müziğin fısıltıdan (ppp) kopan bir fırtınaya (fff) dönüşme anıdır. Orkestratör bunu sadece aletlere 'daha sert çalın' yazarak yapmaz; 'Katmanlama' (Layering) tekniğini kullanır. Önce sadece kemanlar başlar, ses yükseldikçe tahta üflemeliler katılır, zirveye yaklaşırken kornolar girer ve tam patlama anında trampet ve ziller vurur.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Devasa bir çığın dağdan aşağı yuvarlanmasıdır. Önce minicik bir kar topudur (yaylılar), yuvarlandıkça etraftaki diğer karları (üflemeliler) içine katarak kütlesini büyütür ve en sonunda tüm vadiyi yutan bir felakete (tutti) dönüşür.</p>",
        questions: [
            { q: "Orkestrada sesi adım adım devasa boyutlara ulaştırma işlemine ne ad verilir?", options: ["Tutti Crescendo (Katmanlama ile)", "Diminuendo", "Pizzicato"], a: "Tutti Crescendo (Katmanlama ile)", e: "Tutti Crescendo (Katmanlama ile) bu kavramın doğru karşılığıdır. Diminuendo ise farklı bir terimdir." },
            { q: "Bu devasa büyüme sadece daha sert çalarak mı elde edilir?", options: ["Hayır, yeni enstrüman grupları sırayla müziğe dahil edilerek (Layering) elde edilir", "Evet, sadece vurarak", "Mikrofon sesini açarak"], a: "Hayır, yeni enstrüman grupları sırayla müziğe dahil edilerek (Layering) elde edilir", e: "Hayır, yeni enstrüman grupları sırayla müziğe dahil edilerek (Layering) elde edilir doğru seçenektir. Evet, sadece vurarak ise bu bağlamda uygun değildir." },
            { q: "Tam patlama (Zirve/Klimaks) anında genelde kim devreye girer?", options: ["Tüm bakır üflemeliler ve Vurmalılar (Timpani, Ziller)", "Sadece 1 adet flüt", "Klavsen"], a: "Tüm bakır üflemeliler ve Vurmalılar (Timpani, Ziller)", e: "Tüm bakır üflemeliler ve Vurmalılar (Timpani, Ziller) — bu kişi/grup söz konusu alanda en önemli isimdir." }
        ]
    },
    {
        id: 33, title: "33. Sicil (Register) Karakteristikleri",
        content: "<p>Her enstrümanın alt (pes), orta ve üst (tiz) olmak üzere farklı sicilleri (registers) vardır ve her sicilde karakteri tamamen değişir. Örneğin, Flütün en alt notaları nefesli ve karanlıktır, en üst notaları ise delici ve çığlık gibidir. Orkestratör, istediği duyguya göre enstrümanın sadece adını değil, hangi sicilinin (bölgesinin) çalacağını seçmelidir.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Bir oyuncunun ses tonu gibidir. Oyuncu aynı kişidir (Flüt), ancak fısıldarkenki (alt sicil) ses tonu ile dehşet içinde bağırırkenki (üst sicil) sesinin dokusu ve psikolojik etkisi tamamen birbirinden farklıdır.</p>",
        questions: [
            { q: "Bir enstrümanın kendi ses aralığındaki pes veya tiz bölgelerine ne ad verilir?", options: ["Sicil (Register)", "Akort", "Frekans"], a: "Sicil (Register)", e: "Sicil (Register) bu kavramın doğru karşılığıdır. Akort ise farklı bir terimdir." },
            { q: "Bir flütün alt (pes) bölgesi ile en üst (tiz) bölgesi aynı tınıyı mı verir?", options: ["Hayır, karakterleri (karanlık vs delici) tamamen değişir", "Evet, birebir aynıdır", "Tiz bölgede ses çıkmaz"], a: "Hayır, karakterleri (karanlık vs delici) tamamen değişir", e: "Hayır, karakterleri (karanlık vs delici) tamamen değişir doğru seçenektir. Evet, birebir aynıdır ise bu bağlamda uygun değildir." },
            { q: "Orkestratör enstrümanın hangi sicilini kullanacağına nasıl karar verir?", options: ["Yaratmak istediği psikolojik duyguya veya etkiye göre", "Rastgele seçer", "Enstrüman ucuz mu diye bakar"], a: "Yaratmak istediği psikolojik duyguya veya etkiye göre", e: "Yaratmak istediği psikolojik duyguya veya etkiye göre — bu sorunun bağlamında en doğru açıklamadır." }
        ]
    },
    {
        id: 34, title: "34. Orkestrada Kontrast Yaratmak",
        content: "<p>Müzik 1 saat boyunca Tutti (herkesin devasa gürültüyle çaldığı) halinde kalamaz, dinleyicinin kulağı uyuşur. Orkestrasyonun gücü 'Kontrast'tır. Örneğin devasa ve yırtıcı bir Trombon akorunun hemen ardından, aniden sadece tek bir yalnız Flütün çok narin ve sessiz bir şekilde odaya girmesidir. Siyahın yanında beyazın daha parlak görünmesi prensibidir.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Karanlık bir sinema salonunda, sahnede çok şiddetli ve gürültülü bir patlama olduktan hemen sonra, aniden derin bir sessizlik olur ve sadece çok uzaktan ağlayan bir çocuğun ince sesi duyulur. Bu tezatlık, iki duygunun da şiddetini 10 katına çıkarır.</p>",
        questions: [
            { q: "Müzikte ilgiyi canlı tutan ve duyguları pekiştiren tasarım tekniği nedir?", options: ["Zıtlık ve Kontrast (Devasa gürültü vs Derin Sessizlik)", "Hep aynı şiddette çalmak", "Akordu bozmak"], a: "Zıtlık ve Kontrast (Devasa gürültü vs Derin Sessizlik)", e: "Zıtlık ve Kontrast (Devasa gürültü vs Derin Sessizlik) — bu tanım bu kavramı en doğru şekilde açıklar." },
            { q: "Eğer orkestra 1 saat boyunca son gücüyle (fff) çalarsa ne olur?", options: ["Dinleyicinin kulağı uyuşur (Ear fatigue) ve etkisi kaybolur", "Tarihin en iyi eseri olur", "Sesi daha iyi duyulur"], a: "Dinleyicinin kulağı uyuşur (Ear fatigue) ve etkisi kaybolur", e: "Dinleyicinin kulağı uyuşur (Ear fatigue) ve etkisi kaybolur doğru seçenektir. Tarihin en iyi eseri olur ise bu bağlamda uygun değildir." },
            { q: "Kontrast neye benzer?", options: ["Simsiyah bir karanlığın içinde aniden yanan tek bir beyaz muma", "Gri bir duvara", "Dümdüz bir yola"], a: "Simsiyah bir karanlığın içinde aniden yanan tek bir beyaz muma", e: "Simsiyah bir karanlığın içinde aniden yanan tek bir beyaz muma doğru seçenektir. Gri bir duvara ise bu bağlamda uygun değildir." }
        ]
    },
    {
        id: 35, title: "35. Konçerto: Soliste Eşlik Etmek (Accompaniment)",
        content: "<p>Konçerto, orkestranın önünde tek bir solistin (Örn: Solo Kemancı veya Piyanist) olduğu formdur. Orkestranın görevi bu solisti ezmek değil, ona eşlik etmektir. Orkestratör, solist çalarken orkestranın sesini (özellikle aynı frekanstaki aletleri) seyreltir. Solist sustuğunda ise (Ritornello) orkestra tekrar gürleyerek devreye girer.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Orkestra, kralın (solist) etrafındaki korumalar gibidir. Kral konuşurken (solist çalarken) korumalar saygıyla susar ve sadece arka planda dururlar. Kral konuşmasını bitirip geri çekildiğinde, korumalar kılıçlarını çeker ve yeri göğü inletirler.</p>",
        questions: [
            { q: "Önde bir solist ve arkada orkestranın olduğu form hangisidir?", options: ["Konçerto (Concerto)", "Senfoni", "Füg"], a: "Konçerto (Concerto)", e: "Konçerto (Concerto) doğrudur. Senfoni ve Füg bu bağlamda geçerli değildir." },
            { q: "Solist çok narin bir pasaj çalarken orkestratör ne yapmalıdır?", options: ["Orkestrayı hafifletip seyreltmeli (Şeffaf Eşlik)", "Tüm orkestrayı bağırtmalı", "Davul vurmalı"], a: "Orkestrayı hafifletip seyreltmeli (Şeffaf Eşlik)", e: "Orkestrayı hafifletip seyreltmeli (Şeffaf Eşlik) doğru seçenektir. Tüm orkestrayı bağırtmalı ise bu bağlamda uygun değildir." },
            { q: "Solistin sustuğu ve orkestranın gövde gösterisi yaptığı geçişlere ne denir?", options: ["Ritornello (Geri dönüş) / Tutti", "Pizzicato", "Senkop"], a: "Ritornello (Geri dönüş) / Tutti", e: "Ritornello (Geri dönüş) / Tutti bu kavramın doğru karşılığıdır. Pizzicato ise farklı bir terimdir." }
        ]
    },
    {
        id: 36, title: "36. Vokal / Koro Orkestrasyonu",
        content: "<p>İnsan sesi (Koro veya Opera sanatçısı) dünyanın en hassas enstrümanıdır. Orkestra bir vokaliste eşlik ediyorsa, vokalin frekansında (örneğin Soprano söylüyorsa o tiz frekanslarda) çok kalabalık aletler bulundurulmaz, yoksa sözler anlaşılamaz. Koro eşliğinde ise orkestra genellikle koroyu kelime kelime destekler (Doubling) veya tam zıt bir armoni çalar.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Bir vokalist sahnede şiir okuyorsa, arkasındaki enstrümanların radyosu son ses açık olmamalıdır. Eğer şarkıcıyla aynı frekansta (aynı radyoda) gürültü yaparsan, seyirci adamın şiir mi okuduğunu yoksa öksürdüğünü mü anlayamaz.</p>",
        questions: [
            { q: "Vokalist şarkı söylerken orkestrasyonda neye aşırı dikkat edilir?", options: ["Vokalin frekansında (ses aralığında) karmaşa ve çamur yaratmamaya", "Sürekli trompet çalınmasına", "Koronun susmasına"], a: "Vokalin frekansında (ses aralığında) karmaşa ve çamur yaratmamaya", e: "Vokalin frekansında (ses aralığında) karmaşa ve çamur yaratmamaya doğru seçenektir. Sürekli trompet çalınmasına ise bu bağlamda uygun değildir." },
            { q: "Eğer soprano (ince sesli kadın) söylüyorsa, o bölgedeki flütler ne yapmalıdır?", options: ["Kısılmalı veya farklı bir nota çalmalıdır (Yolu açmalıdır)", "Daha çok bağırmalıdır", "Timpani çalmalıdır"], a: "Kısılmalı veya farklı bir nota çalmalıdır (Yolu açmalıdır)", e: "Kısılmalı veya farklı bir nota çalmalıdır (Yolu açmalıdır) doğru seçenektir. Daha çok bağırmalıdır ise bu bağlamda uygun değildir." },
            { q: "İnsan sesi, orkestral aletlere göre nasıldır?", options: ["Çok daha hassas ve sözlerin anlaşılması için boşluk gerektiren yapıdadır", "Trompetten daha gürültülüdür", "Akor basar"], a: "Çok daha hassas ve sözlerin anlaşılması için boşluk gerektiren yapıdadır", e: "Çok daha hassas ve sözlerin anlaşılması için boşluk gerektiren yapıdadır — bu sorunun bağlamında en doğru açıklamadır." }
        ]
    },
    {
        id: 37, title: "37. Orkestral Efektler (Coloristic Effects)",
        content: "<p>Modern orkestrada bazen kemanların yaylarının tahta kısmıyla tellere vurması (Col Legno), flütçülerin tuşlara hava üflemeden sertçe basarak tıkırtı yapması (Key slaps) veya arpistlerin telleri yumruklaması istenir. Melodiden ziyade doğrudan ritmik veya ürkütücü bir 'Ses Efekti' (Sound Design) yaratmak için kullanılır (Örn: Korku filmleri).</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Bu, bir arabayı sürmek yerine, kaputuna ritmik olarak vurarak, kapılarını sertçe çarparak o arabadan müzikal bir gürültü (perküsyon) şovu çıkarmak gibidir. Aletin amacı dışında kullanımıdır.</p>",
        questions: [
            { q: "Yaylıların yayın tahtasıyla tellere vurarak çıkardığı perküsyonsu sese ne denir?", options: ["Col Legno", "Pizzicato", "Vibrato"], a: "Col Legno", e: "Col Legno bu kavramın doğru karşılığıdır. Pizzicato ise farklı bir terimdir." },
            { q: "Flütçülerin tuşlara sertçe vurarak (Key slaps) çıkardığı ses ne amaçla kullanılır?", options: ["Melodi dışı perküsyon veya ürkütücü ses efekti (Color/Sound Design)", "Şarkıyı hızlandırmak", "Romantik duygu"], a: "Melodi dışı perküsyon veya ürkütücü ses efekti (Color/Sound Design)", e: "Melodi dışı perküsyon veya ürkütücü ses efekti (Color/Sound Design) — bu, söz konusu durumun temel nedenidir/amacıdır." },
            { q: "Bu tarz avangart/korkutucu efektler günümüzde en çok nerede kullanılır?", options: ["Korku ve Gerilim Filmleri (Modern Soundtrackler)", "Ninni Söylemede", "Dini Ayinlerde"], a: "Korku ve Gerilim Filmleri (Modern Soundtrackler)", e: "Korku ve Gerilim Filmleri (Modern Soundtrackler) — bu, söz konusu öğenin doğru konumudur/yeridir." }
        ]
    },
    {
        id: 38, title: "38. Akustik ve Konser Salonu Faktörü",
        content: "<p>Orkestranın sesi sadece aletlerden değil, çaldıkları odadan da oluşur. 120 kişilik orkestra, 'kuru' (yankısız) bir odada çalarsa çamur gibi ve kopuk duyulur. 'Islak' (çok yankılı) dev bir kilisede çalarsa notalar birbirine girer. İyi bir orkestratör, eserin çalınacağı salonun 'Reverb' (Yankı) süresini (örn: 2 saniye) hesabata katarak notaları yazar.</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Şarkı bir balıksa, konser salonu o balığın yüzdüğü akvaryumdur. Eğer su bulanıksa (kötü akustik), balık ne kadar güzel olursa olsun seyirci onu net göremez. Akustik, orkestranın son görünmez enstrümanıdır.</p>",
        questions: [
            { q: "Orkestranın sesini şekillendiren görünmez son enstrüman nedir?", options: ["Konser Salonunun Akustiği (Yankısı)", "Şefin ayakkabısı", "Notaların kağıdı"], a: "Konser Salonunun Akustiği (Yankısı)", e: "Konser Salonunun Akustiği (Yankısı) — bu tanım bu kavramı en doğru şekilde açıklar." },
            { q: "Çok yankılı (Islak/Reverb) bir salonda çok hızlı notalar çalınırsa ne olur?", options: ["Sesler havada birbirine karışarak çamur (Muddy) olur", "Daha temiz duyulur", "Hiçbir şey olmaz"], a: "Sesler havada birbirine karışarak çamur (Muddy) olur", e: "Sesler havada birbirine karışarak çamur (Muddy) olur doğru seçenektir. Daha temiz duyulur ise bu bağlamda uygun değildir." },
            { q: "Usta bir besteci/orkestratör nota yazarken neyi hesaba katar?", options: ["Salonun yankı süresini (Reverb decay)", "Sadece kendi kulağını", "Biletlerin fiyatını"], a: "Salonun yankı süresini (Reverb decay)", e: "Salonun yankı süresini (Reverb decay) — bu, söz konusu öğenin temel işlevi/katkısıdır." }
        ]
    },
    {
        id: 39, title: "39. Modern Film Orkestrasyonu (Hollywood Sound)",
        content: "<p>John Williams, Hans Zimmer gibi ustaların geliştirdiği bu stilde, geleneksel kurallar elektronik müzik ve devasa vurmalılarla birleşir. Yaylılar aralıksız Ostinato (ritmik yürüyüş) çalar, Kornolar 8 kişi (normalin 2 katı) olarak inanılmaz kalın ve epik (Brass Braam) bir şekilde tüm salonu titretir. Dinamikler akustik sınırları aşar (Mikrofonlama sayesinde).</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Hollywood Sound, klasik orkestraya Marvel süper kahraman kostümü giydirmek ve eline lazer silahı vermektir. Ses, doğal akustikten çıkmış, mikrofon ve efektlerle devasa bir stadyum konserine dönüşmüştür.</p>",
        questions: [
            { q: "Hans Zimmer tarzı modern film orkestrasyonlarında sıkça duyulan o devasa, titreyen kalın korno/brass efektine ne denir?", options: ["Braam (Inception Braam)", "Pizzicato", "Vibrato"], a: "Braam (Inception Braam)", e: "Braam (Inception Braam) bu kavramın doğru karşılığıdır. Pizzicato ise farklı bir terimdir." },
            { q: "Modern Hollywood sesinde hangi enstrüman grubunun sayısı genelde gelenekselin çok üzerindedir?", options: ["Kornolar (Horns) ve Vurmalılar", "Flütler", "Klavsenler"], a: "Kornolar (Horns) ve Vurmalılar", e: "Kornolar (Horns) ve Vurmalılar doğrudur. Flütler ve Klavsenler bu bağlamda geçerli değildir." },
            { q: "Hollywood orkestrasyonu neden klasik orkestradan çok daha gürültülü ve bas ağırlıklıdır?", options: ["Elektronik katmanlar (Synths) ve yakın mikrofonlama destekli olduğu için", "Daha iyi çaldıkları için", "Küçük odada çaldıkları için"], a: "Elektronik katmanlar (Synths) ve yakın mikrofonlama destekli olduğu için", e: "Elektronik katmanlar (Synths) ve yakın mikrofonlama destekli olduğu için — bu, söz konusu durumun temel nedenidir/amacıdır." }
        ]
    },
    {
        id: 40, title: "40. Orkestrasyonda En Sık Yapılan Hatalar",
        content: "<p>Acemi orkestratörlerin en büyük 3 hatası şunlardır: 1) Soliste veya melodiye yer bırakmamak (Over-orchestration/Çok kalın orkestrasyon). 2) Klavyede (Piyano) yazdıkları dar akorları orkestraya aynen taşımak (Çamurlaşma). 3) Üflemeli müzisyenlere nefes alacak es (boşluk) yazmamak (Adamların ölmesini beklemek).</p>",
        detailedContent: "<p><b>Benzetme (Analogy):</b> Acemi orkestratör tuvale elindeki tüm boyaları aynı anda boca eden bir çocuk gibidir; sonuç simsiyah bir lekedir. Usta orkestratör ise, nereyi boş bırakacağını ve hangi rengi ne kadar seyreltmesi gerektiğini bilen bir ressamdır.</p>",
        questions: [
            { q: "Acemi bir orkestratörün nefesli çalgılara yapabileceği en kötü yazım hatası nedir?", options: ["Nefes almaları için hiç boşluk (Es) bırakmamak", "Onlara çok kolay nota yazmak", "Solo vermek"], a: "Nefes almaları için hiç boşluk (Es) bırakmamak", e: "Nefes almaları için hiç boşluk (Es) bırakmamak — bu tanım bu kavramı en doğru şekilde açıklar." },
            { q: "Piyano akorları orkestraya birebir kopyalanırsa ne sorunu oluşur?", options: ["Bas notalar birbirine çok yakın girerek çamur (Muddy) ses yaratır", "Harika duyulur", "Çok tiz olur"], a: "Bas notalar birbirine çok yakın girerek çamur (Muddy) ses yaratır", e: "Bas notalar birbirine çok yakın girerek çamur (Muddy) ses yaratır doğru seçenektir. Harika duyulur ise bu bağlamda uygun değildir." },
            { q: "Herkesin her an (sürekli) çalmasına (Over-orchestration) ne sebep olur?", options: ["Müzikal odak kaybolur, dinamik ve gri bir gürültü oluşur", "Harika bir koro hissi verir", "Sesi kısar"], a: "Müzikal odak kaybolur, dinamik ve gri bir gürültü oluşur", e: "Müzikal odak kaybolur, dinamik ve gri bir gürültü oluşur doğru seçenektir. Harika bir koro hissi verir ise bu bağlamda uygun değildir." }
        ]
    }
];



var allCourses = {
    "music_theory": {
        name: "Müzik Teorisi",
        lessons: musicTheoryLessons
    },
    "string_instruments": {
        name: "Yaylı Çalgılar",
        lessons: stringInstrumentLessons
    },
    "wind_instruments": {
        name: "Üflemeli Çalgılar",
        lessons: windInstrumentLessons
    },
    "percussion_instruments": {
        name: "Vurmalı Çalgılar",
        lessons: percussionInstrumentLessons
    },
    "keyboard_instruments": {
        name: "Tuşlu Çalgılar",
        lessons: keyboardInstrumentLessons
    },
    "orchestra": {
        name: "Orkestra",
        lessons: orchestraLessons
    },
    "song_production": {
        name: "Şarkı Yapımı",
        lessons: songProductionLessons
    },
    "rhythm": {
        name: "Ritim",
        lessons: rhythmLessons
    },
    "guitar": {
        name: "Gitar",
        lessons: guitarLessons
    },
    "bass_guitar": {
        name: "Bas Gitar",
        lessons: bassGuitarLessons
    },
    "drums": {
        name: "Bateri",
        lessons: drumsLessons
    },
    "vocals": {
        name: "Vokal",
        lessons: vocalsLessons
    },
    "piano": {
        name: "Piyano",
        lessons: pianoLessons
    },
    "keyboard": {
        name: "Klavye",
        lessons: keyboardSynthLessons
    },
    "tone_effects": {
        name: "Ton Bulma / Efektler",
        lessons: toneEffectsLessons
    },
    "recording": {
        name: "Kayıt Almak",
        lessons: recordingLessons
    },
    "publishing": {
        name: "Yayınlamak",
        lessons: publishingLessons
    },
    "music_history": {
        name: "Müzik Tarihi",
        lessons: musicHistoryLessons
    },
    "ear_training": {
        name: "Kulak Eğitimi",
        lessons: earTrainingLessons
    },
    "songwriting": {
        name: "Şarkı Yazma",
        lessons: songwritingLessons
    }
};

var crossRefDict = {
    "diyez": { course: "music_theory", lesson: 16, tip: "Yarım ses tizleştiren (#) işaret. Piyanodaki siyah tuşları oluşturur." },
    "bemol": { course: "music_theory", lesson: 16, tip: "Yarım ses pesleştiren (b) işaret. Diyezin tersi yönde çalışır." },
    "tempo": { course: "music_theory", lesson: 11, tip: "Müziğin hızı. BPM (Beats Per Minute) ile ölçülür." },
    "staccato": { course: "music_theory", lesson: 9, tip: "Notaların kısa, kesik ve zıplayarak çalınması." },
    "legato": { course: "music_theory", lesson: 9, tip: "Notaların pürüzsüzce, aralarında boşluk bırakmadan bağlanması." },
    "crescendo": { course: "music_theory", lesson: 8, tip: "Sesi yavaşça ve kademeli olarak artırma." },
    "diminuendo": { course: "music_theory", lesson: 8, tip: "Sesi yavaşça ve kademeli olarak azaltma." },
    "forte": { course: "music_theory", lesson: 8, tip: "Güçlü ve yüksek sesle çalma dinamiği (f)." },
    "treble clef": { course: "music_theory", lesson: 5, tip: "Sol Anahtarı. İnce/tiz sesler için kullanılır." },
    "bass clef": { course: "music_theory", lesson: 5, tip: "Fa Anahtarı. Kalın/pes sesler için kullanılır." },
    "majör dizi": { course: "music_theory", lesson: 18, tip: "Mutlu ve aydınlık hissiyat veren dizi. Formül: T-T-Y-T-T-T-Y." },
    "minör dizi": { course: "music_theory", lesson: 19, tip: "Hüzünlü ve melankolik hissiyat veren dizi." },
    "pentatonik": { course: "music_theory", lesson: 23, tip: "5 notadan oluşan evrensel dizi. Rock ve blues sololarının temeli." },
    "senkop": { course: "music_theory", lesson: 15, tip: "Vurgunun güçlü zamandan zayıf zamana kaydırılması. Groove yaratır." },
    "arpej": { course: "music_theory", lesson: 33, tip: "Akor notalarının aynı anda değil, sırayla (kırılarak) çalınması." },
    "akor": { course: "music_theory", lesson: 31, tip: "Üç veya daha fazla notanın aynı anda çalınmasıyla oluşan ses kümesi." },
    "kadans": { course: "music_theory", lesson: 43, tip: "Müzikal cümlelerin bitişindeki akor ilerleme kalıpları." },
    "vibrato": { course: "string_instruments", lesson: 6, tip: "Parmağın tel üzerinde hızlı ileri-geri hareketiyle sese sıcaklık katma tekniği." },
    "pizzicato": { course: "string_instruments", lesson: 7, tip: "Yaylı çalgılarda telin yay yerine parmakla çekilerek çalınması." },
    "tremolo": { course: "string_instruments", lesson: 23, tip: "Aynı nota üzerinde yayın çok hızlı hareketiyle titreşim yaratma." },
    "embouchure": { course: "wind_instruments", lesson: 3, tip: "Üflemeli çalgılarda dudak, diş ve yüz kaslarının ağızlık pozisyonu." },
    "diyafram": { course: "wind_instruments", lesson: 2, tip: "Karın boşluğundaki kas. Nefes desteğinin ve iyi tonun sırrı." },
    "donanım": { course: "music_theory", lesson: 17, tip: "Şarkının başındaki diyez/bemol işaretleri. Tonaliteyi belirtir." },
    "kontrpuan": { course: "music_theory", lesson: 46, tip: "Bağımsız melodilerin kurallı şekilde bir arada yürütülmesi sanatı." },
    "triplet": { course: "music_theory", lesson: 4, tip: "2 notalık süreye 3 nota sığdırma. Üçleme." },
    "kromatik": { course: "music_theory", lesson: 22, tip: "12 yarım sesin tamamını art arda çalan dizi." },
    "oktav": { course: "music_theory", lesson: 28, tip: "Aynı notanın ince ve kalın versiyonu arasındaki 12 yarım tonluk mesafe." },
    "hook": { course: "songwriting", lesson: 7, tip: "Şarkının en akılda kalıcı ve tekrarlanan öğesi. Hit şarkıların sırrı." },
    "bridge": { course: "songwriting", lesson: 9, tip: "Verse ve Chorus'tan farklılaşan, şarkıya sürpriz katan bölüm." },
    "leitmotif": { course: "music_history", lesson: 7, tip: "Wagner'in icat ettiği, her karaktere özgü müzikal tema tekniği." },
    "audiation": { course: "ear_training", lesson: 15, tip: "Müziği fiziksel olarak duymadan zihinde canlandırabilme yeteneği." },
    "blues": { course: "music_history", lesson: 9, tip: "19. yüzyılda Afro-Amerikalılardan doğan, modern müziğin atası." },
    "caz": { course: "music_history", lesson: 10, tip: "Doğaçlama temelli, New Orleans'ta doğan müzik türü." },
    "poliritim": { course: "ear_training", lesson: 21, tip: "Aynı anda iki veya daha fazla farklı ritmik kalıbın çalınması." }
};

var currentCourseKey = "music_theory";
var currentLessonId = 1;
var userAnswers = {};
var _translationsLoaded = false;
var _TRANSLATION_PARTS = 8;
var bigQuizMode = false;
var bigQuizQuestions = [];
var songAnalysisMode = false;
var currentSongId = null;
var songFilterInstrument = "all";
var songFilterDifficulty = "all";

function updateStaticUI() {
    document.title = t("siteTitle");
    document.getElementById("searchBtn").textContent = t("searchBtn");
    document.getElementById("searchInput").placeholder = t("searchPlaceholder");
    document.querySelector(".searchHint").textContent = t("searchHint");
    document.getElementById("detailButton").textContent = t("detailButton");
    document.querySelector("#quizContainer h3").textContent = t("quizTitle");
    document.getElementById("retryButton").textContent = t("retryButton");
    document.getElementById("nextButton").textContent = t("nextButton");
}

var langLabels = { tr: "TR", en: "EN", nl: "NL", es: "ES" };

function getProgress(courseKey) {
    try {
        var data = JSON.parse(localStorage.getItem("progress_" + courseKey) || "{}");
        return data;
    } catch(e) { return {}; }
}

function saveProgress(courseKey, lessonId, score, total) {
    var data = getProgress(courseKey);
    data[lessonId] = { score: score, total: total, completed: score === total };
    try { localStorage.setItem("progress_" + courseKey, JSON.stringify(data)); } catch(e) {}
}

function isLessonCompleted(courseKey, lessonId) {
    var data = getProgress(courseKey);
    return data[lessonId] && data[lessonId].completed;
}

function getCompletedCount(courseKey) {
    var data = getProgress(courseKey);
    var count = 0;
    var keys = Object.keys(data);
    for (var i = 0; i < keys.length; i++) {
        if (data[keys[i]].completed) count++;
    }
    return count;
}

function toggleSidebar() {
    document.getElementById("sidebar").classList.toggle("open");
    document.getElementById("sidebarOverlay").classList.toggle("open");
}

function closeSidebar() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebarOverlay").classList.remove("open");
}

function toggleLangMenu() {
    document.getElementById("langDropdown").classList.toggle("open");
}

function updateLangUI(lang) {
    document.getElementById("langToggle").textContent = "🌐 " + langLabels[lang];
    document.getElementById("langDropdown").classList.remove("open");
    var opts = document.querySelectorAll(".langOption");
    for (var i = 0; i < opts.length; i++) {
        opts[i].classList.remove("active");
        if (opts[i].getAttribute("data-lang") === lang) {
            opts[i].classList.add("active");
        }
    }
}

function setLanguage(lang) {
    currentLang = lang;
    try { localStorage.setItem("siteLang", lang); } catch(e) {}
    updateLangUI(lang);

    if (lang === "tr") {
        updateStaticUI();
        renderNavbar();
        renderSidebar();
        loadLesson(currentLessonId);
        return;
    }

    if (_translationsLoaded) {
        updateStaticUI();
        renderNavbar();
        renderSidebar();
        loadLesson(currentLessonId);
        return;
    }

    var loaded = 0;
    for (var p = 1; p <= _TRANSLATION_PARTS; p++) {
        var s = document.createElement("script");
        s.src = "lang-part" + p + ".js";
        (function(total) {
            s.onload = s.onerror = function() {
                loaded++;
                if (loaded >= total) {
                    _translationsLoaded = true;
                    updateStaticUI();
                    renderNavbar();
                    renderSidebar();
                    loadLesson(currentLessonId);
                }
            };
        })(_TRANSLATION_PARTS);
        document.head.appendChild(s);
    }
}

function initApp() {
    updateLangUI(currentLang);

    if (currentLang !== "tr") {
        var loaded = 0;
        for (var p = 1; p <= _TRANSLATION_PARTS; p++) {
            var s = document.createElement("script");
            s.src = "lang-part" + p + ".js";
            (function(total) {
                s.onload = s.onerror = function() {
                    loaded++;
                    if (loaded >= total) {
                        _translationsLoaded = true;
                        updateStaticUI();
                        renderNavbar();
                        loadCourse("music_theory");
                    }
                };
            })(_TRANSLATION_PARTS);
            document.head.appendChild(s);
        }
        return;
    }

    updateStaticUI();
    renderNavbar();
    loadCourse("music_theory");
}

function renderNavbar() {
    var navbar = document.getElementById("topNavbar");
    navbar.innerHTML = "";

    var keys = Object.keys(allCourses);
    for (var i = 0; i < keys.length; i++) {
        var key = keys[i];

        var btn = document.createElement("button");
        btn.innerText = getCourseName(key);

        (function(k) {
            btn.onclick = function() { loadCourse(k); };
        })(key);

        if (!songAnalysisMode && key === currentCourseKey) {
            btn.className = "active";
        }
        navbar.appendChild(btn);
    }

    var songBtn = document.createElement("button");
    songBtn.innerText = t("songAnalysis");
    songBtn.className = "songAnalysisNavBtn" + (songAnalysisMode ? " active" : "");
    songBtn.onclick = function() { enterSongAnalysis(); };
    navbar.appendChild(songBtn);
}

function loadCourse(courseKey) {
    songAnalysisMode = false;
    currentSongId = null;
    currentCourseKey = courseKey;
    currentLessonId = 1;
    renderNavbar();
    renderSidebar();
    loadLesson(currentLessonId);
}

function renderSidebar() {
    var sidebar = document.getElementById("sidebar");
    sidebar.innerHTML = "";

    var lessons = allCourses[currentCourseKey].lessons;
    var total = lessons.length;
    var beginnerEnd = Math.ceil(total / 3);
    var intermediateEnd = Math.ceil(2 * total / 3);

    var completedCount = getCompletedCount(currentCourseKey);
    var progressBarDiv = document.createElement("div");
    progressBarDiv.className = "progressBar";
    var progressFill = document.createElement("div");
    progressFill.className = "progressFill";
    progressFill.style.width = (total > 0 ? Math.round((completedCount / total) * 100) : 0) + "%";
    progressBarDiv.appendChild(progressFill);
    sidebar.appendChild(progressBarDiv);
    var progressText = document.createElement("div");
    progressText.className = "progressText";
    progressText.textContent = completedCount + " / " + total;
    sidebar.appendChild(progressText);

    var sections = [
        { start: 0, end: beginnerEnd, label: t("beginner"), badgeClass: "beginner" },
        { start: beginnerEnd, end: intermediateEnd, label: t("intermediate"), badgeClass: "intermediate" },
        { start: intermediateEnd, end: total, label: t("professional"), badgeClass: "professional" }
    ];

    for (var s = 0; s < sections.length; s++) {
        var sec = sections[s];
        if (sec.start >= total) continue;

        var divider = document.createElement("div");
        divider.className = "levelDivider";
        divider.innerHTML = sec.label + ' <span class="levelBadge ' + sec.badgeClass + '">' + sec.label + '</span>';
        sidebar.appendChild(divider);

        for (var i = sec.start; i < sec.end && i < total; i++) {
            var lesson = lessons[i];
            var translated = getTranslatedLesson(currentCourseKey, lesson.id);
            var btn = document.createElement("button");
            var titleText = translated ? translated.title : lesson.title;
            if (isLessonCompleted(currentCourseKey, lesson.id)) {
                btn.innerHTML = '<span class="checkmark">&#10003;</span>' + titleText;
            } else {
                btn.innerText = titleText;
            }

            (function(id) {
                btn.onclick = function() { loadLesson(id); closeSidebar(); };
            })(lesson.id);

            if (!bigQuizMode && lesson.id === currentLessonId) {
                btn.className = "active";
            }
            sidebar.appendChild(btn);
        }

        var qCount = countSectionQuestions(currentCourseKey, sec.start, sec.end);
        if (qCount > 0) {
            var quizBtn = document.createElement("button");
            quizBtn.className = "sectionQuizBtn";
            if (bigQuizMode && bigQuizSectionLabel === sec.label) {
                quizBtn.classList.add("active");
            }
            quizBtn.innerHTML = '<span class="quizIcon">&#9997;</span> ' + t("sectionQuiz") + ": " + sec.label + ' <span class="qCount">(' + qCount + t("questionCount") + ')</span>';
            (function(start, end, label) {
                quizBtn.onclick = function() { loadSectionQuiz(start, end, label); closeSidebar(); };
            })(sec.start, sec.end, sec.label);
            sidebar.appendChild(quizBtn);
        }
    }

    var totalQCount = countSectionQuestions(currentCourseKey, 0, total);
    if (totalQCount > 0) {
        var fullDivider = document.createElement("div");
        fullDivider.className = "levelDivider fullQuizDivider";
        fullDivider.innerHTML = t("fullQuiz");
        sidebar.appendChild(fullDivider);

        var fullQuizBtn = document.createElement("button");
        fullQuizBtn.className = "sectionQuizBtn fullQuizBtn";
        if (bigQuizMode && bigQuizSectionLabel === "__full__") {
            fullQuizBtn.classList.add("active");
        }
        fullQuizBtn.innerHTML = '<span class="quizIcon">&#127942;</span> ' + t("fullQuiz") + ' <span class="qCount">(' + totalQCount + t("questionCount") + ')</span>';
        fullQuizBtn.onclick = function() { loadFullQuiz(); closeSidebar(); };
        sidebar.appendChild(fullQuizBtn);
    }
}

function getCurrentDisplayLesson() {
    var lessons = allCourses[currentCourseKey].lessons;
    var lesson = null;
    for (var i = 0; i < lessons.length; i++) {
        if (lessons[i].id === currentLessonId) {
            lesson = lessons[i];
            break;
        }
    }
    if (!lesson) return null;
    var translated = getTranslatedLesson(currentCourseKey, currentLessonId);
    if (translated) {
        return {
            id: lesson.id,
            title: translated.title || lesson.title,
            content: translated.content || lesson.content,
            detailedContent: translated.detailedContent || lesson.detailedContent,
            questions: translated.questions || lesson.questions
        };
    }
    return lesson;
}

function loadLesson(id) {
    bigQuizMode = false;
    bigQuizQuestions = [];
    bigQuizSectionLabel = "";
    var backBtn = document.getElementById("backToLessonsBtn");
    if (backBtn) backBtn.style.display = "none";
    document.getElementById("detailButton").style.display = "";

    currentLessonId = id;
    var displayLesson = getCurrentDisplayLesson();
    if (!displayLesson) return;

    document.getElementById("lessonTitle").innerText = displayLesson.title;
    document.getElementById("lessonContent").innerHTML = displayLesson.content;
    document.getElementById("detailedContent").innerHTML = displayLesson.detailedContent;
    document.getElementById("detailedContent").style.display = "none";
    document.getElementById("nextButton").style.display = "none";
    document.getElementById("retryButton").style.display = "none";
    document.getElementById("quizMessage").innerText = "";

    document.getElementById("quizContainer").style.display = "";
    applyCrossRefs();
    renderSidebar();
    renderQuiz(displayLesson);
    document.querySelector(".mainContent").scrollTop = 0;
}

function showDetailedLesson() {
    document.getElementById("detailedContent").style.display = "block";
}

function renderQuiz(lesson) {
    var container = document.getElementById("quizQuestions");
    container.innerHTML = "";
    userAnswers = {};

    for (var i = 0; i < lesson.questions.length; i++) {
        var qObj = lesson.questions[i];
        var block = document.createElement("div");
        block.className = "questionBlock";

        var qText = document.createElement("h4");
        qText.innerText = (i + 1) + ". " + qObj.q;
        block.appendChild(qText);

        var shuffledOpts = shuffleArray(qObj.options);
        for (var j = 0; j < shuffledOpts.length; j++) {
            var optBtn = document.createElement("button");
            optBtn.className = "quizOption";
            optBtn.innerText = shuffledOpts[j];

            (function(index, selectedOpt, correctOpt, explanation, btn, parent) {
                btn.onclick = function() {
                    handleAnswer(index, selectedOpt, correctOpt, explanation, btn, parent);
                };
            })(i, shuffledOpts[j], qObj.a, qObj.e || "", optBtn, block);

            block.appendChild(optBtn);
        }
        container.appendChild(block);
    }
}

function handleAnswer(qIndex, selectedOpt, correctOpt, explanation, btn, parentBlock) {
    var buttons = parentBlock.getElementsByTagName("button");
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].disabled = true;
        if (buttons[i].innerText === correctOpt) {
            buttons[i].style.backgroundColor = "#4CAF50";
            buttons[i].style.color = "white";
        } else if (buttons[i] === btn && selectedOpt !== correctOpt) {
            buttons[i].style.backgroundColor = "#f44336";
            buttons[i].style.color = "white";
        }
    }

    if (selectedOpt !== correctOpt && explanation) {
        var expDiv = document.createElement("div");
        expDiv.className = "quizExplanation";
        expDiv.innerHTML = "<b>Doğru cevap: " + correctOpt + "</b><br>" + explanation;
        parentBlock.appendChild(expDiv);
    }

    userAnswers[qIndex] = (selectedOpt === correctOpt);
    checkAllAnswers();

    var allBlocks = document.querySelectorAll(".questionBlock");
    var nextUnanswered = null;
    for (var nb = 0; nb < allBlocks.length; nb++) {
        if (userAnswers[nb] === undefined) {
            nextUnanswered = allBlocks[nb];
            break;
        }
    }
    if (nextUnanswered) {
        setTimeout(function() { nextUnanswered.scrollIntoView({ behavior: "smooth", block: "center" }); }, 300);
    } else {
        setTimeout(function() { document.getElementById("quizMessage").scrollIntoView({ behavior: "smooth", block: "center" }); }, 300);
    }
}

function checkAllAnswers() {
    var displayLesson = getCurrentDisplayLesson();
    if (!displayLesson) return;

    var correctCount = 0;
    var keys = Object.keys(userAnswers);

    for (var k = 0; k < keys.length; k++) {
        if (userAnswers[keys[k]] === true) {
            correctCount++;
        }
    }

    var msg = document.getElementById("quizMessage");

    if (keys.length === displayLesson.questions.length) {
        saveProgress(currentCourseKey, currentLessonId, correctCount, displayLesson.questions.length);
        if (correctCount === displayLesson.questions.length) {
            msg.innerText = t("allCorrect");
            msg.style.color = "green";
            document.getElementById("nextButton").style.display = "block";
            document.getElementById("retryButton").style.display = "none";
            renderSidebar();
        } else {
            msg.innerText = correctCount + "/" + displayLesson.questions.length + t("someCorrect");
            msg.style.color = "red";
            document.getElementById("retryButton").style.display = "block";
        }
    }
}

function goToNextLesson() {
    var lessons = allCourses[currentCourseKey].lessons;
    if (currentLessonId < lessons.length) {
        loadLesson(currentLessonId + 1);
    } else {
        alert(t("courseComplete"));
    }
}

function retryQuiz() {
    if (bigQuizMode) {
        renderBigQuiz(bigQuizQuestions);
        document.getElementById("quizMessage").innerText = "";
        document.getElementById("retryButton").style.display = "none";
        return;
    }
    var displayLesson = getCurrentDisplayLesson();
    if (displayLesson) {
        renderQuiz(displayLesson);
        document.getElementById("quizMessage").innerText = "";
        document.getElementById("retryButton").style.display = "none";
        document.getElementById("nextButton").style.display = "none";
    }
}

function shuffleArray(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var temp = a[i];
        a[i] = a[j];
        a[j] = temp;
    }
    return a;
}

function countSectionQuestions(courseKey, startIdx, endIdx) {
    var lessons = allCourses[courseKey].lessons;
    var count = 0;
    for (var i = startIdx; i < endIdx && i < lessons.length; i++) {
        var lesson = lessons[i];
        var translated = getTranslatedLesson(courseKey, lesson.id);
        var qs = translated ? (translated.questions || lesson.questions) : lesson.questions;
        count += qs.length;
    }
    return count;
}

function collectQuestions(courseKey, startIdx, endIdx) {
    var lessons = allCourses[courseKey].lessons;
    var questions = [];
    for (var i = startIdx; i < endIdx && i < lessons.length; i++) {
        var lesson = lessons[i];
        var translated = getTranslatedLesson(courseKey, lesson.id);
        var displayTitle = translated ? translated.title : lesson.title;
        var qs = translated ? (translated.questions || lesson.questions) : lesson.questions;
        for (var j = 0; j < qs.length; j++) {
            questions.push({
                q: qs[j].q,
                options: qs[j].options,
                a: qs[j].a,
                e: qs[j].e,
                sourceLesson: displayTitle
            });
        }
    }
    return shuffleArray(questions);
}

var bigQuizSectionLabel = "";

function loadSectionQuiz(startIdx, endIdx, sectionLabel) {
    bigQuizMode = true;
    bigQuizSectionLabel = sectionLabel;
    bigQuizQuestions = collectQuestions(currentCourseKey, startIdx, endIdx);
    showBigQuiz(t("sectionQuiz") + ": " + sectionLabel, bigQuizQuestions);
}

function loadFullQuiz() {
    bigQuizMode = true;
    bigQuizSectionLabel = "__full__";
    var lessons = allCourses[currentCourseKey].lessons;
    bigQuizQuestions = collectQuestions(currentCourseKey, 0, lessons.length);
    showBigQuiz(t("fullQuiz") + ": " + getCourseName(currentCourseKey), bigQuizQuestions);
}

function showBigQuiz(title, questions) {
    document.getElementById("lessonTitle").innerText = title;
    document.getElementById("lessonContent").innerHTML =
        '<p class="bigQuizInfo">' + questions.length + t("questionCount") + '</p>';
    document.getElementById("detailButton").style.display = "none";
    document.getElementById("detailedContent").style.display = "none";
    document.getElementById("nextButton").style.display = "none";
    document.getElementById("retryButton").style.display = "none";
    document.getElementById("quizMessage").innerText = "";

    var backBtn = document.getElementById("backToLessonsBtn");
    if (!backBtn) {
        backBtn = document.createElement("button");
        backBtn.id = "backToLessonsBtn";
        backBtn.onclick = function() { exitBigQuiz(); };
        document.querySelector(".mainContent").appendChild(backBtn);
    }
    backBtn.textContent = t("backToLessons");
    backBtn.style.display = "block";

    renderBigQuiz(questions);
    renderSidebar();
    document.querySelector(".mainContent").scrollTop = 0;
}

function renderBigQuiz(questions) {
    var container = document.getElementById("quizQuestions");
    container.innerHTML = "";
    userAnswers = {};

    for (var i = 0; i < questions.length; i++) {
        var qObj = questions[i];
        var block = document.createElement("div");
        block.className = "questionBlock bigQuizQuestion";

        var sourceTag = document.createElement("div");
        sourceTag.className = "questionSource";
        sourceTag.textContent = t("fromLesson") + ": " + qObj.sourceLesson;
        block.appendChild(sourceTag);

        var qText = document.createElement("h4");
        qText.innerText = (i + 1) + ". " + qObj.q;
        block.appendChild(qText);

        var shuffledOptions = shuffleArray(qObj.options);
        for (var j = 0; j < shuffledOptions.length; j++) {
            var optBtn = document.createElement("button");
            optBtn.className = "quizOption";
            optBtn.innerText = shuffledOptions[j];

            (function(index, selectedOpt, correctOpt, explanation, btn, parent) {
                btn.onclick = function() {
                    handleBigQuizAnswer(index, selectedOpt, correctOpt, explanation, btn, parent);
                };
            })(i, shuffledOptions[j], qObj.a, qObj.e || "", optBtn, block);

            block.appendChild(optBtn);
        }
        container.appendChild(block);
    }
}

function handleBigQuizAnswer(qIndex, selectedOpt, correctOpt, explanation, btn, parentBlock) {
    var buttons = parentBlock.getElementsByClassName("quizOption");
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].disabled = true;
        if (buttons[i].innerText === correctOpt) {
            buttons[i].style.backgroundColor = "#4CAF50";
            buttons[i].style.color = "white";
        } else if (buttons[i] === btn && selectedOpt !== correctOpt) {
            buttons[i].style.backgroundColor = "#f44336";
            buttons[i].style.color = "white";
        }
    }

    if (selectedOpt !== correctOpt && explanation) {
        var expDiv = document.createElement("div");
        expDiv.className = "quizExplanation";
        expDiv.innerHTML = "<b>" + correctOpt + "</b><br>" + explanation;
        parentBlock.appendChild(expDiv);
    }

    userAnswers[qIndex] = (selectedOpt === correctOpt);
    checkBigQuizAnswers();

    var allBlocks = document.querySelectorAll(".questionBlock");
    var nextUnanswered = null;
    for (var nb = 0; nb < allBlocks.length; nb++) {
        if (userAnswers[nb] === undefined) {
            nextUnanswered = allBlocks[nb];
            break;
        }
    }
    if (nextUnanswered) {
        setTimeout(function() { nextUnanswered.scrollIntoView({ behavior: "smooth", block: "center" }); }, 300);
    } else {
        setTimeout(function() { document.getElementById("quizMessage").scrollIntoView({ behavior: "smooth", block: "center" }); }, 300);
    }
}

function checkBigQuizAnswers() {
    var total = bigQuizQuestions.length;
    var keys = Object.keys(userAnswers);
    if (keys.length < total) return;

    var correctCount = 0;
    for (var k = 0; k < keys.length; k++) {
        if (userAnswers[keys[k]] === true) correctCount++;
    }

    var msg = document.getElementById("quizMessage");
    if (correctCount === total) {
        msg.innerText = t("bigQuizPerfect");
        msg.style.color = "green";
        document.getElementById("retryButton").style.display = "none";
    } else {
        msg.innerText = t("bigQuizComplete") + " " + correctCount + "/" + total + t("bigQuizScore");
        msg.style.color = correctCount >= total * 0.7 ? "orange" : "red";
        document.getElementById("retryButton").style.display = "block";
    }
}

function exitBigQuiz() {
    bigQuizMode = false;
    bigQuizQuestions = [];
    bigQuizSectionLabel = "";
    var backBtn = document.getElementById("backToLessonsBtn");
    if (backBtn) backBtn.style.display = "none";
    document.getElementById("detailButton").style.display = "";
    loadLesson(currentLessonId);
}

// ====== SONG ANALYSIS ======

var INSTRUMENT_NAMES = {
    tr: { guitar: "Gitar", bass: "Bas Gitar", drums: "Bateri", piano: "Piyano", vocals: "Vokal" },
    en: { guitar: "Guitar", bass: "Bass Guitar", drums: "Drums", piano: "Piano", vocals: "Vocals" }
};
var GENRE_NAMES = {
    tr: { rock: "Rock", pop: "Pop", metal: "Metal", "funk-rock": "Funk Rock", "pop-rock": "Pop Rock", "folk-rock": "Folk Rock", grunge: "Grunge", "progressive-rock": "Prog Rock", "classic-rock": "Klasik Rock" },
    en: { rock: "Rock", pop: "Pop", metal: "Metal", "funk-rock": "Funk Rock", "pop-rock": "Pop Rock", "folk-rock": "Folk Rock", grunge: "Grunge", "progressive-rock": "Prog Rock", "classic-rock": "Classic Rock" }
};
var DIFFICULTY_NAMES = {
    tr: { beginner: "Baslangic", intermediate: "Orta Seviye", professional: "Profesyonel" },
    en: { beginner: "Beginner", intermediate: "Intermediate", professional: "Professional" }
};

function getInstrumentName(key) {
    var map = INSTRUMENT_NAMES[currentLang] || INSTRUMENT_NAMES.tr;
    return map[key] || key;
}
function getGenreName(key) {
    var map = GENRE_NAMES[currentLang] || GENRE_NAMES.tr;
    return map[key] || key;
}
function getDifficultyName(key) {
    var map = DIFFICULTY_NAMES[currentLang] || DIFFICULTY_NAMES.tr;
    return map[key] || key;
}

function getInstrumentIcon(key) {
    var icons = { guitar: "🎸", bass: "🎸", drums: "🥁", piano: "🎹", vocals: "🎤" };
    return icons[key] || "🎵";
}

function enterSongAnalysis() {
    songAnalysisMode = true;
    currentSongId = null;
    bigQuizMode = false;
    renderNavbar();
    renderSongSidebar();
    renderSongList();
    document.querySelector(".mainContent").scrollTop = 0;
}

function getFilteredSongs() {
    var songs = SONG_DATABASE;
    if (songFilterDifficulty !== "all") {
        songs = songs.filter(function(s) { return s.difficulty === songFilterDifficulty; });
    }
    if (songFilterInstrument !== "all") {
        songs = songs.filter(function(s) { return s.instruments && s.instruments[songFilterInstrument]; });
    }
    return songs;
}

function renderSongSidebar() {
    var sidebar = document.getElementById("sidebar");
    sidebar.innerHTML = "";

    var title = document.createElement("div");
    title.className = "sidebarSectionTitle";
    title.textContent = t("songAnalysis");
    sidebar.appendChild(title);

    var filterDiv = document.createElement("div");
    filterDiv.className = "songFilters";

    var instLabel = document.createElement("label");
    instLabel.textContent = t("filterInstrument");
    filterDiv.appendChild(instLabel);
    var instSelect = document.createElement("select");
    instSelect.innerHTML = '<option value="all">' + t("allInstruments") + '</option>';
    var instKeys = ["guitar", "bass", "drums", "piano", "vocals"];
    for (var i = 0; i < instKeys.length; i++) {
        var opt = document.createElement("option");
        opt.value = instKeys[i];
        opt.textContent = getInstrumentName(instKeys[i]);
        if (songFilterInstrument === instKeys[i]) opt.selected = true;
        instSelect.appendChild(opt);
    }
    instSelect.onchange = function() { songFilterInstrument = this.value; renderSongSidebar(); renderSongList(); };
    filterDiv.appendChild(instSelect);

    var diffLabel = document.createElement("label");
    diffLabel.textContent = t("filterDifficulty");
    filterDiv.appendChild(diffLabel);
    var diffSelect = document.createElement("select");
    diffSelect.innerHTML = '<option value="all">' + t("allDifficulties") + '</option>';
    var diffKeys = ["beginner", "intermediate", "professional"];
    for (var d = 0; d < diffKeys.length; d++) {
        var dopt = document.createElement("option");
        dopt.value = diffKeys[d];
        dopt.textContent = getDifficultyName(diffKeys[d]);
        if (songFilterDifficulty === diffKeys[d]) dopt.selected = true;
        diffSelect.appendChild(dopt);
    }
    diffSelect.onchange = function() { songFilterDifficulty = this.value; renderSongSidebar(); renderSongList(); };
    filterDiv.appendChild(diffSelect);
    sidebar.appendChild(filterDiv);

    var songs = getFilteredSongs();
    for (var s = 0; s < songs.length; s++) {
        var song = songs[s];
        var btn = document.createElement("button");
        var instIcons = "";
        if (song.instruments) {
            var ikeys = Object.keys(song.instruments);
            for (var ik = 0; ik < ikeys.length; ik++) {
                instIcons += getInstrumentIcon(ikeys[ik]);
            }
        }
        btn.innerHTML = '<span class="songSidebarIcons">' + instIcons + '</span> ' + song.title + ' <span class="songSidebarArtist">- ' + song.artist + '</span>';
        if (currentSongId === song.id) btn.className = "active";
        (function(id) {
            btn.onclick = function() { loadSong(id); closeSidebar(); };
        })(song.id);
        sidebar.appendChild(btn);
    }

    var reqBtn = document.createElement("button");
    reqBtn.className = "songRequestSidebarBtn";
    reqBtn.innerHTML = '&#9998; ' + t("songRequest");
    reqBtn.onclick = function() { showSongRequestForm(); closeSidebar(); };
    sidebar.appendChild(reqBtn);

    if (songs.length === 0) {
        var empty = document.createElement("p");
        empty.className = "songSidebarEmpty";
        empty.textContent = t("noSongsFound");
        sidebar.appendChild(empty);
    }
}

function renderSongList() {
    var titleEl = document.getElementById("lessonTitle");
    var contentEl = document.getElementById("lessonContent");
    var detailBtn = document.getElementById("detailButton");
    var detailContent = document.getElementById("detailedContent");
    var quizContainer = document.getElementById("quizContainer");
    var nextBtn = document.getElementById("nextButton");
    var retryBtn = document.getElementById("retryButton");
    var quizMsg = document.getElementById("quizMessage");
    var backBtn = document.getElementById("backToLessonsBtn");

    titleEl.innerText = t("songAnalysis");
    detailBtn.style.display = "none";
    detailContent.style.display = "none";
    quizContainer.style.display = "none";
    nextBtn.style.display = "none";
    retryBtn.style.display = "none";
    quizMsg.innerText = "";
    if (backBtn) backBtn.style.display = "none";

    var songs = getFilteredSongs();
    var html = '<div class="songGrid">';
    for (var i = 0; i < songs.length; i++) {
        var song = songs[i];
        var instIcons = "";
        if (song.instruments) {
            var ikeys = Object.keys(song.instruments);
            for (var ik = 0; ik < ikeys.length; ik++) {
                instIcons += '<span class="songCardInst" title="' + getInstrumentName(ikeys[ik]) + '">' + getInstrumentIcon(ikeys[ik]) + '</span>';
            }
        }
        html += '<div class="songCard" onclick="loadSong(' + song.id + ')">';
        html += '<div class="songCardHeader">';
        html += '<span class="songCardDifficulty ' + song.difficulty + '">' + getDifficultyName(song.difficulty) + '</span>';
        html += '<span class="songCardGenre">' + getGenreName(song.genre) + '</span>';
        html += '</div>';
        html += '<h3 class="songCardTitle">' + song.title + '</h3>';
        html += '<p class="songCardArtist">' + song.artist + ' (' + song.year + ')</p>';
        html += '<div class="songCardInstruments">' + instIcons + '</div>';
        html += '<div class="songCardMeta">' + song.tempo + ' | ' + song.timeSignature + ' | ' + song.key + '</div>';
        html += '</div>';
    }
    html += '</div>';

    if (songs.length === 0) {
        html = '<p class="noSongsMsg">' + t("noSongsFound") + '</p>';
    }

    html += '<div class="songRequestBanner" onclick="showSongRequestForm()">';
    html += '<span class="songRequestIcon">&#9998;</span> ';
    html += '<span>' + t("songRequest") + '</span>';
    html += '</div>';

    contentEl.innerHTML = html;
}

function loadSong(id) {
    currentSongId = id;
    songAnalysisMode = true;
    var song = null;
    for (var i = 0; i < SONG_DATABASE.length; i++) {
        if (SONG_DATABASE[i].id === id) { song = SONG_DATABASE[i]; break; }
    }
    if (!song) return;

    renderNavbar();
    renderSongSidebar();

    var titleEl = document.getElementById("lessonTitle");
    var contentEl = document.getElementById("lessonContent");
    var detailBtn = document.getElementById("detailButton");
    var detailContent = document.getElementById("detailedContent");
    var quizContainer = document.getElementById("quizContainer");
    var nextBtn = document.getElementById("nextButton");
    var retryBtn = document.getElementById("retryButton");
    var quizMsg = document.getElementById("quizMessage");
    var backBtn = document.getElementById("backToLessonsBtn");

    titleEl.innerText = song.title + " - " + song.artist;
    detailBtn.style.display = "none";
    detailContent.style.display = "none";
    quizContainer.style.display = "none";
    nextBtn.style.display = "none";
    retryBtn.style.display = "none";
    quizMsg.innerText = "";
    if (backBtn) backBtn.style.display = "none";

    var html = '';

    html += '<div class="songMeta">';
    html += '<span class="songMetaDifficulty ' + song.difficulty + '">' + t("difficulty") + ': ' + getDifficultyName(song.difficulty) + '</span>';
    html += '<span class="songMetaItem">' + t("songGenre") + ': ' + getGenreName(song.genre) + '</span>';
    html += '<span class="songMetaItem">' + t("tempo") + ': ' + song.tempo + '</span>';
    html += '<span class="songMetaItem">' + t("timeSignature") + ': ' + song.timeSignature + '</span>';
    html += '<span class="songMetaItem">' + t("keyLabel") + ': ' + song.key + '</span>';
    html += '</div>';

    if (song.chords) {
        html += '<div class="songChords"><b>' + t("chordsLabel") + ':</b> ' + song.chords + '</div>';
    }

    if (song.instruments) {
        var instKeys = Object.keys(song.instruments);
        html += '<div class="songInstrumentTabs">';
        for (var ik = 0; ik < instKeys.length; ik++) {
            var instKey = instKeys[ik];
            html += '<button class="songInstTab' + (ik === 0 ? ' active' : '') + '" onclick="switchSongTab(this, \'' + instKey + '\')" data-inst="' + instKey + '">';
            html += getInstrumentIcon(instKey) + ' ' + getInstrumentName(instKey);
            html += '</button>';
        }
        html += '</div>';

        for (var ik2 = 0; ik2 < instKeys.length; ik2++) {
            var iKey = instKeys[ik2];
            var inst = song.instruments[iKey];
            html += '<div class="songInstContent' + (ik2 === 0 ? ' active' : '') + '" data-inst="' + iKey + '">';
            if (inst.info) {
                html += '<p class="songInstInfo">' + inst.info + '</p>';
            }
            if (inst.sections) {
                for (var si = 0; si < inst.sections.length; si++) {
                    var sec = inst.sections[si];
                    html += '<div class="songTabSection">';
                    html += '<h4>' + sec.name + '</h4>';
                    html += '<pre class="songTabPre">' + escapeHtml(sec.tab) + '</pre>';
                    html += '</div>';
                }
            }
            html += '</div>';
        }
    }

    if (song.relatedLessons && song.relatedLessons.length > 0) {
        html += '<div class="songRelatedLessons">';
        html += '<h3>' + t("relatedLessonsLabel") + '</h3>';
        for (var rl = 0; rl < song.relatedLessons.length; rl++) {
            var rel = song.relatedLessons[rl];
            var courseName = getCourseName(rel.courseKey);
            var lessonTitle = "";
            if (allCourses[rel.courseKey]) {
                var lessons = allCourses[rel.courseKey].lessons;
                for (var li = 0; li < lessons.length; li++) {
                    if (lessons[li].id === rel.lessonId) {
                        var translated = getTranslatedLesson(rel.courseKey, lessons[li].id);
                        lessonTitle = translated ? translated.title : lessons[li].title;
                        break;
                    }
                }
            }
            html += '<div class="songRelatedItem" onclick="goToLessonFromSong(\'' + rel.courseKey + '\', ' + rel.lessonId + ')">';
            html += '<span class="songRelatedCourse">' + courseName + '</span>';
            html += '<span class="songRelatedTitle">' + lessonTitle + '</span>';
            if (rel.note) html += '<span class="songRelatedNote">' + rel.note + '</span>';
            html += '<span class="songRelatedGo">' + t("goToLesson") + ' &rarr;</span>';
            html += '</div>';
        }
        html += '</div>';
    }

    contentEl.innerHTML = html;
    document.querySelector(".mainContent").scrollTop = 0;
}

function escapeHtml(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function switchSongTab(btn, instKey) {
    var tabs = document.querySelectorAll(".songInstTab");
    for (var i = 0; i < tabs.length; i++) tabs[i].classList.remove("active");
    btn.classList.add("active");

    var contents = document.querySelectorAll(".songInstContent");
    for (var j = 0; j < contents.length; j++) {
        if (contents[j].getAttribute("data-inst") === instKey) {
            contents[j].classList.add("active");
        } else {
            contents[j].classList.remove("active");
        }
    }
}

function goToLessonFromSong(courseKey, lessonId) {
    songAnalysisMode = false;
    currentSongId = null;
    currentCourseKey = courseKey;
    currentLessonId = lessonId;
    renderNavbar();
    renderSidebar();
    loadLesson(lessonId);
}

function showSongRequestForm() {
    currentSongId = null;
    var titleEl = document.getElementById("lessonTitle");
    var contentEl = document.getElementById("lessonContent");
    var detailBtn = document.getElementById("detailButton");
    var detailContent = document.getElementById("detailedContent");
    var quizContainer = document.getElementById("quizContainer");
    var nextBtn = document.getElementById("nextButton");

    titleEl.innerText = t("songRequestTitle");
    detailBtn.style.display = "none";
    detailContent.style.display = "none";
    quizContainer.style.display = "none";
    nextBtn.style.display = "none";

    var html = '<div class="songRequestForm">';
    html += '<div class="songReqField"><label>' + t("songName") + '</label><input type="text" id="reqSongName" placeholder="' + t("songName") + '..."></div>';
    html += '<div class="songReqField"><label>' + t("artistName") + '</label><input type="text" id="reqArtistName" placeholder="' + t("artistName") + '..."></div>';
    html += '<div class="songReqField"><label>' + t("songComment") + '</label><textarea id="reqComment" rows="3" placeholder="' + t("songComment") + '..."></textarea></div>';
    html += '<button class="songReqSubmitBtn" onclick="submitSongRequest()">' + t("sendRequest") + '</button>';
    html += '<p id="reqMessage" class="songReqMessage"></p>';
    html += '</div>';

    if (songRequests.length > 0) {
        html += '<div class="songPendingRequests">';
        html += '<h3>' + t("pendingRequests") + '</h3>';
        for (var i = songRequests.length - 1; i >= 0; i--) {
            var req = songRequests[i];
            html += '<div class="songPendingItem">';
            html += '<b>' + escapeHtml(req.song) + '</b> - ' + escapeHtml(req.artist);
            if (req.comment) html += '<br><small>' + escapeHtml(req.comment) + '</small>';
            html += '</div>';
        }
        html += '</div>';
    }

    contentEl.innerHTML = html;
    renderSongSidebar();
    document.querySelector(".mainContent").scrollTop = 0;
}

function submitSongRequest() {
    var songName = document.getElementById("reqSongName").value.trim();
    var artistName = document.getElementById("reqArtistName").value.trim();
    var comment = document.getElementById("reqComment").value.trim();

    if (!songName || !artistName) return;

    songRequests.push({ song: songName, artist: artistName, comment: comment, date: new Date().toISOString() });
    saveSongRequests();

    document.getElementById("reqSongName").value = "";
    document.getElementById("reqArtistName").value = "";
    document.getElementById("reqComment").value = "";
    document.getElementById("reqMessage").textContent = t("requestSent");
    document.getElementById("reqMessage").style.color = "green";

    setTimeout(function() { showSongRequestForm(); }, 1500);
}

// ====== END SONG ANALYSIS ======

function openSearch() {
    document.getElementById("searchOverlay").style.display = "flex";
    var input = document.getElementById("searchInput");
    input.value = "";
    document.getElementById("searchResults").innerHTML = "";
    setTimeout(function() { input.focus(); }, 100);
}

function closeSearch() {
    document.getElementById("searchOverlay").style.display = "none";
}

function performSearch(query) {
    var results = document.getElementById("searchResults");
    results.innerHTML = "";
    if (query.length < 2) return;

    var lowerQuery = query.toLowerCase();
    var keys = Object.keys(allCourses);
    var found = [];

    for (var i = 0; i < keys.length; i++) {
        var courseKey = keys[i];
        var course = allCourses[courseKey];
        var lessons = course.lessons;

        for (var j = 0; j < lessons.length; j++) {
            var lesson = lessons[j];
            var translated = getTranslatedLesson(courseKey, lesson.id);
            var displayTitle = translated ? translated.title : lesson.title;
            var displayContent = translated ? translated.content : lesson.content;
            var titleLower = displayTitle.toLowerCase();
            var tempDiv = document.createElement("div");
            tempDiv.innerHTML = displayContent;
            var textContent = tempDiv.textContent || tempDiv.innerText || "";
            var contentLower = textContent.toLowerCase();

            if (titleLower.indexOf(lowerQuery) !== -1 || contentLower.indexOf(lowerQuery) !== -1) {
                var contextSnippet = "";
                var idx = contentLower.indexOf(lowerQuery);
                if (idx !== -1) {
                    var start = Math.max(0, idx - 40);
                    var end = Math.min(textContent.length, idx + query.length + 40);
                    var snippet = textContent.substring(start, end);
                    contextSnippet = (start > 0 ? "..." : "") + snippet + (end < textContent.length ? "..." : "");
                    var re = new RegExp("(" + query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi");
                    contextSnippet = contextSnippet.replace(re, "<mark>$1</mark>");
                }

                found.push({
                    courseKey: courseKey,
                    courseName: getCourseName(courseKey),
                    lessonId: lesson.id,
                    lessonTitle: displayTitle,
                    context: contextSnippet
                });
            }
            if (found.length >= 20) break;
        }
        if (found.length >= 20) break;
    }

    if (found.length === 0) {
        results.innerHTML = '<p style="color:#999;text-align:center;padding:20px;">' + t("noResults") + '</p>';
        return;
    }

    for (var r = 0; r < found.length; r++) {
        var item = found[r];
        var div = document.createElement("div");
        div.className = "searchResultItem";
        div.innerHTML = '<span class="searchCourse">' + item.courseName + '</span>' +
            '<h4>' + item.lessonTitle + '</h4>' +
            (item.context ? '<div class="searchContext">' + item.context + '</div>' : '');

        (function(cKey, lId) {
            div.onclick = function() {
                closeSearch();
                loadCourse(cKey);
                loadLesson(lId);
            };
        })(item.courseKey, item.lessonId);

        results.appendChild(div);
    }
}

function applyCrossRefs() {
    var contentEl = document.getElementById("lessonContent");
    var terms = Object.keys(crossRefDict);
    var walker = document.createTreeWalker(contentEl, NodeFilter.SHOW_TEXT, null, false);
    var nodesToProcess = [];
    while (walker.nextNode()) {
        nodesToProcess.push(walker.currentNode);
    }

    for (var n = 0; n < nodesToProcess.length; n++) {
        var textNode = nodesToProcess[n];
        var text = textNode.nodeValue;
        var parent = textNode.parentNode;

        if (parent.classList && parent.classList.contains("cross-ref")) continue;
        if (parent.tagName === "H1" || parent.tagName === "H2" || parent.tagName === "H3") continue;

        for (var t = 0; t < terms.length; t++) {
            var term = terms[t];
            var ref = crossRefDict[term];
            if (ref.course === currentCourseKey && ref.lesson === currentLessonId) continue;

            var lowerText = text.toLowerCase();
            var lowerTerm = term.toLowerCase();
            var idx = lowerText.indexOf(lowerTerm);

            if (idx !== -1) {
                var before = text.substring(0, idx);
                var match = text.substring(idx, idx + term.length);
                var after = text.substring(idx + term.length);

                var span = document.createElement("span");
                span.className = "cross-ref";
                span.setAttribute("data-course", ref.course);
                span.setAttribute("data-lesson", ref.lesson);
                var translatedTip = getCrossRefTip(term);
                span.setAttribute("data-tip", translatedTip || ref.tip);
                span.textContent = match;

                parent.insertBefore(document.createTextNode(before), textNode);
                parent.insertBefore(span, textNode);
                textNode.nodeValue = after;
                break;
            }
        }
    }

    var crossRefs = contentEl.querySelectorAll(".cross-ref");
    for (var i = 0; i < crossRefs.length; i++) {
        (function(el) {
            el.addEventListener("mouseenter", function(e) {
                var tooltip = document.getElementById("crossRefTooltip");
                tooltip.textContent = el.getAttribute("data-tip");
                tooltip.style.display = "block";
                var rect = el.getBoundingClientRect();
                tooltip.style.left = rect.left + "px";
                tooltip.style.top = (rect.top - tooltip.offsetHeight - 8) + "px";
            });
            el.addEventListener("mouseleave", function() {
                document.getElementById("crossRefTooltip").style.display = "none";
            });
            el.addEventListener("click", function() {
                document.getElementById("crossRefTooltip").style.display = "none";
                var course = el.getAttribute("data-course");
                var lesson = parseInt(el.getAttribute("data-lesson"));
                loadCourse(course);
                loadLesson(lesson);
            });
        })(crossRefs[i]);
    }
}

document.addEventListener("click", function(e) {
    var sel = document.getElementById("langSelector");
    if (sel && !sel.contains(e.target)) {
        document.getElementById("langDropdown").classList.remove("open");
    }
});

document.addEventListener("keydown", function(e) {
    if (e.key === "Escape") {
        closeSearch();
        document.getElementById("langDropdown").classList.remove("open");
    }
    if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        openSearch();
    }
});

document.getElementById("searchOverlay").addEventListener("click", function(e) {
    if (e.target === this) {
        closeSearch();
    }
});

document.getElementById("searchInput").addEventListener("input", function() {
    performSearch(this.value);
});

initApp();