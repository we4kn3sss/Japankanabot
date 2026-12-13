
const tg = window.Telegram.WebApp;
tg.expand();
if (tg.setHeaderColor) tg.setHeaderColor('#0e1117');
if (tg.setBackgroundColor) tg.setBackgroundColor('#0e1117');

const hiraganaRaw = [
    ["あ","a"],["い","i"],["う","u"],["え","e"],["お","o"],
    ["か","ka"],["き","ki"],["く","ku"],["け","ke"],["こ","ko"],
    ["さ","sa"],["し","shi"],["す","su"],["せ","se"],["そ","so"],
    ["た","ta"],["ち","chi"],["つ","tsu"],["て","te"],["と","to"],
    ["な","na"],["に","ni"],["ぬ","nu"],["ね","ne"],["の","no"],
    ["は","ha"],["ひ","hi"],["ふ","fu"],["へ","he"],["ほ","ho"],
    ["ま","ma"],["み","mi"],["む","mu"],["め","me"],["も","mo"],
    ["や","ya"],["-","-"],["ゆ","yu"],["-","-"],["よ","yo"],
    ["ら","ra"],["り","ri"],["る","ru"],["れ","re"],["ろ","ro"],
    ["わ","wa"],["-","-"],["-","-"],["-","-"],["を","wo"],
    ["ん","n"],["-","-"],["-","-"],["-","-"],["-","-"],
    ["が","ga"],["ぎ","gi"],["ぐ","gu"],["げ","ge"],["ご","go"],
    ["ざ","za"],["じ","ji"],["ず","zu"],["ぜ","ze"],["ぞ","zo"],
    ["だ","da"],["ぢ","ji"],["づ","zu"],["で","de"],["ど","do"],
    ["ば","ba"],["び","bi"],["ぶ","bu"],["べ","be"],["ぼ","bo"],
    ["ぱ","pa"],["ぴ","pi"],["ぷ","pu"],["ぺ","pe"],["ぽ","po"],
    ["きゃ","kya"],["-","-"],["きゅ","kyu"],["-","-"],["きょ","kyo"],
    ["しゃ","sha"],["-","-"],["しゅ","shu"],["-","-"],["しょ","sho"],
    ["ちゃ","cha"],["-","-"],["ちゅ","chu"],["-","-"],["ちょ","cho"],
    ["にゃ","nya"],["-","-"],["にゅ","nyu"],["-","-"],["にょ","nyo"],
    ["ひゃ","hya"],["-","-"],["ひゅ","hyu"],["-","-"],["ひょ","hyo"],
    ["みゃ","mya"],["-","-"],["みゅ","myu"],["-","-"],["みょ","myo"],
    ["りゃ","rya"],["-","-"],["りゅ","ryu"],["-","-"],["りょ","ryo"]
];

const katakanaRaw = [
    ["ア","a"],["イ","i"],["ウ","u"],["エ","e"],["オ","o"],
    ["カ","ka"],["キ","ki"],["ク","ku"],["ケ","ke"],["コ","ko"],
    ["サ","sa"],["シ","shi"],["ス","su"],["セ","se"],["ソ","so"],
    ["タ","ta"],["チ","chi"],["ツ","tsu"],["テ","te"],["ト","to"],
    ["ナ","na"],["ニ","ni"],["ヌ","nu"],["ネ","ne"],["ノ","no"],
    ["ハ","ha"],["ヒ","hi"],["フ","fu"],["ヘ","he"],["ホ","ho"],
    ["マ","ma"],["ミ","mi"],["ム","mu"],["メ","me"],["モ","mo"],
    ["ヤ","ya"],["-","-"],["ユ","yu"],["-","-"],["ヨ","yo"],
    ["ラ","ra"],["リ","ri"],["ル","ru"],["レ","re"],["ロ","ro"],
    ["ワ","wa"],["-","-"],["-","-"],["-","-"],["ヲ","wo"],
    ["ン","n"],["-","-"],["-","-"],["-","-"],["-","-"],
    ["ガ","ga"],["ギ","gi"],["グ","gu"],["ゲ","ge"],["ゴ","go"],
    ["ザ","za"],["ジ","ji"],["ズ","zu"],["ゼ","ze"],["ゾ","zo"],
    ["ダ","da"],["ヂ","ji"],["ヅ","zu"],["デ","de"],["ド","do"],
    ["バ","ba"],["ビ","bi"],["ブ","bu"],["ベ","be"],["ボ","bo"],
    ["パ","pa"],["ピ","pi"],["プ","pu"],["ペ","pe"],["ポ","po"],
    ["キャ","kya"],["-","-"],["キュ","kyu"],["-","-"],["キョ","kyo"],
    ["シャ","sha"],["-","-"],["シュ","shu"],["-","-"],["ショ","sho"],
    ["チャ","cha"],["-","-"],["チュ","chu"],["-","-"],["チョ","cho"],
    ["ニャ","nya"],["-","-"],["ニュ","nyu"],["-","-"],["ニョ","nyo"],
    ["ヒャ","hya"],["-","-"],["ヒュ","hyu"],["-","-"],["ヒョ","hyo"],
    ["ミャ","mya"],["-","-"],["ミュ","myu"],["-","-"],["ミョ","myo"],
    ["リャ","rya"],["-","-"],["リュ","ryu"],["-","-"],["リョ","ryo"]
];

