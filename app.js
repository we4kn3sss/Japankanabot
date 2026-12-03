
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
    { word: "あお", romaji: "ao", ru: "синий", reqRow: 1 },
    { word: "あか", romaji: "aka", ru: "красный", reqRow: 2 },
    { word: "いけ", romaji: "ike", ru: "пруд", reqRow: 2 },
    { word: "あき", romaji: "aki", ru: "осень", reqRow: 2 },
    { word: "かお", romaji: "kao", ru: "лицо", reqRow: 2 },
    { word: "すし", romaji: "sushi", ru: "суши", reqRow: 3 },
    { word: "さけ", romaji: "sake", ru: "сакэ/лосось", reqRow: 3 },
    { word: "うそ", romaji: "uso", ru: "ложь", reqRow: 3 },
    { word: "あせ", romaji: "ase", ru: "пот", reqRow: 3 },
    { word: "ちか", romaji: "chika", ru: "подвал", reqRow: 4 },
    { word: "くつ", romaji: "kutsu", ru: "обувь", reqRow: 4 },
    { word: "いぬ", romaji: "inu", ru: "собака", reqRow: 5 },
    { word: "ねこ", romaji: "neko", ru: "кошка", reqRow: 5 },
    { word: "なに", romaji: "nani", ru: "что", reqRow: 5 },
    { word: "はな", romaji: "hana", ru: "цветок", reqRow: 6 },
    { word: "ほし", romaji: "hoshi", ru: "звезда", reqRow: 6 },
    { word: "ふね", romaji: "fune", ru: "корабль", reqRow: 6 },
    { word: "あめ", romaji: "ame", ru: "дождь", reqRow: 7 },
    { word: "うみ", romaji: "umi", ru: "море", reqRow: 7 },
    { word: "むし", romaji: "mushi", ru: "насекомое", reqRow: 7 },
    { word: "ゆき", romaji: "yuki", ru: "снег", reqRow: 8 },
    { word: "ふゆ", romaji: "fuyu", ru: "зима", reqRow: 8 },
    { word: "とり", romaji: "tori", ru: "птица", reqRow: 9 },
    { word: "さくら", romaji: "sakura", ru: "сакура", reqRow: 9 },
    { word: "くるま", romaji: "kuruma", ru: "машина", reqRow: 9 },
    { word: "わたし", romaji: "watashi", ru: "я", reqRow: 10 },
    { word: "ほん", romaji: "hon", ru: "книга", reqRow: 11 },
    { word: "みかん", romaji: "mikan", ru: "мандарин", reqRow: 11 },
    { word: "かぎ", romaji: "kagi", ru: "ключ", reqRow: 12 },
    { word: "みず", romaji: "mizu", ru: "вода", reqRow: 13 },
    { word: "かぜ", romaji: "kaze", ru: "ветер", reqRow: 13 },
    { word: "かぞく", romaji: "kazoku", ru: "семья", reqRow: 13 },
    { word: "でんわ", romaji: "denwa", ru: "телефон", reqRow: 14 },
    { word: "まど", romaji: "mado", ru: "окно", reqRow: 14 },
    { word: "かばん", romaji: "kaban", ru: "сумка", reqRow: 15 },
    { word: "えんぴつ", romaji: "enpitsu", ru: "карандаш", reqRow: 16 },
    { word: "きょう", romaji: "kyou", ru: "сегодня", reqRow: 17 },
    { word: "しゃしん", romaji: "shashin", ru: "фото", reqRow: 18 },
    { word: "おちゃ", romaji: "ocha", ru: "чай", reqRow: 19 },
    { word: "ひゃく", romaji: "hyaku", ru: "сто", reqRow: 21 }
];

