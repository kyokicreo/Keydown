let spaced = document.getElementById("space")
let oranged = document.getElementById("orange")
let purpled = document.getElementById("purple")
let oceand = document.getElementById("ocean")
let sunsetd = document.getElementById("sunset")
let easy = document.getElementById("easy")
let norm = document.getElementById("normal")
let result = document.getElementById("result")
let hard = document.getElementById("hard")
let play = localStorage.getItem("play")
let h1 = document.getElementById("big")
let h2 = document.getElementById("h2")
let zerod = document.getElementById("zero")

localStorage.setItem("round", "")
localStorage.setItem("time", "")
localStorage.setItem("color", "zero")

function resetAllColors() {
    spaced.style.background = "rgba(255, 255, 255, 0.1)"
    spaced.style.color = "whitesmoke"
    oranged.style.background = "rgba(255, 255, 255, 0.1)"
    oranged.style.color = "whitesmoke"
    zerod.style.background = "rgba(255, 255, 255, 0.1)"
    zerod.style.color = "whitesmoke"
    purpled.style.background = "rgba(255, 255, 255, 0.1)"
    purpled.style.color = "whitesmoke"
    oceand.style.background = "rgba(255, 255, 255, 0.1)"
    oceand.style.color = "whitesmoke"
    sunsetd.style.background = "rgba(255, 255, 255, 0.1)"
    sunsetd.style.color = "whitesmoke"
}

function space() {
    document.body.className = "blue"
    resetAllColors()
    spaced.style.background = "whitesmoke"
    spaced.style.color = "gray"
    localStorage.setItem("color", "blue")
}

function orange() {
    document.body.className = "orange"
    resetAllColors()
    oranged.style.background = "whitesmoke"
    oranged.style.color = "gray"
    localStorage.setItem("color", "orange")
}

function zero() {
    document.body.className = "zero"
    resetAllColors()
    zerod.style.background = "whitesmoke"
    zerod.style.color = "gray"
    localStorage.setItem("color", "zero")
}

function purple() {
    document.body.className = "purple"
    resetAllColors()
    purpled.style.background = "whitesmoke"
    purpled.style.color = "gray"
    localStorage.setItem("color", "purple")
}

function ocean() {
    document.body.className = "ocean"
    resetAllColors()
    oceand.style.background = "whitesmoke"
    oceand.style.color = "gray"
    localStorage.setItem("color", "ocean")
}

function sunset() {
    document.body.className = "sunset"
    resetAllColors()
    sunsetd.style.background = "whitesmoke"
    sunsetd.style.color = "gray"
    localStorage.setItem("color", "sunset")
}

function tri() {
    localStorage.setItem("round", "easy")
    easy.style.background = "whitesmoke"
    easy.style.color = "gray"
    norm.style.background = "rgba(255, 255, 255, 0.1)"
    norm.style.color = "whitesmoke"
    hard.style.background = "rgba(255, 255, 255, 0.1)"
    hard.style.color = "whitesmoke"
}

function six() {
    localStorage.setItem("round", "mid")
    norm.style.background = "whitesmoke"
    norm.style.color = "gray"
    easy.style.background = "rgba(255, 255, 255, 0.1)"
    easy.style.color = "whitesmoke"
    hard.style.background = "rgba(255, 255, 255, 0.1)"
    hard.style.color = "whitesmoke"
}

function twelw() {
    localStorage.setItem("round", "hard")
    hard.style.background = "whitesmoke"
    hard.style.color = "gray"
    norm.style.background = "rgba(255, 255, 255, 0.1)"
    norm.style.color = "whitesmoke"
    easy.style.background = "rgba(255, 255, 255, 0.1)"
    easy.style.color = "whitesmoke"
}

function start(){
    let sec = localStorage.getItem("round")
    if(sec === ""){
        result.textContent = "Выбери сложность"
        return
    }
    window.location.href = "toe.html"
}