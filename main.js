const grid = document.querySelector(".container")

for (let i = 0; i < 256; i++){
    const squareDiv = document.createElement("div")
    squareDiv.classList.add("square-div")
    grid.append(squareDiv)
}

const squareDivs = document.querySelectorAll(".square-div")

squareDivs.forEach(div => {
    div.addEventListener("mouseenter", getColor)
})
function getColor(e) {
    e.target.style.backgroundColor = "black"
}