const katakanaVocab = [
    { word: "コア", romaji: "koa", ru: "ядро", reqRow: 2 },
    { word: "ケーキ", romaji: "keeki", ru: "торт", reqRow: 2 },
    { word: "キス", romaji: "kisu", ru: "поцелуй", reqRow: 3 },
    { word: "テスト", romaji: "tesuto", ru: "тест", reqRow: 4 },
    { word: "テキスト", romaji: "tekisuto", ru: "текст", reqRow: 4 },
    { word: "テニス", romaji: "tenisu", ru: "теннис", reqRow: 5 },
    { word: "ナイフ", romaji: "naifu", ru: "нож", reqRow: 6 },
    { word: "アニメ", romaji: "anime", ru: "аниме", reqRow: 7 },
    { word: "メモ", romaji: "memo", ru: "заметка", reqRow: 7 },
    { word: "カメラ", romaji: "kamera", ru: "камера", reqRow: 9 },
    { word: "ミルク", romaji: "miruku", ru: "молоко", reqRow: 9 },
    { word: "クラス", romaji: "kurasu", ru: "класс", reqRow: 9 },
    { word: "トイレ", romaji: "toire", ru: "туалет", reqRow: 9 },
    { word: "ワイン", romaji: "wain", ru: "вино", reqRow: 11 },
    { word: "チキン", romaji: "chikin", ru: "курица", reqRow: 11 },
    { word: "ゲーム", romaji: "geemu", ru: "игра", reqRow: 12 },
    { word: "デザイン", romaji: "dezain", ru: "дизайн", reqRow: 14 },
    { word: "ドア", romaji: "doa", ru: "дверь", reqRow: 14 },
    { word: "バス", romaji: "basu", ru: "автобус", reqRow: 15 },
    { word: "パン", romaji: "pan", ru: "хлеб", reqRow: 16 },
    { word: "パソコン", romaji: "pasokon", ru: "ПК", reqRow: 16 },
    { word: "ピアノ", romaji: "piano", ru: "пианино", reqRow: 16 },
    { word: "シャツ", romaji: "shatsu", ru: "рубашка", reqRow: 18 }
];

function buildDeck(raw, prefix) {
    let deck = [];
    let row = 1;
    raw.forEach((item, i) => {
        if(i > 0 && i % 5 === 0) row++;
        if(item[0] !== "-") {
            deck.push({ id: prefix + "_" + item[1], char: item[0], romaji: item[1], row: row, level: 0 });
        }
    });
    return deck;
}

let state = JSON.parse(localStorage.getItem('kanaState')) || {};
if (!state.hiragana) {
    state = {
        currentAlphabet: 'hiragana', unlockedRows: { hiragana: 1, katakana: 1 },
        hiragana: buildDeck(hiraganaRaw, 'h'), katakana: buildDeck(katakanaRaw, 'k'),
        streak: 0, lastTrainDate: null, cardsToday: 0, history: {}
    };
} else {
    if(state.streak === undefined) state.streak = 0;
    if(state.lastTrainDate === undefined) state.lastTrainDate = null;
    if(state.cardsToday === undefined) state.cardsToday = 0;
    if(state.history === undefined) state.history = {};
    
    let fullHiragana = buildDeck(hiraganaRaw, 'h');
    let fullKatakana = buildDeck(katakanaRaw, 'k');
    
    fullHiragana.forEach(fc => {
        let existing = state.hiragana.find(c => c.id === fc.id);
        if (!existing) state.hiragana.push(fc);
        else existing.nextReview = undefined;
    });
    fullKatakana.forEach(fc => {
        let existing = state.katakana.find(c => c.id === fc.id);
        if (!existing) state.katakana.push(fc);
        else existing.nextReview = undefined;
    });
}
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
let currentMode = 'classic';
let isWordCard = false;

let survInterval = null;
let survLives = 3;
let survScore = 0;
let survTimeLeft = 4000;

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
    
    document.getElementById('unlocked-count').innerText = unlockedCount;
    document.getElementById('due-count').innerText = availableCount;
    document.getElementById('streak-count').innerText = state.streak;
    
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

