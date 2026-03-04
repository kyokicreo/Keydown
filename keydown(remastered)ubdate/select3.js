let spaced = document.getElementById("space")
let oranged = document.getElementById("orange")
let easy = document.getElementById("easy")
let norm = document.getElementById("normal")
let result = document.getElementById("result")
let hard = document.getElementById("hard")
localStorage.setItem("game", "")
let play = localStorage.getItem("play")
let zerod = document.getElementById("zero")

function tri() {
    localStorage.setItem("game", "secret")
    easy.style.background = "whitesmoke"
    easy.style.color = "gray"
    norm.style.background = "rgba(255, 255, 255, 0.1)"
    norm.style.color = "whitesmoke"
    hard.style.background = "rgba(255, 255, 255, 0.1)"
    hard.style.color = "whitesmoke"
}

function six() {
    localStorage.setItem("game", "type")
    norm.style.background = "whitesmoke"
    norm.style.color = "gray"
    easy.style.background = "rgba(255, 255, 255, 0.1)"
    easy.style.color = "whitesmoke"
    hard.style.background = "rgba(255, 255, 255, 0.1)"
    hard.style.color = "whitesmoke"
}

function twelw() {
    localStorage.setItem("game", "tictactoe")
    hard.style.background = "whitesmoke"
    hard.style.color = "gray"
    norm.style.background = "rgba(255, 255, 255, 0.1)"
    norm.style.color = "whitesmoke"
    easy.style.background = "rgba(255, 255, 255, 0.1)"
    easy.style.color = "whitesmoke"
}

function start() {
    let selm = localStorage.getItem("game")
    let keydom = localStorage.getItem("keydom")
    let admin = localStorage.getItem("admin")

    if (selm === "type") {
        window.location.href = "select.html"
    }
    if (selm === "tictactoe") {
        window.location.href = "select1.html"
    }
    if (selm === "") {
        result.textContent = "Ввыбери игру"
        return
    }
    if (admin === "true" && selm === "secret") {
        window.location.href = "select2.html"
        return
    }
    if (selm === "secret" && keydom === "ok") {
        window.location.href = "select2.html"
        return
    }
    if (selm === "secret" && !keydom) {
        result.textContent = "У вас нет ключ карты"
        return
    }

}
