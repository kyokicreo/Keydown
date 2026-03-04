
let txt = []
let time = document.getElementById("time")
let fone = localStorage.getItem("color")
let fix = Number(localStorage.getItem("time"))
let mode = localStorage.getItem("mode")
document.body.className = fone
let body = document.body
let timer = fix
let correct = 0
let cursorVisible = true
let work = false
let bat = 0
let t = 0
let discorrect = 0
let bugs = fix * 1000 - 400
let fixat = fix * 1000 - 200
time.textContent = fix
if (mode === "easy") {
    txt = [
        'а', 'б', 'в', 'г', 'д', 'е', 'ж', 'з', 'и', 'й',
        'к', 'л', 'м', 'н', 'о', 'п', 'р', 'с', 'т', 'у',
        'ф', 'х', 'ц', 'ч', 'ш', 'щ', 'ъ', 'ы', 'ь', 'э', 'ю', 'я'
    ]
}
if (mode === "mid") {
    txt = [
        "дом", "река", "гора", "лес", "поле", "ветер", "ночь", "день", "снег", "дождь",
        "трава", "песок", "камень", "огонь", "вода", "земля", "небо", "туман", "солнце", "луна",
        "звук", "свет", "тень", "путь", "шаг", "след", "лист", "ветка", "корень", "плод",
        "рыба", "птица", "зверь", "конь", "волк", "лиса", "заяц", "мышь", "кот", "собака",
        "рука", "нога", "глаз", "ухо", "нос", "рот", "палец", "шея", "спина", "лицо",
        "город", "село", "улица", "двор", "окно", "дверь", "крыша", "стена", "полка", "мост",
        "стол", "стул", "лампа", "часы", "книга", "ручка", "тетрадь", "экран", "клавиатура", "мышь",
        "провод", "сеть", "сайт", "код", "баг", "логика", "файл", "папка", "строка", "число",
        "цифра", "массив", "объект", "функция", "цикл", "кнопка", "форма", "цвет", "фон", "серый",
        "черный", "белый", "красный", "синий", "зеленый", "желтый", "фиолетовый", "розовый", "голубой",
        "тепло", "холод", "мороз", "жара", "сырой", "сухой", "тихий", "громкий", "быстрый", "медленный",
        "умный", "глупый", "хитрый", "добрый", "злой", "строгий", "мягкий", "жесткий", "легкий", "тяжелый",
        "радость", "грусть", "страх", "смех", "слезы", "мысль", "идея", "план", "цель", "мечта",
        "шанс", "выбор", "пауза", "старт", "финиш", "игра", "раунд", "ход", "победа", "проигрыш",
        "крест", "нолик", "клетка", "линия", "ряд", "угол", "центр", "край", "время", "секунда",
        "минута", "час", "сутки", "неделя", "месяц", "год", "утро", "вечер", "день", "завтра",
        "вчера", "сегодня", "потом", "шум", "эхо", "ритм", "тон", "голос", "звук",
        "память", "разум", "вера", "сомнение", "ответ", "вопрос", "ключ", "замок", "дорога", "мост",
        "песчинка", "капля", "облако", "тропа", "пещера", "пруд", "озеро", "пик", "долина", "ущелье",
        "корабль", "лодка", "море", "океан", "пляж", "берег", "пещера", "скала", "дуб", "сосна",
        "яблоня", "груша", "слива", "виноград", "ягода", "цветок", "травинка", "листок", "почка", "корень"
    ]
}
if (mode === "hard") {
    txt = [
        "код готов",
        "баг найден",
        "лог чист",
        "файл цел",
        "скрипт жив",
        "сервер жив",
        "цикл идет",
        "массив готов",
        "код жив",
        "запрос ушел",
        "ответ приш",
        "кнопка ждет",
        "форма есть",
        "цвет выбран",
        "шрифт задан",
        "сайт жив",
        "код чист",
        "данные есть",
        "сеть жива",
        "игра идет"
    ]
}
let facts = [
    "Пальцы в деле, мозг отдыхает",
    "Ошибки — это фишка",
    "Тренажер видит всё",
    "Скорость важнее смысла",
    "Быстрее кофе, медленнее мысли",
    "Опечатки — искусство",
    "Клавиши плачут",
    "Тренажер строг, но справедлив",
    "Каждое нажатие — маленькая победа",
    "Пальцы любят движение",
    "Смешно, когда медленно",
    "Ошибка? Смешно!",
    "Печатай как супергерой",
    "Мозг на паузе",
    "Скорость = сила",
    "Кофе + тренажер = идеал",
    "Опечатка украшает текст",
    "Сарказм повышает WPM",
    "Пальцы танцуют по клавишам",
    "Тренажер — твой тайный критик",
    "Каждая ошибка — драма",
    "Скорость важнее точности",
    "Печатный фитнес для рук",
    "Ошибки улучшают юмор",
    "Быстро и весело — лучше",
    "Пальцы вперед, мозг назад",
    "Тренажер знает твои тайны",
    "Скорость выше здравого смысла",
    "Ошибка? Смешнее, чем успех",
    "Клавиатура любит сарказм",
    "Тренажер — мини-босс",
    "Пальцы быстрее мысли",
    "Мозг делает селфи",
    "Печатный марафон начался",
    "Ошибки делают тебя круче",
    "Скорость повышает настроение",
    "Каждое упражнение — праздник",
    "Тренажер никогда не спит",
    "Быстро — значит смешно",
    "Скорость = стиль",
    "Пальцы в ударе, мозг в отпуске",
    "Ошибка — это бонус",
    "Тренажер видит твою жизнь",
    "Сарказм + печать = суперсила",
    "Печатай с юмором",
    "Ошибки делают текст живым",
    "Пальцы любят сарказм",
    "Скорость = маленькая победа",
    "Тренажер — лучший друг пальцев",
    "Опечатка = улыбка",
    "Печатный мем в действии",
    "Каждое слово — маленький трюк"
]