function renderWords() {
    const unlocked = state.unlockedRows[state.currentAlphabet];
    const vocab = state.currentAlphabet === 'hiragana' ? hiraganaVocab : katakanaVocab;
    const list = document.getElementById('words-list');
    document.getElementById('words-title').innerText = state.currentAlphabet === 'hiragana' ? 'Слова (Хирагана)' : 'Слова (Катакана)';
    
    let availableWords = vocab.filter(w => w.reqRow <= unlocked);
    if (availableWords.length === 0) {
        list.innerHTML = '<p style="text-align:center; color:var(--muted); margin-top:24px;">Слова появятся здесь по мере открытия новых слогов.</p>';
        return;
    }
    
    let html = '';
    availableWords.forEach(w => {
        html += `<div class="word-item">
                    <div>
                        <div class="word-jp">${w.word}</div>
                        <div class="word-romaji">${w.romaji}</div>
                    </div>
                    <div class="word-ru">${w.ru}</div>
                 </div>`;
    });
    list.innerHTML = html;
}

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
        tg.showAlert(`Игра окончена! Ваш счет: ${survScore}`, function() {
            finishTraining();
        });
    } else {
        cardsPracticed++;
        showNextCard();
    }
}

function startTraining(mode) {
    currentMode = mode;
    initAudio();
    checkStreak();
    
    let unlocked = state.unlockedRows[state.currentAlphabet];
    let vocab = state.currentAlphabet === 'hiragana' ? hiraganaVocab : katakanaVocab;
    let availableWords = vocab.filter(w => w.reqRow <= unlocked);
    
    if (currentMode === 'reverse' && availableWords.length === 0) {
        tg.showAlert("Сначала откройте больше слогов (2+ ряда), чтобы появились слова для этого режима.");
        return;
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
    
    document.getElementById('test-mode').style.display = 'none';
    document.getElementById('input-mode').style.display = 'none';
    document.getElementById('draw-mode').style.display = 'none';
    document.getElementById('card-translation').innerText = '';
    
    let useWord = false;
    if (currentMode === 'reverse') {
        useWord = true;
    } else if (currentMode === 'classic') {
        useWord = (availableWords.length > 0 && Math.random() < 0.25);
    }
    
    isWordCard = useWord;
    animateCard('card-pop');
    
    if (useWord) {
        currentCard = availableWords[Math.floor(Math.random() * availableWords.length)];
        if (currentMode === 'reverse') {
            document.getElementById('card-char').innerText = currentCard.ru;
            document.getElementById('card-translation').innerText = currentCard.romaji;
            document.getElementById('test-mode').style.display = 'block';
            renderReverseOptions(currentCard, availableWords, vocab);
        } else {
            document.getElementById('card-char').innerText = currentCard.word;
            document.getElementById('card-translation').innerText = currentCard.ru;
            document.getElementById('input-mode').style.display = 'block';
            let inputEl = document.getElementById('romaji-input');
            inputEl.value = '';
            inputEl.classList.remove('correct', 'incorrect');
            setTimeout(() => inputEl.focus(), 100);
        }
    } else {
        let maxBuffer = Math.max(0, Math.min(4, unlockedCards.length - 2));
        let availableCards = unlockedCards.filter(c => !recentCards.includes(c.id));
        if (availableCards.length === 0) availableCards = unlockedCards;
        
        currentCard = availableCards[Math.floor(Math.random() * availableCards.length)];
        recentCards.push(currentCard.id);
        if (recentCards.length > maxBuffer) recentCards.shift();
        
        if (currentMode === 'draw') {
            document.getElementById('card-char').innerText = currentCard.romaji;
            document.getElementById('card-translation').innerText = 'Нарисуйте символ';
            document.getElementById('draw-mode').style.display = 'block';
            document.getElementById('draw-actions').style.display = 'flex';
            document.getElementById('draw-eval').style.display = 'none';
            clearCanvas();
        } else {
            document.getElementById('card-char').innerText = currentCard.char;
            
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
            if (currentMode === 'survival') handleSurvivalMiss();
            else handleIncorrect();
        }, 800);
    } else {
        setTimeout(() => {
            if (currentMode === 'survival') {
                survScore++;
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
    if (!isWordCard && currentMode !== 'reverse' && currentMode !== 'survival') {
        currentCard.level++;
        checkRowUnlock();
        saveState();
    }
    cardsPracticed++;
    incrementStreak();
    showNextCard();
}

function handleIncorrect() {
    if (!isWordCard && currentMode !== 'reverse' && currentMode !== 'survival') {
        currentCard.level = 0;
        saveState();
    }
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