const hiraganaVocab = [
    {
        "word": "いけ",
        "romaji": "ike",
        "ru": "пруд",
        "topic": "Природа",
        "reqRow": 2
    },
    {
        "word": "あめ",
        "romaji": "ame",
        "ru": "дождь",
        "topic": "Природа",
        "reqRow": 7
    },
    {
        "word": "うみ",
        "romaji": "umi",
        "ru": "море",
        "topic": "Природа",
        "reqRow": 7
    },
    {
        "word": "やま",
        "romaji": "yama",
        "ru": "гора",
        "topic": "Природа",
        "reqRow": 8
    },
    {
        "word": "かわ",
        "romaji": "kawa",
        "ru": "река",
        "topic": "Природа",
        "reqRow": 10
    },
    {
        "word": "そら",
        "romaji": "sora",
        "ru": "небо",
        "topic": "Природа",
        "reqRow": 9
    },
    {
        "word": "くも",
        "romaji": "kumo",
        "ru": "облако",
        "topic": "Природа",
        "reqRow": 7
    },
    {
        "word": "ほし",
        "romaji": "hoshi",
        "ru": "звезда",
        "topic": "Природа",
        "reqRow": 6
    },
    {
        "word": "つき",
        "romaji": "tsuki",
        "ru": "луна",
        "topic": "Природа",
        "reqRow": 4
    },
    {
        "word": "ゆき",
        "romaji": "yuki",
        "ru": "снег",
        "topic": "Природа",
        "reqRow": 8
    },
    {
        "word": "はな",
        "romaji": "hana",
        "ru": "цветок",
        "topic": "Природа",
        "reqRow": 6
    },
    {
        "word": "さくら",
        "romaji": "sakura",
        "ru": "сакура",
        "topic": "Природа",
        "reqRow": 9
    },
    {
        "word": "もり",
        "romaji": "mori",
        "ru": "лес",
        "topic": "Природа",
        "reqRow": 9
    },
    {
        "word": "き",
        "romaji": "ki",
        "ru": "дерево",
        "topic": "Природа",
        "reqRow": 2
    },
    {
        "word": "くさ",
        "romaji": "kusa",
        "ru": "трава",
        "topic": "Природа",
        "reqRow": 3
    },
    {
        "word": "いし",
        "romaji": "ishi",
        "ru": "камень",
        "topic": "Природа",
        "reqRow": 3
    },
    {
        "word": "みず",
        "romaji": "mizu",
        "ru": "вода",
        "topic": "Природа",
        "reqRow": 13
    },
    {
        "word": "かぜ",
        "romaji": "kaze",
        "ru": "ветер",
        "topic": "Природа",
        "reqRow": 13
    },
    {
        "word": "ひ",
        "romaji": "hi",
        "ru": "огонь / солнце",
        "topic": "Природа",
        "reqRow": 6
    },
    {
        "word": "つち",
        "romaji": "tsuchi",
        "ru": "земля / почва",
        "topic": "Природа",
        "reqRow": 4
    },
    {
        "word": "いぬ",
        "romaji": "inu",
        "ru": "собака",
        "topic": "Животные",
        "reqRow": 5
    },
    {
        "word": "ねこ",
        "romaji": "neko",
        "ru": "кошка",
        "topic": "Животные",
        "reqRow": 5
    },
    {
        "word": "とり",
        "romaji": "tori",
        "ru": "птица",
        "topic": "Животные",
        "reqRow": 9
    },
    {
        "word": "さかな",
        "romaji": "sakana",
        "ru": "рыба",
        "topic": "Животные",
        "reqRow": 5
    },
    {
        "word": "むし",
        "romaji": "mushi",
        "ru": "насекомое",
        "topic": "Животные",
        "reqRow": 7
    },
    {
        "word": "うま",
        "romaji": "uma",
        "ru": "лошадь",
        "topic": "Животные",
        "reqRow": 7
    },
    {
        "word": "うし",
        "romaji": "ushi",
        "ru": "корова",
        "topic": "Животные",
        "reqRow": 3
    },
    {
        "word": "くま",
        "romaji": "kuma",
        "ru": "медведь",
        "topic": "Животные",
        "reqRow": 7
    },
    {
        "word": "さる",
        "romaji": "saru",
        "ru": "обезьяна",
        "topic": "Животные",
        "reqRow": 9
    },
    {
        "word": "とら",
        "romaji": "tora",
        "ru": "тигр",
        "topic": "Животные",
        "reqRow": 9
    },
    {
        "word": "ぶた",
        "romaji": "buta",
        "ru": "свинья",
        "topic": "Животные",
        "reqRow": 15
    },
    {
        "word": "ねずみ",
        "romaji": "nezumi",
        "ru": "мышь",
        "topic": "Животные",
        "reqRow": 13
    },
    {
        "word": "うさぎ",
        "romaji": "usagi",
        "ru": "кролик",
        "topic": "Животные",
        "reqRow": 12
    },
    {
        "word": "かめ",
        "romaji": "kame",
        "ru": "черепаха",
        "topic": "Животные",
        "reqRow": 7
    },
    {
        "word": "あり",
        "romaji": "ari",
        "ru": "муравей",
        "topic": "Животные",
        "reqRow": 9
    },
    {
        "word": "すし",
        "romaji": "sushi",
        "ru": "суши",
        "topic": "Еда",
        "reqRow": 3
    },
    {
        "word": "さけ",
        "romaji": "sake",
        "ru": "сакэ / лосось",
        "topic": "Еда",
        "reqRow": 3
    },
    {
        "word": "にく",
        "romaji": "niku",
        "ru": "мясо",
        "topic": "Еда",
        "reqRow": 5
    },
    {
        "word": "たまご",
        "romaji": "tamago",
        "ru": "яйцо",
        "topic": "Еда",
        "reqRow": 12
    },
    {
        "word": "ごはん",
        "romaji": "gohan",
        "ru": "рис / еда",
        "topic": "Еда",
        "reqRow": 12
    },
    {
        "word": "おちゃ",
        "romaji": "ocha",
        "ru": "чай",
        "topic": "Еда",
        "reqRow": 19
    },
    {
        "word": "みかん",
        "romaji": "mikan",
        "ru": "мандарин",
        "topic": "Еда",
        "reqRow": 11
    },
    {
        "word": "りんご",
        "romaji": "ringo",
        "ru": "яблоко",
        "topic": "Еда",
        "reqRow": 12
    },
    {
        "word": "ぶどう",
        "romaji": "budou",
        "ru": "виноград",
        "topic": "Еда",
        "reqRow": 15
    },
    {
        "word": "もも",
        "romaji": "momo",
        "ru": "персик",
        "topic": "Еда",
        "reqRow": 7
    },
    {
        "word": "なし",
        "romaji": "nashi",
        "ru": "груша",
        "topic": "Еда",
        "reqRow": 5
    },
    {
        "word": "しお",
        "romaji": "shio",
        "ru": "соль",
        "topic": "Еда",
        "reqRow": 3
    },
    {
        "word": "さとう",
        "romaji": "satou",
        "ru": "сахар",
        "topic": "Еда",
        "reqRow": 4
    },
    {
        "word": "まめ",
        "romaji": "mame",
        "ru": "бобы",
        "topic": "Еда",
        "reqRow": 7
    },
    {
        "word": "そば",
        "romaji": "soba",
        "ru": "гречневая лапша",
        "topic": "Еда",
        "reqRow": 15
    },
    {
        "word": "わたし",
        "romaji": "watashi",
        "ru": "я",
        "topic": "Люди и тело",
        "reqRow": 10
    },
    {
        "word": "あなた",
        "romaji": "anata",
        "ru": "ты / вы",
        "topic": "Люди и тело",
        "reqRow": 5
    },
    {
        "word": "ひと",
        "romaji": "hito",
        "ru": "человек",
        "topic": "Люди и тело",
        "reqRow": 6
    },
    {
        "word": "かぞく",
        "romaji": "kazoku",
        "ru": "семья",
        "topic": "Люди и тело",
        "reqRow": 13
    },
    {
        "word": "ちち",
        "romaji": "chichi",
        "ru": "отец",
        "topic": "Люди и тело",
        "reqRow": 4
    },
    {
        "word": "はは",
        "romaji": "haha",
        "ru": "мать",
        "topic": "Люди и тело",
        "reqRow": 6
    },
    {
        "word": "あに",
        "romaji": "ani",
        "ru": "старший брат",
        "topic": "Люди и тело",
        "reqRow": 5
    },
    {
        "word": "あね",
        "romaji": "ane",
        "ru": "старшая сестра",
        "topic": "Люди и тело",
        "reqRow": 5
    },
    {
        "word": "こども",
        "romaji": "kodomo",
        "ru": "ребенок",
        "topic": "Люди и тело",
        "reqRow": 14
    },
    {
        "word": "かお",
        "romaji": "kao",
        "ru": "лицо",
        "topic": "Люди и тело",
        "reqRow": 2
    },
    {
        "word": "め",
        "romaji": "me",
        "ru": "глаз",
        "topic": "Люди и тело",
        "reqRow": 7
    },
    {
        "word": "みみ",
        "romaji": "mimi",
        "ru": "ухо",
        "topic": "Люди и тело",
        "reqRow": 7
    },
    {
        "word": "くち",
        "romaji": "kuchi",
        "ru": "рот",
        "topic": "Люди и тело",
        "reqRow": 4
    },
    {
        "word": "て",
        "romaji": "te",
        "ru": "рука",
        "topic": "Люди и тело",
        "reqRow": 4
    },
    {
        "word": "あし",
        "romaji": "ashi",
        "ru": "нога",
        "topic": "Люди и тело",
        "reqRow": 3
    },
    {
        "word": "あたま",
        "romaji": "atama",
        "ru": "голова",
        "topic": "Люди и тело",
        "reqRow": 7
    },
    {
        "word": "かみ",
        "romaji": "kami",
        "ru": "волосы / бумага",
        "topic": "Люди и тело",
        "reqRow": 7
    },
    {
        "word": "こころ",
        "romaji": "kokoro",
        "ru": "сердце / душа",
        "topic": "Люди и тело",
        "reqRow": 9
    },
    {
        "word": "いえ",
        "romaji": "ie",
        "ru": "дом",
        "topic": "Быт и вещи",
        "reqRow": 1
    },
    {
        "word": "へや",
        "romaji": "heya",
        "ru": "комната",
        "topic": "Быт и вещи",
        "reqRow": 8
    },
    {
        "word": "まど",
        "romaji": "mado",
        "ru": "окно",
        "topic": "Быт и вещи",
        "reqRow": 14
    },
    {
        "word": "かぎ",
        "romaji": "kagi",
        "ru": "ключ",
        "topic": "Быт и вещи",
        "reqRow": 12
    },
    {
        "word": "ほん",
        "romaji": "hon",
        "ru": "книга",
        "topic": "Быт и вещи",
        "reqRow": 11
    },
    {
        "word": "かばん",
        "romaji": "kaban",
        "ru": "сумка",
        "topic": "Быт и вещи",
        "reqRow": 15
    },
    {
        "word": "くつ",
        "romaji": "kutsu",
        "ru": "обувь",
        "topic": "Быт и вещи",
        "reqRow": 4
    },
    {
        "word": "かさ",
        "romaji": "kasa",
        "ru": "зонт",
        "topic": "Быт и вещи",
        "reqRow": 3
    },
    {
        "word": "とけい",
        "romaji": "tokei",
        "ru": "часы",
        "topic": "Быт и вещи",
        "reqRow": 4
    },
    {
        "word": "でんわ",
        "romaji": "denwa",
        "ru": "телефон",
        "topic": "Быт и вещи",
        "reqRow": 14
    },
    {
        "word": "しゃしん",
        "romaji": "shashin",
        "ru": "фотография",
        "topic": "Быт и вещи",
        "reqRow": 18
    },
    {
        "word": "えんぴつ",
        "romaji": "enpitsu",
        "ru": "карандаш",
        "topic": "Быт и вещи",
        "reqRow": 16
    },
    {
        "word": "つくえ",
        "romaji": "tsukue",
        "ru": "стол",
        "topic": "Быт и вещи",
        "reqRow": 4
    },
    {
        "word": "いす",
        "romaji": "isu",
        "ru": "стул",
        "topic": "Быт и вещи",
        "reqRow": 3
    },
    {
        "word": "くるま",
        "romaji": "kuruma",
        "ru": "машина",
        "topic": "Быт и вещи",
        "reqRow": 9
    },
    {
        "word": "ふね",
        "romaji": "fune",
        "ru": "корабль",
        "topic": "Быт и вещи",
        "reqRow": 6
    },
    {
        "word": "おかね",
        "romaji": "okane",
        "ru": "деньги",
        "topic": "Быт и вещи",
        "reqRow": 5
    },
    {
        "word": "あお",
        "romaji": "ao",
        "ru": "синий",
        "topic": "Цвета и время",
        "reqRow": 1
    },
    {
        "word": "あか",
        "romaji": "aka",
        "ru": "красный",
        "topic": "Цвета и время",
        "reqRow": 2
    },
    {
        "word": "しろ",
        "romaji": "shiro",
        "ru": "белый",
        "topic": "Цвета и время",
        "reqRow": 9
    },
    {
        "word": "くろ",
        "romaji": "kuro",
        "ru": "черный",
        "topic": "Цвета и время",
        "reqRow": 9
    },
    {
        "word": "あき",
        "romaji": "aki",
        "ru": "осень",
        "topic": "Цвета и время",
        "reqRow": 2
    },
    {
        "word": "ふゆ",
        "romaji": "fuyu",
        "ru": "зима",
        "topic": "Цвета и время",
        "reqRow": 8
    },
    {
        "word": "はる",
        "romaji": "haru",
        "ru": "весна",
        "topic": "Цвета и время",
        "reqRow": 9
    },
    {
        "word": "なつ",
        "romaji": "natsu",
        "ru": "лето",
        "topic": "Цвета и время",
        "reqRow": 5
    },
    {
        "word": "あさ",
        "romaji": "asa",
        "ru": "утро",
        "topic": "Цвета и время",
        "reqRow": 3
    },
    {
        "word": "よる",
        "romaji": "yoru",
        "ru": "ночь",
        "topic": "Цвета и время",
        "reqRow": 9
    },
    {
        "word": "いま",
        "romaji": "ima",
        "ru": "сейчас",
        "topic": "Цвета и время",
        "reqRow": 7
    },
    {
        "word": "きょう",
        "romaji": "kyou",
        "ru": "сегодня",
        "topic": "Цвета и время",
        "reqRow": 17
    },
    {
        "word": "あした",
        "romaji": "ashita",
        "ru": "завтра",
        "topic": "Цвета и время",
        "reqRow": 4
    },
    {
        "word": "ひゃく",
        "romaji": "hyaku",
        "ru": "сто",
        "topic": "Цвета и время",
        "reqRow": 21
    },
    {
        "word": "なに",
        "romaji": "nani",
        "ru": "что",
        "topic": "Цвета и время",
        "reqRow": 5
    }
];

