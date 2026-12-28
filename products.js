// Kren Zone — products and contact settings.
// Each product: id (unique, English, no spaces), category (an id from KZ_CATEGORIES), price in IQD,
// stock (null = don't show a count, 0 = sold out, 1-5 = "only N left"), images (paths in images/),
// video and poster (paths in videos/, optional), warranty (label in ku/ar/en, optional),
// tiktok (link to a TikTok video, optional; a full tiktok.com/@user/video/ID link shows the video itself),
// name and features in ku / ar / en, deliveryIncluded (true = "delivery included" under the price).

window.KZ_CONFIG = {
  whatsapp: '',   // e.g. '9647701234567' (country code, no + or spaces)
  instagram: '',  // username only, e.g. 'krenzone'
  tiktok: '',     // username only
  orderKey: 'b4aebebf-b4b0-421c-802d-f12d96ed16bd',   // Web3Forms access key: orders are emailed automatically when set
  payNumber: '07759774664',          // FIB / FastPay number customers send prepayments to
  // New Year offer: percent off when an order reaches minUSD. Dinar prices are converted at iqdPerUSD. on: false hides it.
  offer: { on: true, percent: 15, minUSD: 99, iqdPerUSD: 1700 }
};

// Categories shown as filter buttons. Add a product to one with its category id.
window.KZ_CATEGORIES = [
  { id: 'led', name: { ku: 'لایت و LED', ar: 'إضاءة LED', en: 'LED lights' } },
  { id: 'antistress', name: { ku: 'ئەنتی ستریس', ar: 'ضد التوتر', en: 'Anti-stress' } },
  { id: 'datashow', name: { ku: 'داتاشۆ', ar: 'داتا شو', en: 'Projectors' } },
  { id: 'phone', name: { ku: 'مۆبایل و ئێسێسوار', ar: 'موبايل وإكسسوارات', en: 'Phone & accessories' } },
  { id: 'models', name: { ku: 'مۆدێل و دیکۆر', ar: 'موديلات وديكور', en: 'Models & decor' } }
];

