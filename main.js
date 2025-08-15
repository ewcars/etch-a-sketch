const grid = document.querySelector(".container")
const gridBtn = document.querySelector(".grid-btn")

function getGrid(nr) {
    grid.innerHTML = ""

    const squareSize = 512 / nr

    for (let i = 0; i < nr * nr; i++){
        const squareDiv = document.createElement("div")
        squareDiv.classList.add("square-div")
        squareDiv.style.width = `${squareSize}px`
        squareDiv.style.height = `${squareSize}px`
        squareDiv.addEventListener("mouseenter", getColor)
        grid.append(squareDiv)
        }
    }



function getColor(e) {
    e.target.style.backgroundColor = "black"
}

gridBtn.addEventListener("click", newGrid)

function newGrid() {
    const userInput = prompt("Enter the number of squares per side: ")
    if (userInput > 0 && userInput < 101) {
        getGrid(userInput)
    }
}

getGrid(16);