const katakanaVocab = [
    {
        "word": "ケーキ",
        "romaji": "keeki",
        "ru": "торт",
        "topic": "Еда и напитки",
        "reqRow": 2
    },
    {
        "word": "パン",
        "romaji": "pan",
        "ru": "хлеб",
        "topic": "Еда и напитки",
        "reqRow": 16
    },
    {
        "word": "ミルク",
        "romaji": "miruku",
        "ru": "молоко",
        "topic": "Еда и напитки",
        "reqRow": 9
    },
    {
        "word": "ワイン",
        "romaji": "wain",
        "ru": "вино",
        "topic": "Еда и напитки",
        "reqRow": 11
    },
    {
        "word": "チキン",
        "romaji": "chikin",
        "ru": "курица",
        "topic": "Еда и напитки",
        "reqRow": 11
    },
    {
        "word": "チーズ",
        "romaji": "chiizu",
        "ru": "сыр",
        "topic": "Еда и напитки",
        "reqRow": 13
    },
    {
        "word": "バター",
        "romaji": "bataa",
        "ru": "масло",
        "topic": "Еда и напитки",
        "reqRow": 15
    },
    {
        "word": "サラダ",
        "romaji": "sarada",
        "ru": "салат",
        "topic": "Еда и напитки",
        "reqRow": 14
    },
    {
        "word": "スープ",
        "romaji": "suupu",
        "ru": "суп",
        "topic": "Еда и напитки",
        "reqRow": 16
    },
    {
        "word": "バナナ",
        "romaji": "banana",
        "ru": "банан",
        "topic": "Еда и напитки",
        "reqRow": 15
    },
    {
        "word": "レモン",
        "romaji": "remon",
        "ru": "лимон",
        "topic": "Еда и напитки",
        "reqRow": 11
    },
    {
        "word": "メロン",
        "romaji": "meron",
        "ru": "дыня",
        "topic": "Еда и напитки",
        "reqRow": 11
    },
    {
        "word": "トマト",
        "romaji": "tomato",
        "ru": "помидор",
        "topic": "Еда и напитки",
        "reqRow": 7
    },
    {
        "word": "カレー",
        "romaji": "karee",
        "ru": "карри",
        "topic": "Еда и напитки",
        "reqRow": 9
    },
    {
        "word": "ラーメン",
        "romaji": "raamen",
        "ru": "рамен",
        "topic": "Еда и напитки",
        "reqRow": 11
    },
    {
        "word": "ピザ",
        "romaji": "piza",
        "ru": "пицца",
        "topic": "Еда и напитки",
        "reqRow": 16
    },
    {
        "word": "パスタ",
        "romaji": "pasuta",
        "ru": "паста",
        "topic": "Еда и напитки",
        "reqRow": 16
    },
    {
        "word": "ビール",
        "romaji": "biiru",
        "ru": "пиво",
        "topic": "Еда и напитки",
        "reqRow": 15
    },
    {
        "word": "コーラ",
        "romaji": "koora",
        "ru": "кола",
        "topic": "Еда и напитки",
        "reqRow": 9
    },
    {
        "word": "アイス",
        "romaji": "aisu",
        "ru": "мороженое",
        "topic": "Еда и напитки",
        "reqRow": 3
    },
    {
        "word": "パソコン",
        "romaji": "pasokon",
        "ru": "ПК",
        "topic": "Техника и IT",
        "reqRow": 16
    },
    {
        "word": "スマホ",
        "romaji": "sumaho",
        "ru": "смартфон",
        "topic": "Техника и IT",
        "reqRow": 7
    },
    {
        "word": "カメラ",
        "romaji": "kamera",
        "ru": "камера",
        "topic": "Техника и IT",
        "reqRow": 9
    },
    {
        "word": "テレビ",
        "romaji": "terebi",
        "ru": "телевизор",
        "topic": "Техника и IT",
        "reqRow": 15
    },
    {
        "word": "ラジオ",
        "romaji": "rajio",
        "ru": "радио",
        "topic": "Техника и IT",
        "reqRow": 13
    },
    {
        "word": "ゲーム",
        "romaji": "geemu",
        "ru": "игра",
        "topic": "Техника и IT",
        "reqRow": 12
    },
    {
        "word": "メール",
        "romaji": "meeru",
        "ru": "почта / email",
        "topic": "Техника и IT",
        "reqRow": 9
    },
    {
        "word": "サイト",
        "romaji": "saito",
        "ru": "сайт",
        "topic": "Техника и IT",
        "reqRow": 4
    },
    {
        "word": "データ",
        "romaji": "deeta",
        "ru": "данные",
        "topic": "Техника и IT",
        "reqRow": 14
    },
    {
        "word": "コード",
        "romaji": "koodo",
        "ru": "код",
        "topic": "Техника и IT",
        "reqRow": 14
    },
    {
        "word": "アプリ",
        "romaji": "apuri",
        "ru": "приложение",
        "topic": "Техника и IT",
        "reqRow": 16
    },
    {
        "word": "マウス",
        "romaji": "mausu",
        "ru": "мышка",
        "topic": "Техника и IT",
        "reqRow": 7
    },
    {
        "word": "ボタン",
        "romaji": "botan",
        "ru": "кнопка",
        "topic": "Техника и IT",
        "reqRow": 15
    },
    {
        "word": "テスト",
        "romaji": "tesuto",
        "ru": "тест",
        "topic": "Техника и IT",
        "reqRow": 4
    },
    {
        "word": "テキスト",
        "romaji": "tekisuto",
        "ru": "текст",
        "topic": "Техника и IT",
        "reqRow": 4
    },
    {
        "word": "コア",
        "romaji": "koa",
        "ru": "ядро",
        "topic": "Техника и IT",
        "reqRow": 2
    },
    {
        "word": "メモリ",
        "romaji": "memori",
        "ru": "память",
        "topic": "Техника и IT",
        "reqRow": 9
    },
    {
        "word": "ロボ",
        "romaji": "robo",
        "ru": "робот",
        "topic": "Техника и IT",
        "reqRow": 15
    },
    {
        "word": "ドア",
        "romaji": "doa",
        "ru": "дверь",
        "topic": "Дом и вещи",
        "reqRow": 14
    },
    {
        "word": "トイレ",
        "romaji": "toire",
        "ru": "туалет",
        "topic": "Дом и вещи",
        "reqRow": 9
    },
    {
        "word": "ナイフ",
        "romaji": "naifu",
        "ru": "нож",
        "topic": "Дом и вещи",
        "reqRow": 6
    },
    {
        "word": "メモ",
        "romaji": "memo",
        "ru": "заметка",
        "topic": "Дом и вещи",
        "reqRow": 7
    },
    {
        "word": "ペン",
        "romaji": "pen",
        "ru": "ручка",
        "topic": "Дом и вещи",
        "reqRow": 16
    },
    {
        "word": "ノート",
        "romaji": "nooto",
        "ru": "тетрадь",
        "topic": "Дом и вещи",
        "reqRow": 5
    },
    {
        "word": "テーブル",
        "romaji": "teeburu",
        "ru": "стол",
        "topic": "Дом и вещи",
        "reqRow": 15
    },
    {
        "word": "ランプ",
        "romaji": "ranpu",
        "ru": "лампа",
        "topic": "Дом и вещи",
        "reqRow": 16
    },
    {
        "word": "タオル",
        "romaji": "taoru",
        "ru": "полотенце",
        "topic": "Дом и вещи",
        "reqRow": 9
    },
    {
        "word": "ガラス",
        "romaji": "garasu",
        "ru": "стекло",
        "topic": "Дом и вещи",
        "reqRow": 12
    },
    {
        "word": "カード",
        "romaji": "kaado",
        "ru": "карта",
        "topic": "Дом и вещи",
        "reqRow": 14
    },
    {
        "word": "マスク",
        "romaji": "masuku",
        "ru": "маска",
        "topic": "Дом и вещи",
        "reqRow": 7
    },
    {
        "word": "ブラシ",
        "romaji": "burashi",
        "ru": "щетка",
        "topic": "Дом и вещи",
        "reqRow": 15
    },
    {
        "word": "ガス",
        "romaji": "gasu",
        "ru": "газ",
        "topic": "Дом и вещи",
        "reqRow": 12
    },
    {
        "word": "ビル",
        "romaji": "biru",
        "ru": "здание",
        "topic": "Дом и вещи",
        "reqRow": 15
    },
    {
        "word": "ルーム",
        "romaji": "ruumu",
        "ru": "комната",
        "topic": "Дом и вещи",
        "reqRow": 9
    },
    {
        "word": "カバン",
        "romaji": "kaban",
        "ru": "сумка",
        "topic": "Дом и вещи",
        "reqRow": 15
    },
    {
        "word": "シャツ",
        "romaji": "shatsu",
        "ru": "рубашка",
        "topic": "Одежда и стиль",
        "reqRow": 18
    },
    {
        "word": "コート",
        "romaji": "kooto",
        "ru": "пальто",
        "topic": "Одежда и стиль",
        "reqRow": 4
    },
    {
        "word": "スーツ",
        "romaji": "suutsu",
        "ru": "костюм",
        "topic": "Одежда и стиль",
        "reqRow": 4
    },
    {
        "word": "ジーンズ",
        "romaji": "jiinzu",
        "ru": "джинсы",
        "topic": "Одежда и стиль",
        "reqRow": 13
    },
    {
        "word": "スカート",
        "romaji": "sukaato",
        "ru": "юбка",
        "topic": "Одежда и стиль",
        "reqRow": 4
    },
    {
        "word": "ドレス",
        "romaji": "doresu",
        "ru": "платье",
        "topic": "Одежда и стиль",
        "reqRow": 14
    },
    {
        "word": "ブーツ",
        "romaji": "buutsu",
        "ru": "ботинки",
        "topic": "Одежда и стиль",
        "reqRow": 15
    },
    {
        "word": "ベルト",
        "romaji": "beruto",
        "ru": "ремень",
        "topic": "Одежда и стиль",
        "reqRow": 15
    },
    {
        "word": "ネクタイ",
        "romaji": "nekutai",
        "ru": "галстук",
        "topic": "Одежда и стиль",
        "reqRow": 5
    },
    {
        "word": "ズボン",
        "romaji": "zubon",
        "ru": "брюки",
        "topic": "Одежда и стиль",
        "reqRow": 15
    },
    {
        "word": "リング",
        "romaji": "ringu",
        "ru": "кольцо",
        "topic": "Одежда и стиль",
        "reqRow": 12
    },
    {
        "word": "デザイン",
        "romaji": "dezain",
        "ru": "дизайн",
        "topic": "Одежда и стиль",
        "reqRow": 14
    },
    {
        "word": "サイズ",
        "romaji": "saizu",
        "ru": "размер",
        "topic": "Одежда и стиль",
        "reqRow": 13
    },
    {
        "word": "カラー",
        "romaji": "karaa",
        "ru": "цвет",
        "topic": "Одежда и стиль",
        "reqRow": 9
    },
    {
        "word": "テニス",
        "romaji": "tenisu",
        "ru": "теннис",
        "topic": "Спорт и досуг",
        "reqRow": 5
    },
    {
        "word": "アニメ",
        "romaji": "anime",
        "ru": "аниме",
        "topic": "Спорт и досуг",
        "reqRow": 7
    },
    {
        "word": "ピアノ",
        "romaji": "piano",
        "ru": "пианино",
        "topic": "Спорт и досуг",
        "reqRow": 16
    },
    {
        "word": "ギター",
        "romaji": "gitaa",
        "ru": "гитара",
        "topic": "Спорт и досуг",
        "reqRow": 12
    },
    {
        "word": "ゴルフ",
        "romaji": "gorufu",
        "ru": "гольф",
        "topic": "Спорт и досуг",
        "reqRow": 12
    },
    {
        "word": "スキー",
        "romaji": "sukii",
        "ru": "лыжи",
        "topic": "Спорт и досуг",
        "reqRow": 3
    },
    {
        "word": "プール",
        "romaji": "puuru",
        "ru": "бассейн",
        "topic": "Спорт и досуг",
        "reqRow": 16
    },
    {
        "word": "ジム",
        "romaji": "jimu",
        "ru": "спортзал",
        "topic": "Спорт и досуг",
        "reqRow": 13
    },
    {
        "word": "スポーツ",
        "romaji": "supootsu",
        "ru": "спорт",
        "topic": "Спорт и досуг",
        "reqRow": 16
    },
    {
        "word": "チーム",
        "romaji": "chiimu",
        "ru": "команда",
        "topic": "Спорт и досуг",
        "reqRow": 7
    },
    {
        "word": "ルール",
        "romaji": "ruuru",
        "ru": "правило",
        "topic": "Спорт и досуг",
        "reqRow": 9
    },
    {
        "word": "ゴール",
        "romaji": "gooru",
        "ru": "гол / цель",
        "topic": "Спорт и досуг",
        "reqRow": 12
    },
    {
        "word": "ボール",
        "romaji": "booru",
        "ru": "мяч",
        "topic": "Спорт и досуг",
        "reqRow": 15
    },
    {
        "word": "ダンス",
        "romaji": "dansu",
        "ru": "танец",
        "topic": "Спорт и досуг",
        "reqRow": 14
    },
    {
        "word": "ドラマ",
        "romaji": "dorama",
        "ru": "драма / сериал",
        "topic": "Спорт и досуг",
        "reqRow": 14
    },
    {
        "word": "マンガ",
        "romaji": "manga",
        "ru": "манга",
        "topic": "Спорт и досуг",
        "reqRow": 12
    },
    {
        "word": "バス",
        "romaji": "basu",
        "ru": "автобус",
        "topic": "Места и транспорт",
        "reqRow": 15
    },
    {
        "word": "タクシー",
        "romaji": "takushii",
        "ru": "такси",
        "topic": "Места и транспорт",
        "reqRow": 4
    },
    {
        "word": "バイク",
        "romaji": "baiku",
        "ru": "мотоцикл",
        "topic": "Места и транспорт",
        "reqRow": 15
    },
    {
        "word": "ホテル",
        "romaji": "hoteru",
        "ru": "отель",
        "topic": "Места и транспорт",
        "reqRow": 9
    },
    {
        "word": "クラス",
        "romaji": "kurasu",
        "ru": "класс",
        "topic": "Места и транспорт",
        "reqRow": 9
    },
    {
        "word": "スーパー",
        "romaji": "suupaa",
        "ru": "супермаркет",
        "topic": "Места и транспорт",
        "reqRow": 16
    },
    {
        "word": "デパート",
        "romaji": "depaato",
        "ru": "универмаг",
        "topic": "Места и транспорт",
        "reqRow": 16
    },
    {
        "word": "バー",
        "romaji": "baa",
        "ru": "бар",
        "topic": "Места и транспорт",
        "reqRow": 15
    },
    {
        "word": "パーク",
        "romaji": "paaku",
        "ru": "парк",
        "topic": "Места и транспорт",
        "reqRow": 16
    },
    {
        "word": "センター",
        "romaji": "sentaa",
        "ru": "центр",
        "topic": "Места и транспорт",
        "reqRow": 11
    },
    {
        "word": "アジア",
        "romaji": "ajia",
        "ru": "Азия",
        "topic": "Места и транспорт",
        "reqRow": 13
    },
    {
        "word": "アメリカ",
        "romaji": "amerika",
        "ru": "Америка",
        "topic": "Места и транспорт",
        "reqRow": 9
    },
    {
        "word": "ロシア",
        "romaji": "roshia",
        "ru": "Россия",
        "topic": "Места и транспорт",
        "reqRow": 9
    },
    {
        "word": "カナダ",
        "romaji": "kanada",
        "ru": "Канада",
        "topic": "Места и транспорт",
        "reqRow": 14
    },
    {
        "word": "インド",
        "romaji": "indo",
        "ru": "Индия",
        "topic": "Места и транспорт",
        "reqRow": 14
    }
];

