let sure1 = []
let sure2 = []
let claim = false
let bug = false
let botIsThinking = false

let cubes = []
for (let i = 1; i <= 9; i++) {
    cubes.push(document.getElementById("cube" + i))
}

let fone = localStorage.getItem("color")
if (fone) document.body.className = fone

let r = document.getElementById("round")
let round = localStorage.getItem("round")

if (round === "easy") {
    r.textContent = "Легкий уровень"
} else if (round === "mid") {
    r.textContent = "Средний уровень"
} else if (round === "hard") {
    r.textContent = "Сложный уровень"
}

function op() {
    window.location.href = "toe.html"
}
function back() {
    window.location.href = "index.html"
}

function checkWinner(s1, s2) {
    const wins = [
        [1, 2, 3], [4, 5, 6], [7, 8, 9],
        [1, 4, 7], [2, 5, 8], [3, 6, 9],
        [1, 5, 9], [3, 5, 7]
    ]
    for (let win of wins) {
        if (win.every(n => s1.includes(n))) return 1
        if (win.every(n => s2.includes(n))) return 2
    }
    return 0
}

function check() {
    const winner = checkWinner(sure1, sure2)
    if (winner === 1) {
        r.textContent = "🎉 Вы победили!"
        r.style.color = "#4ade80"
        bug = true
        highlightWinner(sure1)
        return
    }
    if (winner === 2) {
        if (round === "hard") {
            r.textContent = "💀 Непобедимый бот выиграл!"
        } else if (round === "mid") {
            r.textContent = "🤖 Умный бот выиграл!"
        } else {
            r.textContent = "🤖 Бот выиграл!"
        }
        r.style.color = "#f87171"
        bug = true
        highlightWinner(sure2)
        return
    }
    if (sure1.length + sure2.length === 9) {
        r.textContent = "🤝 Ничья!"
        r.style.color = "#fbbf24"
        bug = true
        return
    }
}

function highlightWinner(moves) {
    const wins = [
        [1, 2, 3], [4, 5, 6], [7, 8, 9],
        [1, 4, 7], [2, 5, 8], [3, 6, 9],
        [1, 5, 9], [3, 5, 7]
    ]
    for (let win of wins) {
        if (win.every(n => moves.includes(n))) {
            win.forEach(n => {
                cubes[n - 1].style.background = "rgba(74, 222, 128, 0.3)"
                cubes[n - 1].style.borderColor = "#4ade80"
                cubes[n - 1].style.transform = "scale(1.1)"
            })
            break
        }
    }
}

function easyBot() {
    let empty = cubes.filter((c, i) => !sure1.includes(i + 1) && !sure2.includes(i + 1))
    if (empty.length === 0) return
    let cube = empty[Math.floor(Math.random() * empty.length)]
    return cubes.indexOf(cube)
}

function midBot() {
    if (Math.random() > 0.3) {
        let win = findWinningMove(sure2)
        if (win !== null) return win
        let block = findWinningMove(sure1)
        if (block !== null) return block
        if (!sure1.includes(5) && !sure2.includes(5)) {
            return 4
        }
        let corners = [0, 2, 6, 8].filter(i => !sure1.includes(i + 1) && !sure2.includes(i + 1))
        if (corners.length > 0) return corners[Math.floor(Math.random() * corners.length)]
    }
    return easyBot()
}

function hardBot() {
    let bestScore = -Infinity
    let bestMove = null
    for (let i = 0; i < 9; i++) {
        if (!sure1.includes(i + 1) && !sure2.includes(i + 1)) {
            sure2.push(i + 1)
            let score = minimax(false, -Infinity, Infinity, 0)
            sure2.pop()
            if (score > bestScore) {
                bestScore = score
                bestMove = i
            }
        }
    }
    return bestMove
}

function minimax(isMaximizing, alpha, beta, depth) {
    let winner = checkWinner(sure1, sure2)
    if (winner === 2) return 10 - depth
    if (winner === 1) return depth - 10
    if (sure1.length + sure2.length === 9) return 0
    if (isMaximizing) {
        let maxScore = -Infinity
        for (let i = 0; i < 9; i++) {
            if (!sure1.includes(i + 1) && !sure2.includes(i + 1)) {
                sure2.push(i + 1)
                let score = minimax(false, alpha, beta, depth + 1)
                sure2.pop()
                maxScore = Math.max(score, maxScore)
                alpha = Math.max(alpha, score)
                if (beta <= alpha) break
            }
        }
        return maxScore
    } else {
        let minScore = Infinity
        for (let i = 0; i < 9; i++) {
            if (!sure1.includes(i + 1) && !sure2.includes(i + 1)) {
                sure1.push(i + 1)
                let score = minimax(true, alpha, beta, depth + 1)
                sure1.pop()
                minScore = Math.min(score, minScore)
                beta = Math.min(beta, score)
                if (beta <= alpha) break
            }
        }
        return minScore
    }
}

function findWinningMove(arr) {
    const wins = [
        [1, 2, 3], [4, 5, 6], [7, 8, 9],
        [1, 4, 7], [2, 5, 8], [3, 6, 9],
        [1, 5, 9], [3, 5, 7]
    ]
    for (let win of wins) {
        let diff = win.filter(n => !arr.includes(n))
        if (diff.length === 1 && !sure1.includes(diff[0]) && !sure2.includes(diff[0])) return diff[0] - 1
    }
    return null
}

function botMove() {
    if (bug) return
    let empty = cubes.filter((c, i) => !sure1.includes(i + 1) && !sure2.includes(i + 1))
    if (empty.length === 0) {
        botIsThinking = false
        return
    }
    let moveIndex
    if (round === "easy") moveIndex = easyBot()
    else if (round === "mid") moveIndex = midBot()
    else if (round === "hard") moveIndex = hardBot()
    else moveIndex = easyBot()
    if (moveIndex === null || moveIndex === undefined) moveIndex = easyBot()
    let num = moveIndex + 1
    sure2.push(num)
    cubes[moveIndex].textContent = "○"
    cubes[moveIndex].style.color = "#60a5fa"
    claim = false
    cubes[moveIndex].style.animation = "none"
    setTimeout(() => cubes[moveIndex].style.animation = "fadeIn 0.3s ease", 10)
    check()
    botIsThinking = false
}

cubes.forEach((cube, i) => {
    cube.onclick = () => {
        if (cube.textContent || bug || botIsThinking) return
        let num = i + 1
        sure1.push(num)
        cube.textContent = "×"
        cube.style.color = "#f87171"
        claim = true
        cube.style.animation = "none"
        setTimeout(() => cube.style.animation = "fadeIn 0.3s ease", 10)
        check()
        if (!bug) {
            botIsThinking = true
            setTimeout(botMove, 400)
        }
    }
})

window.addEventListener('load', () => {
    cubes.forEach((cube, i) => cube.style.animationDelay = `${i * 0.05}s`)
})
