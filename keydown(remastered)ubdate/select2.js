let time = document.getElementById("time")
let count = 3
let img1 = document.getElementById("img1")
let img2 = document.getElementById("img2")
let h = document.getElementById("h")
img1.style.display = "none"
img2.style.display = "none"

let move = setInterval(() => {
    count --
    time.textContent = count
}, 1000);
setTimeout(() => {
    clearInterval(move)
    time.textContent = ""
    h.textContent = "Две печеньки!!!"
    img1.src = "images/cookie.jpg"
    img2.src = "images/cookie.jpg"
    img1.style.display = "flex"
    img2.style.display = "flex"
}, 3000);