function buildDeck(raw, prefix) {
    let deck = [];
    let row = 1;
    raw.forEach((item, i) => {
        if(i > 0 && i % 5 === 0) row++;
        if(item[0] !== "-") {
            deck.push({ id: prefix + "_" + item[1], char: item[0], romaji: item[1], row: row, level: 0, mistakes: 0 });
        }
    });
    return deck;
}

function createDefaultState() {
    return {
        currentAlphabet: 'hiragana',
        unlockedRows: { hiragana: 1, katakana: 1 },
        hiragana: buildDeck(hiraganaRaw, 'h'),
        katakana: buildDeck(katakanaRaw, 'k'),
        streak: 0,
        lastTrainDate: null,
        cardsToday: 0,
        history: {},
        isPro: false,
        stats: { totalCorrect: 0, totalWrong: 0, maxStreak: 0, bestSurvival: 0 }
    };
}

function normalizeState(st) {
    if (!st || !st.hiragana || !st.katakana) return createDefaultState();
    if (!st.unlockedRows) st.unlockedRows = { hiragana: 1, katakana: 1 };
    if (st.streak === undefined) st.streak = 0;
    if (st.lastTrainDate === undefined) st.lastTrainDate = null;
    if (st.cardsToday === undefined) st.cardsToday = 0;
    if (!st.history) st.history = {};
    if (st.isPro === undefined) st.isPro = false;
    if (!st.stats) st.stats = { totalCorrect: 0, totalWrong: 0, maxStreak: st.streak || 0, bestSurvival: 0 };
    if (st.stats.maxStreak < st.streak) st.stats.maxStreak = st.streak;

    let fullHiragana = buildDeck(hiraganaRaw, 'h');
    let fullKatakana = buildDeck(katakanaRaw, 'k');

    fullHiragana.forEach(fc => {
        let existing = st.hiragana.find(c => c.id === fc.id);
        if (!existing) st.hiragana.push(fc);
        else {
            existing.nextReview = undefined;
            if (existing.mistakes === undefined) existing.mistakes = 0;
        }
    });
    fullKatakana.forEach(fc => {
        let existing = st.katakana.find(c => c.id === fc.id);
        if (!existing) st.katakana.push(fc);
        else {
            existing.nextReview = undefined;
            if (existing.mistakes === undefined) existing.mistakes = 0;
        }
    });
    return st;
}

