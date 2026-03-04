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

let int = document.getElementById("int")
let fact = document.getElementById("fact")
let randomfact = Math.floor(Math.random() * facts.length)
fact.textContent = facts[randomfact]

let move1 = setInterval(() => {
    randomfact = Math.floor(Math.random() * facts.length)
    fact.textContent = facts[randomfact]
}, 3000);






function start() {
    let login = document.getElementById("login").value.trim()
    let resultat = document.getElementById("resultat")
    let get = localStorage.getItem("admin")
    if (login === "admin") {
        resultat.textContent = "Вы администратор"
        resultat.style.color = "green"

        localStorage.setItem("admin", "true")
        let body = document.body
        body.style.transition = "opacity 1s"
        body.style.opacity = "0"
        setTimeout(() => {
            let user = [
                { login: login }
            ]
            console.log(user)
            localStorage.setItem("user", JSON.stringify(user))
            localStorage.setItem("play", "type")
            window.location.href = "select3.html"
        }, 1000);
        return
    }
    if (login === "reset") {
        resultat.textContent = "Вы сбросили права администратора"
        resultat.style.color = "green"

        localStorage.setItem("admin", "reset")
        return


    }
    if (get === "reset") {
        localStorage.setItem("admin", "reset")
    }
    if(get === "true" && login){
        resultat.textContent = "Чтобы войти под другим именем сбросьте права администратора"
        return
    }
    if (get === "true") {
        let body = document.body
        body.style.transition = "opacity 1s"
        body.style.opacity = "0"
        
        setTimeout(() => {
            let user = [
                { login: login }
            ]
            console.log(user)
            localStorage.setItem("user", JSON.stringify(user))
            localStorage.setItem("play", "type")
            window.location.href = "select3.html"
            window.location.href = "select3.html"
            localStorage.setItem("admin", "true")
        }, 1000);
        return
    }

    if (!login) {
        resultat.textContent = "Друг, заполни поля пожалуйста"
        return
    }
    let body = document.body
    body.style.transition = "opacity 1s"
    body.style.opacity = "0"
setTimeout(() => {
    let user = [
        { login: login }
    ]
    console.log(user)
    localStorage.setItem("user", JSON.stringify(user))
    localStorage.setItem("play", "type")
    window.location.href = "select3.html"
}, 1000);
}

function toys() {
    window.location.href = "tictac.html"
}