window.KZ_PRODUCTS = [
  {
    id: "panda-slider",
    price: 18000,
    stock: null,
    category: "antistress",
    tiktok: "https://www.tiktok.com/@ghorar.dim52/video/7640137294837599496",
    images: ["images/panda-slider-1.jpg", "images/panda-slider-2.jpg"],
    cutout: "images/cut/panda-slider.png",
    deliveryIncluded: true,
    name: {
      ku: "پاندا 🐼 پوش کارتی ئەنتی ستریس",
      ar: "باندا 🐼 بوش كارد ضد التوتر",
      en: "The Panda 🐼 Anti-Stress Push Card"
    },
    features: {
      ku: [
        "پوش کارتێکی ئەنتی ستریسە بە نەخشی پاندایەکی شیرین کە کڵاوێکی سەوزی لەسەرە 🐼",
        "دوو پارچەیە و لەسەر یەک دەخزێن، بە پەنجە پاڵیان پێوە دەنێیت و دەیانجووڵێنیت",
        "لە کاتی خوێندن، کارکردن یان بێزاریدا دەستت سەرقاڵ دەکات و ئارامت دەکاتەوە",
        "نەخشەکەی بەرجەستەیە: پشتی پانداکە بە شێوەی شەپۆل ڕازاوەتەوە و بە پەنجە هەستی پێ دەکەیت",
        "دیوی پشتەوەشی نەخشێکی ئەندازەیی جیاوازی هەیە",
        "ڕەنگی ڕەساسی تۆخ و لێوارێکی نەرم و خڕ، زۆر شیکە لە دەستدا",
        "قەبارەی بچووکە و لە گیرفاندا هەڵدەگیرێت، دیارییەکی خۆشیشە بۆ هاوڕێکەت 🎁"
      ],
      ar: [
        "بوش كارد ضد التوتر بنقشة باندا حلوة لابسة قبعة خضراء 🐼",
        "قطعتين تنزلق وحدة فوق الثانية، تدفعها وتحركها بأصابعك",
        "يشغل إيدك ويهديك وقت الدراسة أو الشغل أو الملل",
        "النقشة بارزة: خلف الباندا زخرفة على شكل أمواج تحس بيها بأصابعك",
        "والوجه الخلفي بيه نقشة هندسية مختلفة",
        "لون رصاصي غامق وحواف ناعمة ومدورة، كلش أنيق بالإيد",
        "حجمه صغير تشيله بالجيب، وهدية حلوة لصديقك 🎁"
      ],
      en: [
        "An anti-stress push card with a sweet panda wearing a green hat 🐼",
        "Two pieces that slide over each other as you push them with your fingers",
        "Keeps your hands busy and helps you unwind while studying, working or bored",
        "Raised design: a wave pattern behind the panda that you can feel with your fingertips",
        "A different geometric pattern on the back",
        "Dark grey with smooth, rounded edges that look great in the hand",
        "Small enough for your pocket, and a fun gift for a friend 🎁"
      ]
    }
  },
  {
    id: "cat-slider",
    price: 15000,
    stock: null,
    category: "antistress",
    tiktok: "https://vt.tiktok.com/ZStJnn5YL/",
    images: ["images/cat-slider-green.jpg", "images/cat-slider-blue.jpg", "images/cat-slider-amber.jpg"],
    cutout: "images/cut/cat-slider.png",
    deliveryIncluded: true,
    optLabel: { ku: "ڕەنگی چاو", ar: "لون العين", en: "Eye colour" },
    colors: [
      { id: "green", img: "images/cat-slider-green.jpg", hex: "radial-gradient(ellipse 18% 62% at 50% 50%,#0b1a05 98%,transparent),#5fe01f", name: { ku: "سەوز", ar: "أخضر", en: "Green" } },
      { id: "blue", img: "images/cat-slider-blue.jpg", hex: "radial-gradient(ellipse 18% 62% at 50% 50%,#04181a 98%,transparent),#35c9d2", name: { ku: "شین", ar: "أزرق", en: "Blue" } },
      { id: "amber", img: "images/cat-slider-amber.jpg", hex: "radial-gradient(ellipse 18% 62% at 50% 50%,#1a0a02 98%,transparent),#f08a3c", name: { ku: "ئاگری", ar: "ناري", en: "Fire" } }
    ],
    name: {
      ku: "پشیلە 🐱 پوش کارتی ئەنتی ستریس",
      ar: "بزونة 🐱 بوش كارد ضد التوتر",
      en: "The Cat 🐱 Anti-Stress Push Card"
    },
    features: {
      ku: [
        "پوش کارتێکی ئەنتی ستریسە بە دوو چاوی پشیلە، دیزاینێکی جیاواز و سەرنجڕاکێش 🐱",
        "بە پەنجە پاڵی پێوە دەنێیت و دەیجووڵێنیت، دەستت سەرقاڵ دەکات لە کاتی بێزاری و فشاردا",
        "چاوەکانی بریقەدارن و بازنەیەکی زێڕینیان بە دەوردایە",
        "جەستەیەکی ڕەشی سادە و شیک",
        "قەبارەی بچووکە، لە ناو دەستدا جێی دەبێتەوە و لە گیرفاندا هەڵیدەگریت",
        "سێ ڕەنگی چاوی هەیە: شین، سەوز و ئاگری"
      ],
      ar: [
        "بوش كارد ضد التوتر بعيون بزونة، تصميم مختلف ويلفت النظر 🐱",
        "تدفعه وتحركه بأصابعك، يشغل إيدك وقت الملل والتوتر",
        "عيونه لماعة وحواليها إطار ذهبي",
        "جسم أسود بسيط وأنيق",
        "حجمه صغير، يجي بالإيد وتشيله بالجيب",
        "بيه ثلاث ألوان للعيون: أزرق وأخضر وناري"
      ],
      en: [
        "An anti-stress push card with two cat eyes, a design that stands out 🐱",
        "Push and slide it with your fingers to keep your hands busy when you are bored or stressed",
        "Glossy eyes, each with a gold-coloured ring",
        "Simple, sleek black body",
        "Small enough for your palm and your pocket",
        "Three eye colours: blue, green and fire"
      ]
    }
  },
  {
    id: "flame-sound-diffuser",
    price: 35000,
    stock: null,
    category: "led",
    tiktok: "https://vt.tiktok.com/ZSGFbnFUU/",
    images: [
      "images/flame-sound-diffuser-v2.jpg",
      "images/flame-sound-diffuser-2.jpg",
      "images/flame-sound-diffuser-3.jpg"
    ],
    cutout: "images/cut/flame-sound-diffuser.png",
    deliveryIncluded: true,
    name: {
      ku: "ئامێری دەنگی سروشت و هەڵمی ئاگر 🔥🎶",
      ar: "جهاز أصوات الطبيعة وبخار النار 🔥🎶",
      en: "Nature Sounds & Flame Mist Machine 🔥🎶"
    },
    features: {
      ku: [
        "ئامێرێکی ٣ لە ١: دەنگی سروشت، هەڵمی ئاو بە شێوەی بڵێسەی ئاگر، و لایتی شەو",
        "هەڵمێکی نەرم بە ڕووناکی پرتەقاڵی دەردەدات کە وەک بڵێسەی ئاگری ڕاستەقینە دەجووڵێت 🔥، کەشێکی گەرم و ئارام بە ژوورەکەت دەبەخشێت",
        "٨ دەنگی سروشتی جیاواز: باران و هەورەتریشقە، با، ئاگری سووتاو، جۆگەی ئاو، بۆق، باڵندە و زیاتر 🌧️🐦",
        "هەر دەنگێک سلایدەری تایبەتی خۆی هەیە، دەنگەکان تێکەڵ دەکەیت و دەنگی دڵخوازی خۆت دروست دەکەیت، وەک ئامێری میوزیک 🎚️",
        "تایمەری ٣٠، ٦٠ و ١٢٠ خولەک، بە ئارامی دەخەویت و خۆی دەکوژێتەوە",
        "لایتی گەرمی ژێرەوە وەک لایتی شەو، بۆ خەوتن ڕووناکییەکی نەرم و ئارام دەدات",
        "دیزاینێکی ڕێترۆی سپی جوان وەک ڕادیۆی کۆن، لە سەر مێز یان تەنیشت جێگا زۆر جوانە",
        "بۆ خەوێکی قووڵ، کەمکردنەوەی فشار، خوێندن، یۆگا و منداڵی ساوا زۆر باشە 😴"
      ],
      ar: [
        "جهاز ٣ في ١: أصوات الطبيعة، بخار ماي بشكل لهب نار، وضوة ليلية",
        "يطلع بخار ناعم ويا ضوء برتقالي يتحرك مثل لهب النار الحقيقي 🔥، يعطي غرفتك جو دافئ وهادئ",
        "٨ أصوات طبيعية مختلفة: مطر ورعد، هوا، حطب يحترق، جدول ماي، ضفدع، طيور وغيرها 🌧️🐦",
        "كل صوت إله سلايدر خاص، تخلط الأصوات وتسوي الصوت اللي يعجبك مثل جهاز موسيقى 🎚️",
        "مؤقت ٣٠ و٦٠ و١٢٠ دقيقة، تنام براحة وهو يطفي وحده",
        "ضوة دافئة من الجوة مثل ضوة ليلية، ضوء ناعم ومريح للنوم",
        "تصميم ريترو أبيض حلو مثل الراديو القديم، كلش حلو على المكتب أو جنب السرير",
        "ممتاز للنوم العميق، تقليل التوتر، الدراسة، اليوغا والأطفال 😴"
      ],
      en: [
        "3-in-1 device: nature sounds, flame-effect mist and a night light",
        "Releases a soft mist lit in orange that moves like a real flame 🔥, giving your room a warm, calm atmosphere",
        "8 different nature sounds: rain and thunder, wind, crackling fire, a stream, frogs, birds and more 🌧️🐦",
        "Each sound has its own slider, so you can mix them into your perfect soundscape like a music mixer 🎚️",
        "30, 60 and 120-minute timer, so you fall asleep peacefully and it turns itself off",
        "Warm under-glow night light gives soft, relaxing light for sleep",
        "Lovely white retro radio-style design that looks great on a desk or bedside table",
        "Great for deep sleep, stress relief, studying, yoga and babies 😴"
      ]
    }
  },
  {
    id: "neon-led-5m",
    price: 25000,
    stock: null,
    category: "led",
    images: [
      "images/neon-led-5m-v2.jpg"
    ],
    cutout: "images/cut/neon-led-5m.png",
    video: "videos/neon-led-5m.mp4",
    poster: "videos/neon-led-5m.jpg",
    deliveryIncluded: true,
    name: {
      ku: "نیۆنی LEDی زیرەک ٥ مەتر",
      ar: "نيون LED ذكي 5 متر",
      en: "Smart neon LED, 5 m"
    },
    features: {
      ku: [
        "درێژیی ٥ مەتر، بە هەر شێوەیەک بتەوێت دایدەنێیت",
        "بە مۆبایلەوە دەبەسترێتەوە و ئەپی تایبەتی هەیە",
        "ڕیمۆتی تایبەتی خۆی هەیە",
        "مۆدی میوزیک: ڕووناکییەکە لەگەڵ گۆرانی دەجووڵێت",
        "کلیپی هەڵواسینی لەگەڵدایە"
      ],
      ar: [
        "طول 5 متر، تشكّله مثل ما تريد",
        "يرتبط ويا الموبايل وعنده تطبيق خاص بي",
        "عنده ريموت خاص بي",
        "وضع الموسيقى: الإضاءة تتحرك ويا الأغاني",
        "وياه كلبسات للتثبيت"
      ],
      en: [
        "5 metres long, shape it any way you like",
        "Connects to your phone with its own app",
        "Comes with its own remote",
        "Music mode: the light moves with your music",
        "Mounting clips included"
      ]
    }
  },
  {
    id: "dragon-notebook",
    price: 25000,
    stock: null,
    preorder: true,
    category: "models",
    tiktok: "https://vt.tiktok.com/ZSGFbWDSX/",
    images: [
      "images/dragon-notebook-v2.jpg",
      "images/dragon-notebook-2.jpg"
    ],
    cutout: "images/cut/dragon-notebook.png",
    deliveryIncluded: true,
    name: {
      ku: "دەفتەری دراگۆن 🐉",
      ar: "دفتر التنين 🐉",
      en: "Dragon Notebook 🐉"
    },
    features: {
      ku: [
        "دەفتەرێکی سەرسوڕهێنەر بە بەرگێکی سێ ڕەهەندی (3D) کە چاوی دراگۆنێکی ڕاستەقینە پیشان دەدات 🐉",
        "چاوێکی پرتەقاڵی بریقەدار لە ناوەڕاستی بەرگەکە، وەک ئەوەی دراگۆنەکە سەیرت بکات 👁️",
        "هەموو بەرگەکە پوولەکەی دراگۆن و شاخی بەرجەستەیە، بە ڕەنگی ڕەش و زێڕی و پرتەقاڵی، وەک کاری دەست",
        "لای پشتەوەی وەک پشتی دراگۆن درکاوییە، دیزاینێکی فانتازی تەواو",
        "بۆ نووسینی یادداشت، ڕۆژانە، شیعر یان وێنەکێشان، یان وەک پارچەیەکی ڕازاندنەوە لە سەر ڕەفە",
        "دیارییەکی نایاب و جیاوازە بۆ حەزلێکەرانی فانتازی، گەیمەر و ئەوانەی شتی سەیریان بەدڵە"
      ],
      ar: [
        "دفتر يجنن بغلاف ثلاثي الأبعاد (3D) يبين عين تنين حقيقية 🐉",
        "عين برتقالية لامعة بنص الغلاف، كأن التنين يباوعلك 👁️",
        "الغلاف كله حراشف وقرون تنين بارزة، بألوان أسود وذهبي وبرتقالي مثل الشغل اليدوي",
        "الظهر مثل ظهر التنين بالأشواك، تصميم فانتازي كامل",
        "للملاحظات، المذكرات، الشعر أو الرسم، أو كقطعة ديكور على الرف",
        "هدية مميزة ومختلفة لمحبي الفانتازيا والگيمرز واللي يحبون الأشياء الغريبة"
      ],
      en: [
        "An amazing notebook with a 3D cover showing the eye of a realistic dragon 🐉",
        "A glossy orange eye in the centre of the cover, as if the dragon is watching you 👁️",
        "The whole cover is raised dragon scales and horns in hand-painted-look black, gold and orange",
        "The spine is spiked like a dragon's back for a full fantasy look",
        "For notes, journaling, poems or sketching, or as a decor piece on a shelf",
        "A unique gift for fantasy fans, gamers and anyone who loves unusual things"
      ]
    }
  },
  {
    id: "gt3rs-shelf",
    price: 49000,
    stock: null,
    category: "models",
    tiktok: "https://vt.tiktok.com/ZSGFqhTn5/",
    images: [
      "images/gt3rs-shelf.jpg",
      "images/gt3rs-shelf-2.jpg"
    ],
    cutout: "images/cut/gt3rs-shelf.png",
    deliveryIncluded: true,
    name: {
      ku: "ڕەفەی دیواری سپۆیلەری GT3 RS 🏎️",
      ar: "رف جداري سبويلر GT3 RS 🏎️",
      en: "GT3 RS Spoiler Wall Shelf 🏎️"
    },
    features: {
      ku: [
        "ڕەفەیەکی دیواری جیاواز بە شێوەی باڵی دواوەی ئۆتۆمبێلە سپۆرتە بەناوبانگەکەی GT3 RS، ژوورەکەت دەکاتە گەراجێکی سپۆرت",
        "درێژی ٧٢ سم (28.5 inch) و قووڵی ٢٠ سم (8 inch)، جێگای زۆری هەیە",
        "بەهێزە و تا ١٥ کیلۆگرام هەڵدەگرێت: کتێب، گوڵدان، مۆدێلی ئۆتۆمبێل، سپیکەر یان کاسکی ماتۆڕ",
        "ڕەنگی ڕەشی شیک لەگەڵ نووسینی GT3RS لە سەر لایەکەی، و دوو پایەی سپۆرتی بە دیزاینی کونکراو",
        "بە ئاسانی بە دیوارەوە دەبەسترێت",
        "بۆ ژووری نووستن، ژووری یاری، ئۆفیس یان گەراج زۆر جوانە، بە تایبەتی لەگەڵ لایتی LED",
        "دیارییەکی نایابە بۆ حەزلێکەرانی ئۆتۆمبێل و پاسکیلی سپۆرت"
      ],
      ar: [
        "رف جداري مميز بشكل جناح السيارة السبورت المشهورة GT3 RS، يخلي غرفتك مثل كراج سبورت",
        "الطول ٧٢ سم (28.5 inch) والعمق ٢٠ سم (8 inch)، بيه مكان هواية",
        "قوي ويشيل لحد ١٥ كيلو: كتب، سنادين، موديلات سيارات، سبيكر أو خوذة",
        "لون أسود أنيق ويا كتابة GT3RS على الجنب، وقاعدتين سبورت بتصميم مفرّغ",
        "ينربط على الحايط بسهولة",
        "كلش حلو لغرفة النوم، غرفة الگيمنگ، المكتب أو الكراج، خصوصاً ويا إضاءة LED",
        "هدية مميزة لمحبي السيارات السبورت"
      ],
      en: [
        "A one-of-a-kind wall shelf shaped like the rear wing of the iconic GT3 RS, turning your room into a sports garage",
        "72 cm (28.5 in) long and 20 cm (8 in) deep, with plenty of space",
        "Strong enough to hold up to 15 kg: books, plants, model cars, a speaker or a helmet",
        "Sleek black finish with GT3RS on the side and two sporty cut-out brackets",
        "Easy to mount on the wall",
        "Looks amazing in a bedroom, gaming room, office or garage, especially with LED lights",
        "A great gift for car lovers"
      ]
    }
  },
  {
    id: "moto-model",
    price: 55000,
    stock: null,
    category: "models",
    tiktok: "https://vt.tiktok.com/ZSGFX8kdD/",
    images: [
      "images/moto-model-2.jpg"
    ],
    cutout: "images/cut/moto-model.png",
    deliveryIncluded: true,
    name: {
      ku: "مۆدێلی ماتۆڕی کاواساکی نینجا H2R 🏍️",
      ar: "موديل دراجة كاواساكي نينجا H2R 🏍️",
      en: "Kawasaki Ninja H2R Model 🏍️"
    },
    features: {
      ku: [
        "مۆدێلێکی زۆر ورد و ڕاستەقینەی ماتۆڕی بەناوبانگی کاواساکی نینجا H2R، یەکێک لە خێراترین ماتۆڕەکانی جیهان",
        "لەشی ڕەشی بریقەدار لەگەڵ وردەکاری زیوی کرۆم، و چوارچێوەی سەوزی تایبەتی کاواساکی کە بە ڕوونی دیارە",
        "هەموو وردەکارییەکان وەک ماتۆڕە ڕاستەقینەکە: بزوێنەر و ئەگزۆز، دیسکی بریک و کالیپەر، زنجیر و سپرۆکێت، پێدانان و شووشەی پێشەوە",
        "تایەی ڕەش لەگەڵ هێڵی سەوز لە سەر ڕینگەکان، هەر وەک مۆدێلە ڕەسەنەکە",
        "دوو ستاندی سووری پادۆک لەگەڵیدایە، بۆ تایەی پێشەوە و دواوە، تا وەک ماتۆڕی پێشانگا ڕاوەستێت",
        "بۆ ڕازاندنەوەی ژوور، مێزی کار، ڕەفە و ئۆفیس زۆر جوانە و سەرنجی هەمووان ڕادەکێشێت",
        "دیارییەکی نایاب و جیاوازە بۆ حەزلێکەرانی ماتۆڕ و کۆکەرەوانی مۆدێل"
      ],
      ar: [
        "موديل دقيق وواقعي لدراجة كاواساكي نينجا H2R المشهورة، من أسرع الدراجات بالعالم",
        "هيكل أسود لامع ويا تفاصيل فضية كروم، والشاصي الأخضر المميز مال كاواساكي واضح",
        "كل التفاصيل مثل الدراجة الحقيقية: المحرك والأگزوز، ديسكات البريك والكاليبر، الزنجيل والسبروكيت، الدواسات والزجاج الأمامي",
        "تايرات سود ويا خط أخضر على الجنطات، نفس الموديل الأصلي",
        "وياه ستاندين حمر بادوك للتاير الأمامي والخلفي، حتى يوگف مثل دراجة معرض",
        "كلش حلو لتزيين الغرفة ومكتب الشغل والرفوف والأوفيس، ويلفت نظر الكل",
        "هدية مميزة ومختلفة لمحبي الدراجات وجامعي الموديلات"
      ],
      en: [
        "A detailed, realistic model of the iconic Kawasaki Ninja H2R, one of the fastest bikes in the world",
        "Glossy black bodywork with chrome silver details and Kawasaki's signature green frame",
        "Every detail of the real bike: engine and exhaust, brake discs and calipers, chain and sprocket, footpegs and windscreen",
        "Black tyres with green rim stripes, just like the original",
        "Comes with two red paddock stands for the front and rear wheels, so it stands like a showroom bike",
        "Looks stunning on a desk, shelf or in the office and catches everyone's eye",
        "A unique gift for motorbike fans and model collectors"
      ]
    }
  },
  {
    id: "jersey-necklace",
    price: 12000,
    stock: null,
    category: "phone",
    tiktok: "https://vt.tiktok.com/ZSG2efwch/",
    images: [
      "images/jersey-necklace-messi.jpg",
      "images/jersey-necklace-ronaldo.jpg",
      "images/jersey-necklace-3.jpg"
    ],
    cutout: "images/cut/jersey-necklace-messi.png",
    deliveryIncluded: true,
    optLabel: {
      ku: "یاریزان",
      ar: "اللاعب",
      en: "Player"
    },
    colors: [
      {
        id: "messi",
        icon: "images/opt-messi.png",
        img: "images/jersey-necklace-messi.jpg",
        hex: "linear-gradient(135deg,#75aadb,#ffffff 50%,#75aadb)",
        name: {
          ku: "مێسی 10",
          ar: "ميسي 10",
          en: "Messi 10"
        }
      },
      {
        id: "ronaldo",
        icon: "images/opt-ronaldo.png",
        img: "images/jersey-necklace-ronaldo.jpg",
        hex: "linear-gradient(135deg,#d00027,#006600)",
        name: {
          ku: "ڕۆناڵدۆ 7",
          ar: "رونالدو 7",
          en: "Ronaldo 7"
        }
      }
    ],
    name: {
      ku: "ملوانکەی فانیلەی تۆپی پێ ⚽",
      ar: "قلادة تيشيرت كرة القدم ⚽",
      en: "Football Jersey Necklace ⚽"
    },
    features: {
      ku: [
        "ملوانکەیەکی جیاواز بە شێوەی فانیلەی تۆپی پێ، ناو و ژمارەی یاریزانی دڵخوازت لە سەریەتی ⚽",
        "دوو جۆری هەیە: مێسی 10 یان ڕۆناڵدۆ 7، یاریزانی خۆت هەڵبژێرە 🐐",
        "ڕەنگی زێڕی بریقەدار و پڕ لە بەردی کریستاڵی سپی کە لە ژێر ڕووناکیدا دەدرەوشێتەوە ✨",
        "ناو و ژمارەکە بە زێڕی بەرجەستەن و بە ڕوونی دیارن",
        "زنجیرە زێڕییەکەی لەگەڵدایە، ئامادەیە بۆ لەبەرکردن",
        "بۆ یاری، یانە، ئاهەنگ یان ڕۆژانە، ستایلێکی هیپ هۆپ و سپۆرتی دەداتێ",
        "دیارییەکی نایابە بۆ هەر حەزلێکەرێکی تۆپی پێ، بە تایبەتی لە کاتی پاڵەوانێتییەکان 🏆"
      ],
      ar: [
        "قلادة مميزة بشكل تيشيرت كرة قدم، عليها اسم ورقم لاعبك المفضل ⚽",
        "بيها نوعين: ميسي 10 أو رونالدو 7، اختار لاعبك 🐐",
        "لون ذهبي لامع ومليانة أحجار كريستال بيضاء تلمع تحت الضوء ✨",
        "الاسم والرقم بارزين بالذهبي وواضحين",
        "وياها الزنجيل الذهبي، جاهزة للبس",
        "للملعب، النادي، الحفلات أو كل يوم، تعطيك ستايل هيب هوب وسبورت",
        "هدية مميزة لأي واحد يحب الطوبة، خصوصاً وقت البطولات 🏆"
      ],
      en: [
        "A unique pendant shaped like a football jersey, with your favourite player's name and number ⚽",
        "Two versions: Messi 10 or Ronaldo 7, pick your player 🐐",
        "Shiny gold colour covered in clear crystal stones that sparkle in the light ✨",
        "The name and number are raised in gold and stand out clearly",
        "Comes with the gold chain, ready to wear",
        "For matches, the club, parties or every day, with a hip-hop and sporty look",
        "A great gift for any football fan, especially during tournaments 🏆"
      ]
    }
  },
  {
    id: "photo-badge",
    price: 35000,
    stock: null,
    category: "phone",
    tiktok: "https://vt.tiktok.com/ZSGFVgv3T/",
    images: [
      "images/photo-badge-v2.jpg",
      "images/photo-badge-2.jpg"
    ],
    video: "videos/photo-badge.mp4",
    poster: "videos/photo-badge.jpg",
    cutout: "images/cut/photo-badge.png",
    deliveryIncluded: true,
    name: {
      ku: "باجی ئەلیکترۆنی زیرەک – شاشەدار 📸",
      ar: "باج إلكتروني ذكي بشاشة 📸",
      en: "Smart Electronic Screen Badge 📸"
    },
    features: {
      ku: [
        "باجێکی بازنەیی بە شاشەیەکی ڕەنگاوڕەنگ و چوارچێوەیەکی زیوی جوان",
        "بە مۆبایلەکەتەوە دەیبەستیتەوە و لە ڕێگەی ئەپەکەیەوە هەر وێنە یان ڤیدیۆیەکت بوێت دەیخەیتە سەری",
        "وێنەی خۆت، هاوڕێکانت، یاریزانی دڵخوازت یان ڤیدیۆیەکی جوڵاو، هەر کاتێک بتەوێت بە چەند چرکەیەک دەیگۆڕیت",
        "لە سەر جانتا، جل، کڵاو یان هەر شوێنێک دایدەنێیت و سەرنجی هەمووان ڕادەکێشێت",
        "شتێکی تازە و جیاوازە، کەس وەک تۆی نییە چونکە ناوەڕۆکەکەی خۆت دیاری دەکەیت",
        "لە ناو قوتوویەکی دیاری شێوە دڵی پەمەیی جواندا دێت، ئامادەیە بۆ پێشکەشکردن 💝",
        "باشترین دیارییە بۆ یادی ساڵڕۆژ، لەدایکبوون یان هاوسەرگیری: وێنە یان ڤیدیۆیەکی یادگاری خۆتان بخە سەری و پێشکەشی خۆشەویستەکەتی بکە ❤️"
      ],
      ar: [
        "باج دائري بشاشة ملوّنة وإطار فضي حلو",
        "تربطه ويا موبايلك ومن التطبيق تحط عليه أي صورة أو فيديو تريده",
        "صورتك، صور أصدقائك، لاعبك المفضل أو فيديو متحرك، تغيّره بثواني وكت ما تريد",
        "تحطه على الجنطة، الملابس، الكاب أو أي مكان ويلفت نظر الكل",
        "شي جديد ومختلف، محد عنده مثلك لأن انت تختار شنو يطلع عليه",
        "يجي بعلبة هدية حلوة على شكل قلب وردي، جاهز للإهداء 💝",
        "أحلى هدية للمناسبات وعيد الميلاد والذكرى السنوية: حط عليه صورة أو فيديو ذكرى إلكم وهديه لحبيبك ❤️"
      ],
      en: [
        "A round badge with a colour screen and a sleek silver frame",
        "Connect it to your phone and use the app to put any photo or video on it",
        "Your photo, your friends, your favourite player or a moving clip, change it in seconds whenever you like",
        "Wear it on a bag, clothes, a cap or anywhere and turn heads",
        "Something new and unique, nobody has one like yours because you choose what it shows",
        "Comes in a lovely pink heart-shaped gift box, ready to give 💝",
        "The perfect anniversary, birthday or engagement gift: put your favourite memory on it, photo or video, and give it to the one you love ❤️"
      ]
    }
  },
  {
    id: "eink-screen-case",
    price: 40000,
    stock: null,
    category: "phone",
    optLabel: {
      ku: "مۆدێلی مۆبایل",
      ar: "موديل الموبايل",
      en: "Phone model"
    },
    colors: [
      {
        id: "ip14pm",
        name: {
          ku: "iPhone 14 Pro Max",
          ar: "iPhone 14 Pro Max",
          en: "iPhone 14 Pro Max"
        }
      },
      {
        id: "ip15pm",
        name: {
          ku: "iPhone 15 Pro Max",
          ar: "iPhone 15 Pro Max",
          en: "iPhone 15 Pro Max"
        }
      }
    ],
    images: [
      "images/eink-screen-case-v2.jpg",
      "images/eink-screen-case-2.jpg"
    ],
    cutout: "images/cut/eink-screen-case.png",
    deliveryIncluded: true,
    name: {
      ku: "کەڤەری شاشەداری زیرەک 📲",
      ar: "كفر ذكي بشاشة 📲",
      en: "Smart E-Ink Screen Case 📲"
    },
    features: {
      ku: [
        "چیتر پێویستت بە چەند کەڤەر نییە: وێنەی پشتی کەڤەرەکە بە یەک چرکە بە ئارەزووی خۆت دەگۆڕیت",
        "تەکنەلۆجیای NFC: لە ڕێگەی ئەپی مۆبایلەکەتەوە هەر وێنەیەک بتەوێت دەیخەیتە سەر شاشەکە",
        "پێویستی بە شەحن نییە: شاشەکە بێ باتری کار دەکات و وێنەکە هەمیشە ڕوون دەمێنێتەوە",
        "کوالیتی زۆر بەرز و پاراستنی تەواو بۆ لێوار و کامێرای مۆبایلەکەت",
        "تەنها بۆ iPhone 14 Pro Max و iPhone 15 Pro Max بەردەستە"
      ],
      ar: [
        "ما تحتاج تشتري كفرات هواية: تغيّر صورة ظهر الكفر بثانية وحدة على كيفك",
        "تقنية NFC: من تطبيق الموبايل تحط أي صورة تريدها على الشاشة",
        "ما يحتاج شحن: الشاشة تشتغل بدون بطارية والصورة تبقى واضحة دائماً",
        "جودة عالية وحماية كاملة للحواف والكاميرا",
        "متوفر بس لـ iPhone 14 Pro Max و iPhone 15 Pro Max"
      ],
      en: [
        "No need for many cases: change the back picture in one second, any time",
        "NFC: send any photo from the phone app straight to the screen",
        "No charging needed: the e-ink screen works without a battery and the picture stays sharp",
        "Premium quality with full protection for the edges and camera",
        "Available for iPhone 14 Pro Max and iPhone 15 Pro Max only"
      ]
    }
  },
  {
    id: "galaxy-projector-usb",
    price: 30000,
    stock: null,
    category: "led",
    images: [
      "images/galaxy-projector-usb-v2.jpg",
      "images/galaxy-projector-usb-2.jpg"
    ],
    cutout: "images/cut/galaxy-projector-usb.png",
    deliveryIncluded: true,
    name: {
      ku: "پڕۆژێکتەری گەلەئەستێرە 🪐",
      ar: "بروجكتر المجرة 🪐",
      en: "Mini Galaxy Projector (USB) 🪐"
    },
    features: {
      ku: [
        "دیمەنی سێ ڕەهەندی (3D) و واقیعی لە گەردوون و هەسارەکان، بە کوالیتی بەرز و زۆر ڕوون",
        "کەشێکی ئارامبەخش و سیحراوی بە ژوورەکەت دەبەخشێت",
        "بە USB کار دەکات: پاوەربانک، کۆمپیوتەر یان سەری شەحن",
        "مینی و سووکە، گۆشەی وێنەکە بە ئاسانی دەگۆڕیت",
        "بۆ هەر شوێنێک لەگەڵ خۆتی دەبەیت"
      ],
      ar: [
        "صورة ثلاثية الأبعاد (3D) واقعية للمجرة والكواكب، واضحة وبجودة عالية",
        "يعطي جو هادئ وساحر لغرفتك",
        "يشتغل بالـ USB: باور بانك، كمبيوتر أو شاحن",
        "صغير وخفيف، تغيّر زاوية الصورة بسهولة",
        "تاخذه وياك لأي مكان"
      ],
      en: [
        "Realistic 3D view of galaxies and planets, sharp and high quality",
        "Gives your room a calm, magical atmosphere",
        "Runs on USB: power bank, computer or wall charger",
        "Mini and light, easy to change the projection angle",
        "Take it anywhere with you"
      ]
    }
  },
  {
    id: "gun-spinner",
    price: 15000,
    stock: null,
    category: "antistress",
    images: [
      "images/gun-spinner-1.jpg",
      "images/gun-spinner-2.jpg",
      "images/gun-spinner-3.jpg"
    ],
    video: "videos/gun-spinner.mp4",
    poster: "videos/gun-spinner.jpg",
    deliveryIncluded: true,
    swatchOnly: true,
    colors: [
      {
        id: "orange",
        hex: "linear-gradient(135deg,#ff9a3c,#f05a00)",
        name: {
          ku: "پرتەقاڵی",
          ar: "برتقالي",
          en: "Orange"
        }
      },
      {
        id: "black",
        hex: "linear-gradient(135deg,#4a4a52,#0d0d10)",
        name: {
          ku: "ڕەش",
          ar: "أسود",
          en: "Black"
        }
      }
    ],
    name: {
      ku: "سپینەری ئەنتی ستریسی شێوە دەمانچە 🔫🌀",
      ar: "سبنر ضد التوتر بشكل مسدس 🔫🌀",
      en: "Pistol-Shaped Anti-Stress Spinner 🔫🌀"
    },
    features: {
      ku: [
        "یاری ئەنتی ستریسێکی جیاوازە بە شێوەی دەمانچەیەکی بچووک، بە یەک جووڵە دەبێتە ئەڵقەیەکی سپینەر 🌀",
        "دەیکەیتەوە، دایدەخەیتەوە و دەیسووڕێنیت، دەستت هەرگیز بێزار نابێت",
        "ئەڵقەکەی بە نەرمی و بە خێرایی لە سەر پەنجەت دەسووڕێتەوە، هەستێکی زۆر خۆشی هەیە",
        "فشار و دڵەڕاوکێ کەم دەکاتەوە و یارمەتی تەرکیز دەدات لە کاتی خوێندن یان کار",
        "دیزاینێکی سپۆرتی جوان بە هێڵی ڕەنگاوڕەنگ، قەبارەی بچووکە و لە گیرفاندا جێی دەبێتەوە",
        "دوو ڕەنگی هەیە: پرتەقاڵی و ڕەش",
        "یاری یە و هیچ گوللەیەک ناتەقێنێت، بۆ هەموو تەمەنێک گونجاوە"
      ],
      ar: [
        "لعبة ضد التوتر مميزة بشكل مسدس صغير، بحركة وحدة تتحول لحلقة سبنر 🌀",
        "تفتحها، تسدها وتدورها، إيدك ما تملّ أبداً",
        "الحلقة تدور بنعومة وبسرعة على إصبعك، إحساسها كلش حلو",
        "تقلل التوتر والقلق وتساعد على التركيز وقت الدراسة أو الشغل",
        "تصميم سبورت حلو بخطوط ملونة، حجمها صغير وتنحط بالجيب",
        "بيها لونين: برتقالي وأسود",
        "لعبة وما تطلق أي شي، مناسبة لكل الأعمار"
      ],
      en: [
        "A unique anti-stress toy shaped like a mini pistol that flips into a spinner ring in one move 🌀",
        "Open it, close it and spin it, your hands will never get bored",
        "The ring spins smoothly and fast on your finger with a really satisfying feel",
        "Eases stress and anxiety and helps you focus while studying or working",
        "Sporty design with colourful stripes, small enough for your pocket",
        "Two colours: orange and black",
        "It is a toy and fires nothing, suitable for all ages"
      ]
    }
  },
  {
    id: "transform-spinner",
    price: 35000,
    stock: 0,
    category: "antistress",
    tiktok: "https://vt.tiktok.com/ZSGFqvs1S/",
    images: [
      "images/transform-spinner-v2.jpg",
      "images/transform-spinner-black.jpg",
      "images/transform-spinner-silver.jpg"
    ],
    cutout: "images/cut/transform-spinner.png",
    deliveryIncluded: true,
    colors: [
      {
        id: "silver",
        img: "images/transform-spinner-v2.jpg",
        hex: "linear-gradient(135deg,#f4f5f7,#9aa0a8)",
        name: {
          ku: "سلڤەر",
          ar: "فضي",
          en: "Silver"
        }
      },
      {
        id: "black",
        img: "images/transform-spinner-black.jpg",
        hex: "linear-gradient(135deg,#4a4a52,#0d0d10)",
        name: {
          ku: "ڕەش",
          ar: "أسود",
          en: "Black"
        }
      }
    ],
    name: {
      ku: "سپینەری ئەنتی ستریسی ترانسفۆرمەر ⚙️",
      ar: "سبنر ضد التوتر ترانسفورمر ⚙️",
      en: "Transforming Anti-Stress Spinner ⚙️"
    },
    features: {
      ku: [
        "سپینەرێکی کانزایی جیاوازە بە دیزاینێکی میکانیکی وەک ڕۆبۆت، پارچەکانی دەکرێنەوە و دادەخرێنەوە",
        "کاتێک بە خێرایی دەیسووڕێنیت، باڵەکانی بە شێوەی ئەستێرە دەکرێنەوە و دیمەنێکی سەرسوڕهێنەر دروست دەکەن ⚙️",
        "بە نەرمی و بۆ ماوەیەکی درێژ دەسووڕێتەوە، هەستێکی زۆر خۆش و ئارامبەخشی هەیە",
        "فشار، دڵەڕاوکێ و بێزاری کەم دەکاتەوە و یارمەتی تەرکیز دەدات",
        "کانزای قورس و کوالیتی بەرز، بەهێزە و بۆ ماوەیەکی زۆر دەمێنێتەوە",
        "قەبارەی بچووکە و لە ناو دەستدا جێی دەبێتەوە، لە گیرفانیشدا هەڵیدەگریت",
        "دوو ڕەنگی هەیە: سلڤەر و ڕەش"
      ],
      ar: [
        "سبنر معدن مميز بتصميم ميكانيكي مثل الروبوت، قطعه تنفتح وتنسد",
        "من تدوره بسرعة، أجنحته تنفتح بشكل نجمة وتطلع منظر يجنن ⚙️",
        "يدور بنعومة ولفترة طويلة، إحساسه كلش حلو ومريح",
        "يقلل التوتر والقلق والملل ويساعد على التركيز",
        "معدن ثقيل وبجودة عالية، قوي ويدوم هواية",
        "حجمه صغير يجي بالإيد، وتشيله بالجيب",
        "بيه لونين: فضي وأسود"
      ],
      en: [
        "A unique metal spinner with a robot-style mechanical design whose parts open and close",
        "Spin it fast and the blades fan out into a star shape for an amazing effect ⚙️",
        "Spins smoothly for a long time with a really satisfying, calming feel",
        "Eases stress, anxiety and boredom and helps you focus",
        "Heavy, high-quality metal that is strong and built to last",
        "Fits in your palm and slips into a pocket",
        "Two colours: silver and black"
      ]
    }
  },
  {
    id: "rainbow-cube",
    price: 15000,
    stock: null,
    category: "antistress",
    tiktok: "https://vt.tiktok.com/ZSGF4aSCn/",
    images: [
      "images/rainbow-cube-v2.jpg",
      "images/rainbow-cube.jpg"
    ],
    cutout: "images/cut/rainbow-cube.png",
    deliveryIncluded: true,
    name: {
      ku: "کیوبی سپینەری ئەنتی ستریس – ڕەنگاوڕەنگ 🌈",
      ar: "مكعب سبنر ضد التوتر – ملوّن 🌈",
      en: "Anti-Stress Spinner Cube – Rainbow 🌈"
    },
    features: {
      ku: [
        "کیوبێکی کانزایی بچووکە، دوو بەشەکەی بە پێچەوانەی یەکتر دەسووڕێنەوە",
        "بە یەک جووڵەی پەنجە بۆ ماوەیەکی زۆر درێژ بە نەرمی و بێدەنگی دەسووڕێتەوە و ناوەستێت",
        "ڕەنگی ڕەنگاوڕەنگی بریقەدار (ڕەینبۆ)، لە هەر گۆشەیەکەوە ڕەنگێکی جیاواز دەدات",
        "کاتێک دەیسووڕێنیت هەستێکی زۆر خۆش و ئارامبەخشی هەیە، فشار و بێزاری لا دەبات",
        "یارمەتی تەرکیز دەدات لە کاتی خوێندن، کار یان چاوەڕێکردن",
        "کانزای قورس و کوالیتی بەرز، بەهێز و بۆ ماوەیەکی زۆر دەمێنێتەوە",
        "قەبارەی بچووکە و لە گیرفاندا جێی دەبێتەوە، بۆ هەر شوێنێک لەگەڵ خۆتی دەبەیت"
      ],
      ar: [
        "مكعب معدن صغير، نصّينه يدورون عكس بعض",
        "بحركة إصبع وحدة يدور فترة طويلة كلش بنعومة وبدون صوت وما يوگف",
        "لون ملوّن لامع (رينبو)، من كل زاوية يطلع لون مختلف",
        "إحساسه كلش حلو ومريح من تدوره، يشيل التوتر والملل",
        "يساعد على التركيز وقت الدراسة والشغل أو الانتظار",
        "معدن ثقيل وبجودة عالية، قوي ويدوم هواية",
        "حجمه صغير وينحط بالجيب، تاخذه وياك لأي مكان"
      ],
      en: [
        "A small metal cube whose two halves spin against each other",
        "One flick of the finger keeps it spinning smoothly and silently for a really long time",
        "Shiny rainbow finish that shows a different colour from every angle",
        "Spinning it feels calming and satisfying, easing stress and boredom",
        "Helps you focus while studying, working or waiting",
        "Heavy, high-quality metal that is strong and built to last",
        "Pocket-sized, so you can take it anywhere"
      ]
    }
  },
  {
    id: "chain-antistress",
    price: 8500,
    stock: 12,
    category: "antistress",
    tiktok: "https://vt.tiktok.com/ZSGFQuvdv/",
    images: [
      "images/chain-antistress-v2.jpg",
      "images/chain-antistress-2.jpg"
    ],
    cutout: "images/cut/chain-antistress.png",
    deliveryIncluded: true,
    colors: [
      {
        id: "silver",
        hex: "linear-gradient(135deg,#f4f5f7,#9aa0a8)",
        name: {
          ku: "سلڤەر",
          ar: "فضي",
          en: "Silver"
        }
      },
      {
        id: "black",
        hex: "linear-gradient(135deg,#4a4a52,#0d0d10)",
        name: {
          ku: "ڕەش",
          ar: "أسود",
          en: "Black"
        },
        available: false
      },
      {
        id: "gold",
        hex: "linear-gradient(135deg,#ffe08a,#b8860b)",
        name: {
          ku: "گۆڵد",
          ar: "ذهبي",
          en: "Gold"
        },
        available: false
      }
    ],
    name: {
      ku: "زنجیری ئەنتی ستریس ⛓️",
      ar: "سلسلة ضد التوتر ⛓️",
      en: "Anti-Stress Chain Spinner ⛓️"
    },
    features: {
      ku: [
        "زنجیرێکی کانزایی وەک زنجیری پاسکیل، بە پەنجەکانت دەیسووڕێنیت و دەیجووڵێنیت",
        "دەنگ و هەستێکی زۆر خۆشی هەیە، فشار و بێزاری کەم دەکاتەوە",
        "یارمەتی تەرکیز دەدات لە کاتی خوێندن و کار",
        "کانزای کوالیتی بەرز و قەبارەی بچووک، لە گیرفانتدا جێی دەبێتەوە"
      ],
      ar: [
        "سلسلة معدن مثل سلسلة البايسكل، تدوّرها وتحركها بأصابعك",
        "صوتها وإحساسها كلش حلو، تقلل التوتر والملل",
        "تساعد على التركيز وقت الدراسة والشغل",
        "معدن بجودة عالية وحجم صغير، تنحط بالجيب"
      ],
      en: [
        "A metal bike-chain spinner you spin and roll with your fingers",
        "Really satisfying sound and feel that eases stress and boredom",
        "Helps you focus while studying or working",
        "High-quality metal, small enough for your pocket"
      ]
    }
  },
  {
    id: "silent-silver-slider",
    price: 11000,
    stock: 0,
    category: "antistress",
    images: [
      "images/silent-silver-slider-v2.jpg"
    ],
    cutout: "images/cut/silent-silver-slider.png",
    video: "videos/silent-silver-slider.mp4",
    poster: "videos/silent-silver-slider.jpg",
    deliveryIncluded: true,
    name: {
      ku: "پوش کارتی ئەنتی ستریس – زیوی",
      ar: "بوش كارد ضد التوتر – فضي",
      en: "Anti-Stress Push Card – Silver"
    },
    features: {
      ku: [
        "کاتێک دەیجووڵێنیت دەنگێکی زۆر خۆش دەدات",
        "کانزای کوالیتی بەرز و هەستێکی زۆر خۆشی هەیە لە دەستدا",
        "پاکێجێکی زۆر جوانی هەیە",
        "قەبارە ٤٣ × ٢٢ ملم، کێش ٦٣ گرام"
      ],
      ar: [
        "يطلع صوت كلش حلو من تحركه",
        "معدن بجودة عالية وإحساسه حلو بالإيد",
        "تغليف كلش حلو",
        "الحجم 43 × 22 ملم، الوزن 63 غرام"
      ],
      en: [
        "Makes a really satisfying sound as you slide it",
        "High-quality metal that feels great in the hand",
        "Comes in very nice packaging",
        "43 × 22 mm, 63 g"
      ]
    }
  },
  {
    id: "hd-projector-gold",
    price: 197,
    currency: "USD",
    stock: null,
    category: "datashow",
    warranty: {
      ku: "گەرەنتی ٤ ساڵ (سووتان)",
      ar: "ضمان ٤ سنوات (احتراق)",
      en: "4-year burn-out warranty",
      note: {
        ku: "ئەم داتاشۆیە گەرەنتی ٤ ساڵی لە سووتان لەگەڵدایە.",
        ar: "هذا الداتا شو وياه ضمان ٤ سنوات ضد الاحتراق.",
        en: "This projector comes with a 4-year burn-out warranty."
      }
    },
    tiktok: "https://vt.tiktok.com/ZSGF4tKa8/",
    images: [
      "images/hd-projector-gold-v2.jpg",
      "images/hd-projector-gold-2.jpg"
    ],
    cutout: "images/cut/hd-projector-gold.png",
    deliveryIncluded: true,
    name: {
      ku: "داتاشۆی HD ی پریمیۆم – شامپەینی ✨",
      ar: "داتا شو HD بريميوم – شامبين ✨",
      en: "Premium HD Projector – Champagne ✨"
    },
    features: {
      ku: [
        "دیزاینێکی لوکس و مۆدێرن بە ڕەنگی شامپەینی کانزایی، لە هەر ژوورێکدا وەک پارچەیەکی ڕازاندنەوە دەردەکەوێت",
        "وێنەی HD ی ڕوون و پڕ ڕەنگ بە لێنزێکی گەورە و کوالیتی بەرز، بۆ فیلم، یاری و تۆپی پێ",
        "ئاوتۆفۆکەسی هەیە: وێنەکە خۆکارانە ڕوون دەکاتەوە، هەر شوێنێک دایبنێیت پێویست ناکات خۆت ڕێکی بخەیت",
        "پاتری تێدایە و نزیکەی ٣ کاتژمێر بەرگە دەگرێت، بە بێ وایەر لە هەر شوێنێک فیلمێکی تەواو دەبینیت",
        "سەرەکەی بە ئازادی بەرز و نزم دەکرێتەوە و بنکەکەی دەسووڕێتەوە، بۆیە لە سەر دیوار، سەقف یان هەر گۆشەیەک پیشانی دەدەیت",
        "لە سەر سەقف ڕاکشێ و فیلم ببینە، سینەمایەکی تەواو لە ناو ژوورەکەتدا",
        "سپیکەری تێدایە بۆ دەنگێکی ڕوون، پێویستت بە سپیکەری زیادە نییە",
        "قەبارەی بچووک و سووکە، بەهۆی پاترییەکەیەوە لە باخچە، سەفەر یان هەر ژوورێک بەکاری دەهێنیت",
        "گەرەنتی ٤ ساڵ لە سووتان، بە دڵنیاییەوە بیکڕە"
      ],
      ar: [
        "تصميم فخم وعصري بلون شامبين معدني، يبين مثل قطعة ديكور بأي غرفة",
        "صورة HD واضحة ومليانة ألوان ويا عدسة كبيرة وجودة عالية، للأفلام والألعاب والطوبة",
        "بيه أوتوفوكس: الصورة تتوضح تلقائياً، وين ما تحطه ما تحتاج تضبطه بنفسك",
        "بيه بطارية تتحمل تقريباً ٣ ساعات، تشوف فلم كامل بأي مكان بدون واير",
        "الراس يرفع وينزل بحرية والقاعدة تدور، فتعرض على الحايط أو السقف أو أي زاوية",
        "انسدح وشوف فلم على السقف، سينما كاملة داخل غرفتك",
        "بيه سبيكر لصوت واضح، ما تحتاج سبيكر إضافي",
        "حجمه صغير وخفيف، تنقله من غرفة لغرفة أو تاخذه وياك بالسفر",
        "ضمان ٤ سنوات ضد الاحتراق، اشتري وانت مرتاح"
      ],
      en: [
        "Luxurious, modern design in a metallic champagne finish that doubles as room decor",
        "Clear, colourful HD picture through a large, high-quality lens, for films, games and football",
        "Autofocus: the picture sharpens itself automatically wherever you place it, no manual adjusting",
        "Built-in battery lasting about 3 hours, so you can watch a full film anywhere without a cable",
        "The head tilts freely and the base rotates, so you can project onto a wall, the ceiling or any corner",
        "Lie back and watch a film on the ceiling, a full cinema in your room",
        "Built-in speaker for clear sound, no extra speaker needed",
        "Compact and light, easy to move between rooms or take on trips",
        "4-year burn-out warranty, buy with confidence"
      ]
    }
  },
  {
    id: "smart-projector-4k",
    price: 110000,
    stock: 6,
    category: "datashow",
    warranty: {
      ku: "گەرەنتی ١ ساڵ",
      ar: "ضمان سنة",
      en: "1-year warranty"
    },
    tiktok: "https://vt.tiktok.com/ZSGFh3g31/",
    images: [
      "images/smart-projector-4k-v2.jpg"
    ],
    cutout: "images/cut/smart-projector-4k.png",
    deliveryIncluded: true,
    name: {
      ku: "داتاشۆی سمارت 4K – سپی",
      ar: "داتا شو سمارت 4K – أبيض",
      en: "Smart 4K Projector – White"
    },
    features: {
      ku: [
        "سمارتە، ئەندرۆیدی تێدایە و یوتیوب، نێتفلیکس و هەموو ئەپەکانی لێ دەکرێتەوە",
        "پشتگیری 4K و ٦٠ FPS",
        "وایفای و بلوتوسی هەیە",
        "مۆبایلەکەت پێوە دەبەستیتەوە و شاشەی مۆبایلەکەت پیشان دەدات",
        "١٨٠ پلە دەسووڕێتەوە، لە سەر دیوار یان سەقف پیشانی دەدەیت",
        "ڕیمۆتی لەگەڵدایە",
        "سپیکەری تێدایە"
      ],
      ar: [
        "سمارت، بي أندرويد ويشغّل يوتيوب ونتفلكس وكل التطبيقات",
        "يدعم 4K و 60 FPS",
        "بي واي فاي وبلوتوث",
        "تربطه ويا موبايلك ويعرض شاشة الموبايل",
        "يدور 180 درجة، تعرض على الحايط أو السقف",
        "وياه ريموت",
        "بي سماعة"
      ],
      en: [
        "Smart: Android built in, runs YouTube, Netflix and all apps",
        "Supports 4K and 60 FPS",
        "Wi-Fi and Bluetooth",
        "Mirrors your phone screen",
        "Rotates 180°, project on a wall or the ceiling",
        "Remote included",
        "Built-in speaker"
      ]
    }
  }
];