let state = normalizeState(JSON.parse(localStorage.getItem('kanaState')));
function saveState() { localStorage.setItem('kanaState', JSON.stringify(state)); }

// --- FX: Частицы ---
let fxCanvas = document.getElementById('fx-canvas');
let fxCtx = fxCanvas.getContext('2d');
let particles = [];
let fxAnimating = false;

function fireConfetti() {
    fxCanvas.width = window.innerWidth;
    fxCanvas.height = window.innerHeight;
    let colors = ['#f0b95b', '#38bdf8', '#4ade80', '#f43f5e'];
    for(let i=0; i<90; i++) {
        particles.push({
            x: fxCanvas.width / 2,
            y: fxCanvas.height / 2,
            vx: (Math.random() - 0.5) * 14,
            vy: (Math.random() - 0.5) * 14 - 5,
            size: Math.random() * 4 + 3,
            life: 1.0,
            color: colors[Math.floor(Math.random() * colors.length)]
        });
    }
    if (!fxAnimating) {
        fxAnimating = true;
        drawFx();
    }
}

function drawFx() {
    fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    let alive = false;
    particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.28;
        p.life -= 0.016;
        if(p.life > 0) {
            alive = true;
            fxCtx.globalAlpha = p.life;
            fxCtx.fillStyle = p.color;
            fxCtx.beginPath();
            fxCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            fxCtx.fill();
        }
    });
    if(alive) {
        requestAnimationFrame(drawFx);
    } else {
        particles = [];
        fxAnimating = false;
        fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    }
}

function animateCard(cls) {
    const box = document.getElementById('flashcard-box');
    box.classList.remove('card-pop', 'card-shake');
    void box.offsetWidth;
    box.classList.add(cls);
}

let cardsPracticed = 0;
let currentCard = null;
let recentCards = []; 
let isAnimating = false;
let currentMode = 'classic'; // 'classic', 'draw', 'reverse', 'survival', 'builder', 'mistakes'
let isWordCard = false;

let survInterval = null;
let survLives = 3;
let survScore = 0;
let survTimeLeft = 4000;

// Builder state
let builderTargetTokens = [];
let builderBankTiles = []; // [{ text, used }]
let builderSelected = [];  // array of indices into builderBankTiles

// Звук ответа
let audioCtx = null;
function initAudio() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
}
function playSound(type) {
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') audioCtx.resume();
    
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    if (type === 'correct') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(580, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1160, audioCtx.currentTime + 0.1);
        gainNode.gain.setValueAtTime(0.22, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.18);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.18);
    } else {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(280, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(140, audioCtx.currentTime + 0.12);
        gainNode.gain.setValueAtTime(0.22, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.2);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.2);
    }
}

// Canvas рисование
const canvas = document.getElementById('draw-canvas');
const ctx = canvas.getContext('2d');
let drawing = false;

function initCanvasEvents() {
    function getPos(e) {
        let rect = canvas.getBoundingClientRect();
        let clientX = e.touches ? e.touches[0].clientX : e.clientX;
        let clientY = e.touches ? e.touches[0].clientY : e.clientY;
        return { x: clientX - rect.left, y: clientY - rect.top };
    }
    
    function startDraw(e) {
        e.preventDefault();
        drawing = true;
        let pos = getPos(e);
        ctx.beginPath();
        ctx.moveTo(pos.x, pos.y);
    }
    
    function draw(e) {
        e.preventDefault();
        if (!drawing) return;
        let pos = getPos(e);
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.strokeStyle = '#f0f4f8';
        ctx.lineTo(pos.x, pos.y);
        ctx.stroke();
    }
    
    function stopDraw(e) {
        e.preventDefault();
        drawing = false;
    }
    
    canvas.addEventListener('mousedown', startDraw);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDraw);
    canvas.addEventListener('mouseout', stopDraw);
    
    canvas.addEventListener('touchstart', startDraw, {passive: false});
    canvas.addEventListener('touchmove', draw, {passive: false});
    canvas.addEventListener('touchend', stopDraw, {passive: false});
}
initCanvasEvents();

function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function showDrawAnswer() {
    document.getElementById('card-char').innerText = currentCard.char;
    animateCard('card-pop');
    document.getElementById('draw-actions').style.display = 'none';
    document.getElementById('draw-eval').style.display = 'flex';
}

function evalDraw(isCorrect) {
    playSound(isCorrect ? 'correct' : 'incorrect');
    if (isCorrect) handleCorrect();
    else handleIncorrect();
}

// --- PRO Modal & Demo ---
let pendingProMode = null;

function openProModal(mode) {
    pendingProMode = mode || null;
    document.getElementById('pro-modal').style.display = 'flex';
}

function closeProModal(e) {
    if (e && e.target !== document.getElementById('pro-modal')) return;
    document.getElementById('pro-modal').style.display = 'none';
    pendingProMode = null;
}

function activateProDemo() {
    state.isPro = true;
    saveState();
    document.getElementById('pro-modal').style.display = 'none';
    fireConfetti();
    updateMainScreen();
    let modeToLaunch = pendingProMode;
    pendingProMode = null;
    if (modeToLaunch) {
        startTraining(modeToLaunch);
    }
}

function toggleProDemo(enabled) {
    state.isPro = enabled;
    saveState();
    if (enabled) fireConfetti();
    renderStats();
    updateMainScreen();
}

// --- Streak & Stats ---
function checkStreak() {
    let today = new Date().toDateString();
    if (state.lastTrainDate !== today) {
        let yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        if (state.lastTrainDate !== yesterday.toDateString() && state.lastTrainDate !== null) {
            state.streak = 0;
        }
        if (state.lastTrainDate !== today && state.cardsToday >= 20) {
            state.cardsToday = 0; 
        }
    }
}

function incrementStreak() {
    let today = new Date().toDateString();
    state.history = state.history || {};
    state.history[today] = (state.history[today] || 0) + 1;
    
    if (state.lastTrainDate !== today || state.cardsToday < 20) {
        state.cardsToday++;
        if (state.cardsToday === 20) {
            state.streak++;
            if (state.streak > state.stats.maxStreak) state.stats.maxStreak = state.streak;
            state.lastTrainDate = today;
            fireConfetti();
            tg.showAlert(`🔥 Отличная работа! Ваш стрик теперь: ${state.streak} дн.`);
        }
        saveState();
    } else {
        saveState();
    }
}

function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    if(id === 'main-screen') {
        clearInterval(survInterval);
        checkStreak();
        updateMainScreen();
    }
}

function switchAlpha(alpha) {
    state.currentAlphabet = alpha;
    recentCards = [];
    document.getElementById('tab-h').classList.toggle('active', alpha === 'hiragana');
    document.getElementById('tab-k').classList.toggle('active', alpha === 'katakana');
    saveState(); updateMainScreen();
}