let inp = ""
let result = document.getElementById("result")
let int = document.getElementById("int")
let key1 = document.getElementById("key1")
let key2 = document.getElementById("key2")
let key3 = document.getElementById("key3")
let key4 = document.getElementById("key4")
let key5 = document.getElementById("key5")
let key6 = document.getElementById("key6")
let key7 = document.getElementById("key7")
let key8 = document.getElementById("key8")
let key9 = document.getElementById("key9")
let key10 = document.getElementById("key10")
let key11 = document.getElementById("key11")
let key12 = document.getElementById("key12")
let key13 = document.getElementById("key13")
let key14 = document.getElementById("key14")
let key15 = document.getElementById("key15")
let key16 = document.getElementById("key16")
let key17 = document.getElementById("key17")
let key18 = document.getElementById("key18")
let key19 = document.getElementById("key19")
let key20 = document.getElementById("key20")
let key21 = document.getElementById("key21")
let key22 = document.getElementById("key22")
let key23 = document.getElementById("key23")
let key24 = document.getElementById("key24")
let key25 = document.getElementById("key25")
let key26 = document.getElementById("key26")
let key27 = document.getElementById("key27")
let key28 = document.getElementById("key28")
let key29 = document.getElementById("key29")
let key30 = document.getElementById("key30")
let key31 = document.getElementById("key31")
let key32 = document.getElementById("key32")

let bats = document.getElementById("bats")
let fact = document.getElementById("fact")
let next = document.getElementById("next")
let inpat = document.getElementById("inpat")
let fac = document.getElementById("factor")
let keys = [
    key1, key2, key3, key4, key5, key6, key7, key8,
    key9, key10, key11, key12, key13, key14, key15, key16,
    key17, key18, key19, key20, key21, key22, key23, key24,
    key25, key26, key27, key28, key29, key30, key31, key32
]
let randomfact = Math.floor(Math.random() * facts.length)
let randomWord = Math.floor(Math.random() * txt.length)
let NextrandomWord = Math.floor(Math.random() * txt.length)
fact.textContent = facts[randomfact]
result.textContent = txt[randomWord]
next.textContent = txt[NextrandomWord]
let letters = [
    'а', 'б', 'в', 'г', 'д', 'е', 'ж', 'з', 'и', 'й',
    'к', 'л', 'м', 'н', 'о', 'п', 'р', 'с', 'т', 'у',
    'ф', 'х', 'ц', 'ч', 'ш', 'щ', 'ъ', 'ы', 'ь', 'э', 'ю', 'я'
]

let al = [
    "a", "b", "c", "d", "e", "f", "g", "h", "i", "j",
    "k", "l", "m", "n", "o", "p", "q", "r", "s", "t",
    "u", "v", "w", "x", "y", "z"
]

let lett = [
    'А', 'Б', 'В', 'Г', 'Д', 'Е', 'Ж', 'З', 'И', 'Й',
    'К', 'Л', 'М', 'Н', 'О', 'П', 'Р', 'С', 'Т', 'У',
    'Ф', 'Х', 'Ц', 'Ч', 'Ш', 'Щ', 'Ъ', 'Ы', 'Ь', 'Э', 'Ю', 'Я'
]

let all = [
    "A", "B", "C", "D", "E", "F", "G", "H", "I", "J",
    "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T",
    "U", "V", "W", "X", "Y", "Z"
]

let move = setInterval(() => {
    timer--
    time.textContent = timer
}, 1000);
setTimeout(() => {
    clearInterval(move)
    let savedUser = JSON.parse(localStorage.getItem("user"))
    result.style.color = "white"
    result.style.fontSize = "64px"

    result.style.fontSize = "32px"
    result.style.paddingTop = "30px"
    next.textContent = ""
    inpat.textContent = ""
    inpat.style.display = "none"
    result.textContent = "Привет" + " " + `${savedUser[0].login}.` + "Количество правильных ответов" + ":" + " " + correct + ". " + "Количество неправильных ответов" + ":" + " " + discorrect
    time.textContent = ""
    document.getElementById("boxkey").style.display = "none"
    let img = document.getElementById("img")
    let maks = correct - discorrect
    if (fix === 30) {
        if (mode === "easy") {
            if (maks < 20) {
                time.textContent = "Друг мой, ты явно новичок, тренируйся больше"
                img.src = "images/lev_aleks_iz_madagaskara_foto_14.webp"
                img.style.width = "800px"
                img.style.width = "400px"
                img.style.borderRadius = "10%"
            }
            if (maks >= 20) {
                time.textContent = "Друг мой, ты заслужил печеньку. Ведь ты на шаг ближе к победе!"
                img.src = "images/cookie.jpg"
                img.style.borderRadius = "10%"
            }
        }
        if (mode === "mid") {
            if (maks < 4) {
                time.textContent = "Друг мой, новичок, отправляйся на легкий уровень"
                img.src = "images/lev_aleks_iz_madagaskara_foto_14.webp"
                img.style.width = "800px"
                img.style.width = "400px"
                img.style.borderRadius = "10%"
            }
            if (4 <= maks && maks < 10) {
                time.textContent = "Друг мой, ты справляешься. Но все равно печеньку не заслужил"
                img.src = "images/lev_aleks_iz_madagaskara_foto_14.webp"
                img.style.width = "800px"
                img.style.width = "400px"
                img.style.borderRadius = "10%"
            }
            if (maks >= 10) {
                time.textContent = "Друг мой, ты очень хорошо подрудился, получи эту печеньку"
                img.src = "images/cookie.jpg"
                img.style.borderRadius = "10%"
            }
        }
        if (mode === "hard") {
            if (maks < 2) {
                time.textContent = "Друг мой, ты новичок, иди на легкий уровень"
                img.src = "images/lev_aleks_iz_madagaskara_foto_14.webp"
                img.style.width = "800px"
                img.style.width = "400px"
                img.style.borderRadius = "10%"
            }
            if (2 <= maks && maks < 8) {
                time.textContent = "Друг мой, ты скоро получишь ключ карту для секретной игры!, только не сдавайся. Нужно только время"
                img.src = "images/e727453b849509e81c1eea824d4d4.jpeg"
                img.style.width = "800px"
                img.style.width = "400px"
                img.style.borderRadius = "10%"
            }
            if (8 <= maks) {
                time.textContent = "Друг мой, ты получил ключ карту для секретной игры"
                img.src = "images/2905829.png"
                img.style.borderRadius = "10%"
                localStorage.setItem("keydom", "ok")
            }
        }
    }
    if (fix === 60) {
        if (mode === "easy") {
            if (maks < 40) {
                time.textContent = "Друг мой, ты явно новичок, тренируйся больше"
                img.src = "images/lev_aleks_iz_madagaskara_foto_14.webp"
                img.style.width = "800px"
                img.style.width = "400px"
                img.style.borderRadius = "10%"
            }
            if (maks >= 40) {
                time.textContent = "Друг мой, ты заслужил печеньку. Ведь ты на шаг ближе к победе!"
                img.src = "images/cookie.jpg"
                img.style.borderRadius = "10%"
            }
        }
        if (mode === "mid") {
            if (maks < 10) {
                time.textContent = "Друг мой, новичок, отправляйся на легкий уровень"
                img.src = "images/lev_aleks_iz_madagaskara_foto_14.webp"
                img.style.width = "800px"
                img.style.width = "400px"
                img.style.borderRadius = "10%"
            }
            if (10 <= maks && maks < 18) {
                time.textContent = "Друг мой, ты справляешься. Но все равно печеньку не заслужил"
                img.src = "images/lev_aleks_iz_madagaskara_foto_14.webp"
                img.style.width = "800px"
                img.style.width = "400px"
                img.style.borderRadius = "10%"
            }
            if (maks >= 18) {
                time.textContent = "Друг мой, ты очень хорошо подрудился, получи эту печеньку"
                img.src = "images/cookie.jpg"
                img.style.borderRadius = "10%"
            }
        }
        if (mode === "hard") {
            if (maks < 4) {
                time.textContent = "Друг мой, ты новичок, иди на легкий уровень"
                img.src = "images/lev_aleks_iz_madagaskara_foto_14.webp"
                img.style.width = "800px"
                img.style.width = "400px"
                img.style.borderRadius = "10%"
            }
            if (4 <= maks && maks < 10) {
                time.textContent = "Друг мой, ты скоро получишь ключ карту для секретной игры!, только не сдавайся. Нужно только время"
                img.src = "images/e727453b849509e81c1eea824d4d4.jpeg"
                img.style.width = "800px"
                img.style.width = "400px"
                img.style.borderRadius = "10%"
            }
            if (10 <= maks) {
                time.textContent = "Друг мой, ты получил ключ карту для секретной игры"
                img.src = "images/2905829.png"
                img.style.borderRadius = "10%"
                localStorage.setItem("keydom", "ok")
            }
        }
    }
    if (fix === 120) {
        if (mode === "easy") {
            if (maks < 60) {
                time.textContent = "Друг мой, ты явно новичок, тренируйся больше"
                img.src = "images/lev_aleks_iz_madagaskara_foto_14.webp"
                img.style.width = "800px"
                img.style.width = "400px"
                img.style.borderRadius = "10%"
            }
            if (maks >= 60) {
                time.textContent = "Друг мой, ты заслужил печеньку. Ведь ты на шаг ближе к победе!"
                img.src = "images/cookie.jpg"
                img.style.borderRadius = "10%"
            }
        }
        if (mode === "mid") {
            if (maks < 14) {
                time.textContent = "Друг мой, новичок, отправляйся на легкий уровень"
                img.src = "images/lev_aleks_iz_madagaskara_foto_14.webp"
                img.style.width = "800px"
                img.style.width = "400px"
                img.style.borderRadius = "10%"
            }
            if (14 <= maks && maks < 25) {
                time.textContent = "Друг мой, ты справляешься. Но все равно печеньку не заслужил"
                img.src = "images/lev_aleks_iz_madagaskara_foto_14.webp"
                img.style.width = "800px"
                img.style.width = "400px"
                img.style.borderRadius = "10%"
            }
            if (maks >= 25) {
                time.textContent = "Друг мой, ты очень хорошо подрудился, получи эту печеньку"
                img.src = "images/cookie.jpg"
                img.style.borderRadius = "10%"
            }
        }
        if (mode === "hard") {
            if (maks < 6) {
                time.textContent = "Друг мой, ты новичок, иди на легкий уровень"
                img.src = "images/lev_aleks_iz_madagaskara_foto_14.webp"
                img.style.width = "800px"
                img.style.width = "400px"
                img.style.borderRadius = "10%"
            }
            if (6 <= maks && maks < 14) {
                time.textContent = "Друг мой, ты скоро получишь ключ карту для секретной игры!, только не сдавайся. Нужно только время"
                img.src = "images/e727453b849509e81c1eea824d4d4.jpeg"
                img.style.width = "800px"
                img.style.width = "400px"
                img.style.borderRadius = "10%"
            }
            if (14 <= maks) {
                time.textContent = "Друг мой, ты получил ключ карту для секретной игры"
                img.src = "images/2905829.png"
                img.style.borderRadius = "10%"
                localStorage.setItem("keydom", "ok")
            }
        }
    }



    return
}, fixat);