function updateMainScreen() {
    const deck = state[state.currentAlphabet];
    const unlockedCount = state.unlockedRows[state.currentAlphabet];
    let availableCount = deck.filter(c => c.row <= unlockedCount).length;
    let mistakeCount = deck.filter(c => c.row <= unlockedCount && (c.mistakes || 0) > 0).length;
    
    document.getElementById('unlocked-count').innerText = unlockedCount;
    document.getElementById('due-count').innerText = availableCount;
    document.getElementById('streak-count').innerText = state.streak;
    document.getElementById('header-pro-pill').style.display = state.isPro ? 'inline-block' : 'none';
    
    document.querySelectorAll('[data-pro-badge]').forEach(el => {
        el.innerText = state.isPro ? 'PRO ✓' : 'PRO';
        el.classList.toggle('unlocked', state.isPro);
    });

    document.getElementById('mistakes-desc').innerText = mistakeCount > 0
        ? `Сложных: ${mistakeCount}`
        : 'Слабые места';
    
    let pct = Math.min(100, (state.cardsToday / 20) * 100);
    document.getElementById('streak-bar').style.width = pct + '%';

    let todayText = document.getElementById('streak-today');
    if (state.cardsToday >= 20) {
        todayText.innerText = "Цель на сегодня выполнена! ✨";
        todayText.classList.add('streak-done');
    } else {
        todayText.innerText = `Сегодня решено: ${state.cardsToday} / 20`;
        todayText.classList.remove('streak-done');
    }
    
    renderHeatmap();
}

function renderHeatmap() {
    const grid = document.getElementById('heatmap-grid');
    let html = '';
    state.history = state.history || {};
    
    for(let i = 29; i >= 0; i--) {
        let d = new Date();
        d.setDate(d.getDate() - i);
        let dStr = d.toDateString();
        let count = state.history[dStr] || 0;
        
        let heatClass = 'heat-0';
        if (count > 0 && count < 10) heatClass = 'heat-1';
        else if (count >= 10 && count < 20) heatClass = 'heat-2';
        else if (count >= 20) heatClass = 'heat-3';
        
        html += `<div class="heat-cell ${heatClass}"></div>`;
    }
    grid.innerHTML = html;
}

// --- Stats & Backup ---
function renderStats() {
    document.getElementById('pro-toggle').checked = !!state.isPro;
    document.getElementById('pro-status-label').innerText = state.isPro ? 'PRO активен ✨' : 'Бесплатный тариф';

    let total = (state.stats.totalCorrect || 0) + (state.stats.totalWrong || 0);
    let acc = total > 0 ? Math.round((state.stats.totalCorrect / total) * 100) : 0;
    document.getElementById('stat-accuracy').innerText = `${acc}%`;
    document.getElementById('stat-total-answers').innerText = `${total} ответов`;
    document.getElementById('stat-best-surv').innerText = state.stats.bestSurvival || 0;
    document.getElementById('stat-max-streak').innerText = `${Math.max(state.stats.maxStreak || 0, state.streak)} дн.`;

    const deck = state[state.currentAlphabet];
    const unlocked = state.unlockedRows[state.currentAlphabet];
    let mastered = deck.filter(c => c.level >= 2).length;
    document.getElementById('stat-mastered').innerText = `${mastered} / ${deck.length}`;
    document.getElementById('stat-mastered-sub').innerText = state.currentAlphabet === 'hiragana' ? 'хирагана (ур. 2+)' : 'катакана (ур. 2+)';
    document.getElementById('hardest-alpha-label').innerText = state.currentAlphabet === 'hiragana' ? 'Хирагана' : 'Катакана';

    let hardest = deck
        .filter(c => c.row <= unlocked && (c.mistakes || 0) > 0)
        .sort((a, b) => (b.mistakes || 0) - (a.mistakes || 0))
        .slice(0, 6);

    const hardestEl = document.getElementById('hardest-list');
    const practiceBtn = document.getElementById('practice-mistakes-btn');

    if (hardest.length === 0) {
        hardestEl.innerHTML = '<span class="muted">Ошибок пока нет — отличная точность!</span>';
        practiceBtn.style.display = 'none';
    } else {
        hardestEl.innerHTML = hardest.map(c =>
            `<div class="hard-chip"><b>${c.char}</b><span class="muted">${c.romaji}</span><span>×${c.mistakes}</span></div>`
        ).join('');
        practiceBtn.style.display = 'block';
    }
}

function encodeState(obj) {
    let json = JSON.stringify(obj);
    return btoa(unescape(encodeURIComponent(json)));
}

function decodeState(str) {
    let json = decodeURIComponent(escape(atob(str.trim())));
    return JSON.parse(json);
}

function exportProgress() {
    try {
        let code = encodeState(state);
        let ta = document.getElementById('backup-code');
        ta.value = code;
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(code).then(() => {
                tg.showAlert("Код сохранения скопирован в буфер обмена! Сохраните его в надежном месте.");
            }).catch(() => {
                ta.select();
                tg.showAlert("Код сгенерирован в поле ниже — выделите и скопируйте его.");
            });
        } else {
            ta.select();
            tg.showAlert("Код сгенерирован в поле ниже — выделите и скопируйте его.");
        }
    } catch (e) {
        tg.showAlert("Не удалось создать код сохранения.");
    }
}

function importProgress() {
    let code = document.getElementById('backup-code').value.trim();
    if (!code) {
        tg.showAlert("Вставьте код сохранения в текстовое поле.");
        return;
    }
    try {
        let parsed = decodeState(code);
        if (!parsed || !Array.isArray(parsed.hiragana) || !Array.isArray(parsed.katakana)) {
            throw new Error("Invalid format");
        }
        state = normalizeState(parsed);
        saveState();
        document.getElementById('backup-code').value = '';
        renderStats();
        updateMainScreen();
        fireConfetti();
        tg.showAlert("Прогресс успешно восстановлен!");
    } catch (e) {
        tg.showAlert("Неверный код сохранения. Проверьте, что строка скопирована полностью.");
    }
}

function renderTable() {
    const unlocked = state.unlockedRows[state.currentAlphabet];
    const deck = state[state.currentAlphabet];
    const grid = document.getElementById('kana-grid');
    document.getElementById('table-title').innerText = state.currentAlphabet === 'hiragana' ? 'Хирагана' : 'Катакана';
    
    let html = ''; let rowCount = 1;
    const raw = state.currentAlphabet === 'hiragana' ? hiraganaRaw : katakanaRaw;
    const prefix = state.currentAlphabet === 'hiragana' ? 'h' : 'k';
    
    raw.forEach((item, i) => {
        if(i > 0 && i % 5 === 0) rowCount++;
        if(item[0] === "-") {
            html += `<div></div>`;
        } else {
            let isLocked = rowCount > unlocked;
            let cardObj = deck.find(c => c.id === prefix + "_" + item[1]);
            let levelHTML = '<div class="card-level"></div>';
            
            if (!isLocked && cardObj && cardObj.level > 0) {
                let dots = "•".repeat(Math.min(cardObj.level, 3));
                let colorClass = cardObj.level >= 3 ? 'lvl-max' : (cardObj.level === 2 ? 'lvl-mid' : 'lvl-low');
                levelHTML = `<div class="card-level ${colorClass}">${dots}</div>`;
            }
            
            html += `<div class="kana-cell ${isLocked ? 'locked' : ''}">
                        <span class="char">${item[0]}</span>
                        <span class="romaji">${isLocked ? '🔒' : item[1]}</span>
                        ${levelHTML}
                     </div>`;
        }
    });
    grid.innerHTML = html;
}

let selectedTopic = 'Все';

function selectTopic(topic) {
    selectedTopic = topic;
    renderWords(false);
}

function renderWords(resetTopic = true) {
    if (resetTopic) selectedTopic = 'Все';
    const unlocked = state.unlockedRows[state.currentAlphabet];
    const vocab = state.currentAlphabet === 'hiragana' ? hiraganaVocab : katakanaVocab;
    const list = document.getElementById('words-list');
    const filtersEl = document.getElementById('topic-filters');
    const counterEl = document.getElementById('words-counter');
    
    document.getElementById('words-title').innerText = state.currentAlphabet === 'hiragana' ? 'Хирагана' : 'Катакана';
    
    let availableWords = vocab.filter(w => w.reqRow <= unlocked);
    counterEl.innerText = `${availableWords.length} / ${vocab.length}`;
    
    let topics = ['Все'];
    vocab.forEach(w => {
        if (!topics.includes(w.topic)) topics.push(w.topic);
    });
    
    let filtersHtml = '';
    topics.forEach(t => {
        let isActive = (t === selectedTopic) ? 'active' : '';
        filtersHtml += `<button class="topic-chip ${isActive}" onclick="selectTopic('${t}')">${t}</button>`;
    });
    filtersEl.innerHTML = filtersHtml;
    
    if (availableWords.length === 0) {
        list.innerHTML = '<p style="text-align:center; color:var(--muted); margin-top:24px;">Слова появятся здесь по мере открытия новых слогов.</p>';
        return;
    }
    
    let filtered = selectedTopic === 'Все'
        ? availableWords
        : availableWords.filter(w => w.topic === selectedTopic);
        
    if (filtered.length === 0) {
        list.innerHTML = '<p style="text-align:center; color:var(--muted); margin-top:24px;">В этой теме пока нет открытых слов — откройте больше рядов слогов.</p>';
        return;
    }
    
    let html = '';
    if (selectedTopic === 'Все') {
        let activeTopics = topics.slice(1);
        activeTopics.forEach(t => {
            let group = filtered.filter(w => w.topic === t);
            if (group.length > 0) {
                html += `<div class="topic-group-title">${t} (${group.length})</div>`;
                group.forEach(w => {
                    html += `<div class="word-item">
                                <div>
                                    <div class="word-jp">${w.word}</div>
                                    <div class="word-romaji">${w.romaji}</div>
                                </div>
                                <div class="word-ru">${w.ru}</div>
                             </div>`;
                });
            }
        });
    } else {
        filtered.forEach(w => {
            html += `<div class="word-item">
                        <div>
                            <div class="word-jp">${w.word}</div>
                            <div class="word-romaji">${w.romaji}</div>
                        </div>
                        <div class="word-ru">${w.ru}</div>
                     </div>`;
        });
    }
    list.innerHTML = html;
}