let move1 = setInterval(() => {
    randomfact = Math.floor(Math.random() * facts.length)
    fact.textContent = facts[randomfact]
}, 3000);
setTimeout(() => {
    clearInterval(move1)
    fact.textContent = ""
    int.textContent = ""
    fac.style.display = "none"
    fac.style.width = "0px"
    fac.style.height = "0px"
}, fixat);

setTimeout(() => {
    work = true
}, bugs);

document.addEventListener("keydown", function (event) {
    if (work) return
    keys.forEach((k, i) => {
        if (event.key === letters[i]) {
            k.style.background = "green"
        }
    })
    keys.forEach((k, i) => {
        if (event.key === al[i]) {
            k.style.background = "red"
        }
    })
    keys.forEach((k, i) => {
        if (event.key === all[i]) {
            k.style.background = "red"
        }
    })
    keys.forEach((k, i) => {
        if (event.key === lett[i]) {
            k.style.background = "red"
        }
    })

    if (event.key === "Backspace") {
        inp = inp.slice(0, -1)
        renderInput()
        return
    }
    if (event.key === "0") {
        inp = ""
        renderInput()
        return
    }
    if (event.key.length === 1 || event.key === " ") {
        inp += event.key
        renderInput()
    }
    if (inp.length === txt[randomWord].length) {
        if (inp === txt[randomWord]) {
            bat += 15

            result.style.color = "green"

            setTimeout(() => {
                inp = ""
                randomWord = NextrandomWord
                result.textContent = txt[randomWord]
                result.style.color = "white"
                NextrandomWord = Math.floor(Math.random() * txt.length)
                next.textContent = txt[NextrandomWord]
                inpat.textContent = ""
                inp = ""
            }, 200);
            correct++
        }
        else {
            result.style.color = "red"
            t += 15

            setTimeout(() => {
                inp = ""
                randomWord = NextrandomWord
                result.textContent = txt[randomWord]
                result.style.color = "white"
                NextrandomWord = Math.floor(Math.random() * txt.length)
                next.textContent = txt[NextrandomWord]
                inpat.textContent = ""
                inp = ""
            }, 200);
            discorrect++
        }


    }
})

document.addEventListener("keyup", function (event) {
    if (work) return
    keys.forEach((k, i) => {
        if (event.key === letters[i]) {
            k.style.background = "rgba(255, 255, 255, 0.2)"
        }
    })
    keys.forEach((k, i) => {
        if (event.key === al[i]) {
            k.style.background = "rgba(255, 255, 255, 0.2)"
        }
    })
    keys.forEach((k, i) => {
        if (event.key === all[i]) {
            k.style.background = "rgba(255, 255, 255, 0.2)"
        }
    })
    keys.forEach((k, i) => {
        if (event.key === lett[i]) {
            k.style.background = "rgba(255, 255, 255, 0.2)"
        }
    })
})

function reset() {
    window.location.href = "keydown.html"
}

function renderInput() {
    inpat.textContent = inp + (cursorVisible ? "|" : "")
}