// --- Survival ---
function startSurvivalTimer() {
    clearInterval(survInterval);
    survTimeLeft = 4000;
    let bar = document.getElementById('surv-timer-bar');
    bar.style.width = '100%';
    
    let lastTime = Date.now();
    survInterval = setInterval(() => {
        let now = Date.now();
        let dt = now - lastTime;
        lastTime = now;
        survTimeLeft -= dt;
        
        let pct = Math.max(0, (survTimeLeft / 4000) * 100);
        bar.style.width = pct + '%';
        
        if (survTimeLeft <= 0) {
            clearInterval(survInterval);
            timeOutSurvival();
        }
    }, 50);
}

function updateSurvivalUI() {
    document.getElementById('surv-score').innerText = `Счет: ${survScore}`;
    document.getElementById('surv-lives').innerText = "❤️".repeat(survLives);
}

function timeOutSurvival() {
    if (isAnimating) return;
    isAnimating = true;
    playSound('incorrect');
    animateCard('card-shake');
    
    state.stats.totalWrong++;
    currentCard.mistakes = (currentCard.mistakes || 0) + 1;
    saveState();

    let correctAnswer = currentCard.romaji;
    let btns = document.getElementById('options-grid').getElementsByTagName('button');
    for(let b of btns) {
        if(b.innerText === correctAnswer) b.classList.add('correct');
    }
    
    setTimeout(() => { handleSurvivalMiss(); }, 800);
}

function handleSurvivalMiss() {
    survLives--;
    updateSurvivalUI();
    if (survLives <= 0) {
        if (survScore > (state.stats.bestSurvival || 0)) {
            state.stats.bestSurvival = survScore;
            saveState();
            fireConfetti();
        }
        tg.showAlert(`Игра окончена! Ваш счет: ${survScore} (Рекорд: ${state.stats.bestSurvival})`, function() {
            finishTraining();
        });
    } else {
        cardsPracticed++;
        showNextCard();
    }
}

// --- Word Builder Helpers ---
function splitWordIntoKana(word, deck) {
    let known = new Set(deck.map(c => c.char));
    let tokens = [];
    let i = 0;
    while (i < word.length) {
        if (i + 2 <= word.length && known.has(word.slice(i, i + 2))) {
            tokens.push(word.slice(i, i + 2));
            i += 2;
        } else {
            tokens.push(word[i]);
            i += 1;
        }
    }
    return tokens;
}

function setupBuilder(wordObj, deck, unlocked) {
    builderTargetTokens = splitWordIntoKana(wordObj.word, deck);
    builderSelected = [];

    let tiles = [...builderTargetTokens];
    let targetSize = Math.max(6, Math.min(8, builderTargetTokens.length + 3));
    let pool = deck.filter(c => c.row <= unlocked).map(c => c.char);
    if (pool.length < targetSize) pool = deck.map(c => c.char);

    let attempts = 0;
    while (tiles.length < targetSize && attempts < 100) {
        attempts++;
        let randChar = pool[Math.floor(Math.random() * pool.length)];
        if (!tiles.includes(randChar) || attempts > 40) {
            tiles.push(randChar);
        }
    }
    tiles.sort(() => Math.random() - 0.5);
    builderBankTiles = tiles.map(t => ({ text: t, used: false }));
    renderBuilderUI();
}

function renderBuilderUI() {
    const slotsEl = document.getElementById('builder-slots');
    const bankEl = document.getElementById('builder-bank');

    let slotsHtml = '';
    for (let i = 0; i < builderTargetTokens.length; i++) {
        if (i < builderSelected.length) {
            let tileIdx = builderSelected[i];
            slotsHtml += `<button class="slot-chip filled" onclick="removeBuilderSlot(${i})">${builderBankTiles[tileIdx].text}</button>`;
        } else {
            slotsHtml += `<div class="slot-chip"></div>`;
        }
    }
    slotsEl.innerHTML = slotsHtml;

    let bankHtml = '';
    builderBankTiles.forEach((tile, idx) => {
        bankHtml += `<button class="bank-tile ${tile.used ? 'used' : ''}" onclick="pickBuilderTile(${idx})">${tile.text}</button>`;
    });
    bankEl.innerHTML = bankHtml;
}

function pickBuilderTile(idx) {
    if (isAnimating) return;
    if (builderBankTiles[idx].used) return;
    if (builderSelected.length >= builderTargetTokens.length) return;
    builderBankTiles[idx].used = true;
    builderSelected.push(idx);
    renderBuilderUI();
}

function removeBuilderSlot(slotIdx) {
    if (isAnimating) return;
    let tileIdx = builderSelected[slotIdx];
    builderBankTiles[tileIdx].used = false;
    builderSelected.splice(slotIdx, 1);
    renderBuilderUI();
}

function clearBuilder() {
    if (isAnimating) return;
    builderSelected = [];
    builderBankTiles.forEach(t => t.used = false);
    renderBuilderUI();
}

function revealBuilderHint() {
    document.getElementById('card-translation').innerText = `${currentCard.topic} · ${currentCard.romaji}`;
    document.getElementById('builder-hint-btn').style.display = 'none';
}

function checkBuilderAnswer() {
    if (isAnimating) return;
    if (builderSelected.length === 0) return;

    isAnimating = true;
    let built = builderSelected.map(i => builderBankTiles[i].text).join('');
    let isCorrect = (built === currentCard.word);

    playSound(isCorrect ? 'correct' : 'incorrect');
    const slots = document.querySelectorAll('#builder-slots .slot-chip');
    slots.forEach(s => s.classList.add(isCorrect ? 'correct' : 'incorrect'));

    if (!isCorrect) animateCard('card-shake');

    setTimeout(() => {
        if (isCorrect) {
            handleCorrect();
        } else {
            tg.showAlert(`Ошибка. Правильно: ${currentCard.word} (${currentCard.romaji})`, function() {
                handleIncorrect();
            });
        }
    }, 420);
}

// --- Training Core ---
function startTraining(mode) {
    if ((mode === 'builder' || mode === 'mistakes') && !state.isPro) {
        openProModal(mode);
        return;
    }

    currentMode = mode;
    initAudio();
    checkStreak();
    
    let deck = state[state.currentAlphabet];
    let unlocked = state.unlockedRows[state.currentAlphabet];
    let vocab = state.currentAlphabet === 'hiragana' ? hiraganaVocab : katakanaVocab;
    let availableWords = vocab.filter(w => w.reqRow <= unlocked);
    
    if ((currentMode === 'reverse' || currentMode === 'builder') && availableWords.length === 0) {
        tg.showAlert("Сначала откройте больше слогов (2+ ряда), чтобы появились слова для этого режима.");
        return;
    }

    if (currentMode === 'mistakes') {
        let weakCards = deck.filter(c => c.row <= unlocked && (c.mistakes || 0) > 0);
        if (weakCards.length === 0) {
            tg.showAlert("Ошибок пока нет! Потренируйтесь в других режимах — сложные символы автоматически попадут сюда.");
            return;
        }
    }
    
    if (currentMode === 'survival') {
        survLives = 3;
        survScore = 0;
        updateSurvivalUI();
        document.getElementById('survival-header').style.display = 'block';
    } else {
        document.getElementById('survival-header').style.display = 'none';
    }
    
    cardsPracticed = 0;
    recentCards = [];
    showScreen('training-screen');
    showNextCard();
}

function showNextCard() {
    isAnimating = false;
    document.getElementById('session-progress').innerText = `Решено: ${cardsPracticed}`;
    
    let deck = state[state.currentAlphabet];
    let unlocked = state.unlockedRows[state.currentAlphabet];
    let unlockedCards = deck.filter(c => c.row <= unlocked);
    
    let vocab = state.currentAlphabet === 'hiragana' ? hiraganaVocab : katakanaVocab;
    let availableWords = vocab.filter(w => w.reqRow <= unlocked);
    
    const charEl = document.getElementById('card-char');
    charEl.classList.remove('word-prompt');
    document.getElementById('test-mode').style.display = 'none';
    document.getElementById('input-mode').style.display = 'none';
    document.getElementById('draw-mode').style.display = 'none';
    document.getElementById('builder-mode').style.display = 'none';
    document.getElementById('builder-hint-btn').style.display = 'none';
    document.getElementById('card-translation').innerText = '';
    
    // Check if mistakes mode is cleared
    if (currentMode === 'mistakes') {
        let weakCards = unlockedCards.filter(c => (c.mistakes || 0) > 0);
        if (weakCards.length === 0) {
            fireConfetti();
            tg.showAlert("Отлично! Все ошибки отработаны.", function() {
                finishTraining();
            });
            return;
        }
    }

    let useWord = false;
    if (currentMode === 'reverse' || currentMode === 'builder') {
        useWord = true;
    } else if (currentMode === 'classic') {
        useWord = (availableWords.length > 0 && Math.random() < 0.25);
    }
    
    isWordCard = useWord;
    animateCard('card-pop');
    
    if (useWord) {
        currentCard = availableWords[Math.floor(Math.random() * availableWords.length)];
        if (currentMode === 'reverse') {
            charEl.innerText = currentCard.ru;
            charEl.classList.add('word-prompt');
            document.getElementById('card-translation').innerText = currentCard.romaji;
            document.getElementById('test-mode').style.display = 'block';
            renderReverseOptions(currentCard, availableWords, vocab);
        } else if (currentMode === 'builder') {
            charEl.innerText = currentCard.ru;
            charEl.classList.add('word-prompt');
            document.getElementById('card-translation').innerText = currentCard.topic;
            document.getElementById('builder-hint-btn').style.display = 'inline-block';
            document.getElementById('builder-mode').style.display = 'block';
            setupBuilder(currentCard, deck, unlocked);
        } else {
            charEl.innerText = currentCard.word;
            document.getElementById('card-translation').innerText = currentCard.ru;
            document.getElementById('input-mode').style.display = 'block';
            let inputEl = document.getElementById('romaji-input');
            inputEl.value = '';
            inputEl.classList.remove('correct', 'incorrect');
            setTimeout(() => inputEl.focus(), 100);
        }
    } else {
        let poolCards = currentMode === 'mistakes'
            ? unlockedCards.filter(c => (c.mistakes || 0) > 0).sort((a, b) => (b.mistakes || 0) - (a.mistakes || 0))
            : unlockedCards;

        let maxBuffer = Math.max(0, Math.min(4, poolCards.length - 1));
        let availableCards = poolCards.filter(c => !recentCards.includes(c.id));
        if (availableCards.length === 0) availableCards = poolCards;
        
        if (currentMode === 'mistakes') {
            // Pick from top hardest available
            let topSlice = availableCards.slice(0, Math.min(3, availableCards.length));
            currentCard = topSlice[Math.floor(Math.random() * topSlice.length)];
        } else {
            currentCard = availableCards[Math.floor(Math.random() * availableCards.length)];
        }

        recentCards.push(currentCard.id);
        if (recentCards.length > maxBuffer) recentCards.shift();
        
        if (currentMode === 'draw') {
            charEl.innerText = currentCard.romaji;
            document.getElementById('card-translation').innerText = 'Нарисуйте символ';
            document.getElementById('draw-mode').style.display = 'block';
            document.getElementById('draw-actions').style.display = 'flex';
            document.getElementById('draw-eval').style.display = 'none';
            clearCanvas();
        } else {
            charEl.innerText = currentCard.char;
            if (currentMode === 'mistakes') {
                document.getElementById('card-translation').innerText = `Ошибок: ${currentCard.mistakes}`;
            }
            
            if(currentMode === 'survival' || currentCard.level < 2) {
                document.getElementById('test-mode').style.display = 'block';
                renderClassicOptions(currentCard, deck);
                if (currentMode === 'survival') startSurvivalTimer();
            } else {
                document.getElementById('input-mode').style.display = 'block';
                let inputEl = document.getElementById('romaji-input');
                inputEl.value = '';
                inputEl.classList.remove('correct', 'incorrect');
                setTimeout(() => inputEl.focus(), 100);
            }
        }
    }
}

function renderClassicOptions(correctCard, fullDeck) {
    let options = [correctCard.romaji];
    let availableOpts = fullDeck.filter(c => c.row <= state.unlockedRows[state.currentAlphabet]);
    
    while(options.length < 4 && options.length < availableOpts.length) {
        let rand = availableOpts[Math.floor(Math.random() * availableOpts.length)].romaji;
        if(!options.includes(rand)) options.push(rand);
    }
    options.sort(() => Math.random() - 0.5);
    
    let html = '';
    options.forEach(opt => { 
        html += `<button class="opt-btn" onclick="checkOptionAnswer('${opt}', this, '${correctCard.romaji}')">${opt}</button>`; 
    });
    document.getElementById('options-grid').innerHTML = html;
}

function renderReverseOptions(correctCard, availableWords, allVocab) {
    let options = [correctCard.word]; 
    let pool = availableWords.filter(w => w.word !== correctCard.word);
    pool.sort(() => Math.random() - 0.5);
    
    while(options.length < 4 && pool.length > 0) {
        options.push(pool.pop().word);
    }
    
    if (options.length < 4) {
        let fakePool = allVocab.filter(w => !options.includes(w.word));
        fakePool.sort(() => Math.random() - 0.5);
        while(options.length < 4 && fakePool.length > 0) {
            options.push(fakePool.pop().word);
        }
    }
    
    options.sort(() => Math.random() - 0.5);
    
    let html = '';
    options.forEach(opt => { 
        html += `<button class="opt-btn" style="font-size: 22px;" onclick="checkOptionAnswer('${opt}', this, '${correctCard.word}')">${opt}</button>`; 
    });
    document.getElementById('options-grid').innerHTML = html;
}

function checkOptionAnswer(selected, btnElement, correctAnswer) {
    if (isAnimating) return;
    isAnimating = true;
    
    if (currentMode === 'survival') {
        clearInterval(survInterval);
    }
    
    let isCorrect = (selected === correctAnswer);
    if(btnElement) btnElement.classList.add(isCorrect ? 'correct' : 'incorrect');
    playSound(isCorrect ? 'correct' : 'incorrect');
    
    if (!isCorrect) {
        animateCard('card-shake');
        let btns = document.getElementById('options-grid').getElementsByTagName('button');
        for(let b of btns) {
            if(b.innerText === correctAnswer) b.classList.add('correct');
        }
        setTimeout(() => {
            if (currentMode === 'survival') {
                state.stats.totalWrong++;
                currentCard.mistakes = (currentCard.mistakes || 0) + 1;
                saveState();
                handleSurvivalMiss();
            } else {
                handleIncorrect();
            }
        }, 800);
    } else {
        setTimeout(() => {
            if (currentMode === 'survival') {
                survScore++;
                state.stats.totalCorrect++;
                if (survScore > (state.stats.bestSurvival || 0)) {
                    state.stats.bestSurvival = survScore;
                }
                updateSurvivalUI();
                incrementStreak();
                cardsPracticed++;
                showNextCard();
            } else {
                handleCorrect();
            }
        }, 380);
    }
}

function checkInputAnswer() {
    if (isAnimating) return;
    
    let inputEl = document.getElementById('romaji-input');
    let input = inputEl.value.toLowerCase().replace(/\s/g, '');
    if (input === '') return;
    
    isAnimating = true;
    let correctAnswer = currentCard.romaji;
    let isCorrect = (input === correctAnswer);
    
    inputEl.classList.add(isCorrect ? 'correct' : 'incorrect');
    playSound(isCorrect ? 'correct' : 'incorrect');
    
    if (!isCorrect) animateCard('card-shake');
    
    setTimeout(() => {
        if(isCorrect) {
            handleCorrect();
        } else {
            tg.showAlert(`Ошибка. Правильный ответ: ${correctAnswer}`, function() {
                handleIncorrect();
            });
        }
    }, 380);
}

document.getElementById('romaji-input').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') checkInputAnswer();
});

function handleCorrect() {
    state.stats.totalCorrect = (state.stats.totalCorrect || 0) + 1;
    if (!isWordCard && currentMode !== 'reverse' && currentMode !== 'survival' && currentMode !== 'builder') {
        currentCard.level++;
        if (currentMode === 'mistakes') {
            currentCard.mistakes = Math.max(0, (currentCard.mistakes || 0) - 1);
        }
        checkRowUnlock();
    }
    saveState();
    cardsPracticed++;
    incrementStreak();
    showNextCard();
}

function handleIncorrect() {
    state.stats.totalWrong = (state.stats.totalWrong || 0) + 1;
    if (!isWordCard && currentMode !== 'reverse' && currentMode !== 'survival' && currentMode !== 'builder') {
        currentCard.level = 0;
        currentCard.mistakes = (currentCard.mistakes || 0) + 1;
    }
    saveState();
    cardsPracticed++;
    incrementStreak();
    showNextCard();
}

function checkRowUnlock() {
    let deck = state[state.currentAlphabet];
    let unlocked = state.unlockedRows[state.currentAlphabet];
    let rowCards = deck.filter(c => c.row === unlocked);
    if(rowCards.length === 0) return;
    
    let sum = rowCards.reduce((a, b) => a + b.level, 0);
    if(sum >= rowCards.length * 2) {
        let nextRowCards = deck.filter(c => c.row === unlocked + 1);
        if(nextRowCards.length > 0) {
            state.unlockedRows[state.currentAlphabet]++;
            fireConfetti();
            tg.showAlert(`Открыт новый ряд!`);
        }
    }
}

function finishTraining() { 
    clearInterval(survInterval);
    showScreen('main-screen'); 
}

checkStreak();
updateMainScreen();
