const grid = document.querySelector(".container")
const gridBtn = document.querySelector(".grid-btn")
const rgbBtn = document.querySelector(".rgb-btn")
const blackBtn = document.querySelector(".black-btn")
let currentMode = "black"

function getGrid(nr) {
    grid.innerHTML = ""

    const squareSize = 512 / nr

    for (let i = 0; i < nr * nr; i++){
        const squareDiv = document.createElement("div")
        squareDiv.classList.add("square-div")
        squareDiv.style.width = `${squareSize}px`
        squareDiv.style.height = `${squareSize}px`

        squareDiv.addEventListener("mouseenter", applyColor)
        
        grid.append(squareDiv)
        }
    }

function applyColor(e){
    if (currentMode == "black"){
        e.target.style.backgroundColor = "black"
    } else {
        if (e.target.classList.contains("colored")){
            return
        } else {
            const r = Math.floor(Math.random() * 256) + 1
            const g = Math.floor(Math.random() * 256) + 1
            const b = Math.floor(Math.random() * 256) + 1

            e.target.style.backgroundColor = `rgb(${r},${g},${b})`
            e.target.classList.add("colored")
        }

    }
}

gridBtn.addEventListener("click", newGrid)

rgbBtn.addEventListener("click", function(){
    currentMode = "rgb"
})

blackBtn.addEventListener("click", function(){
    currentMode = "black"
})

function newGrid() {
    const userInput = prompt("Enter the number of squares per side (1-100): ")
    if (userInput > 0 && userInput < 101) {
        getGrid(userInput)
    } else {
        alert("Enter a number between 1 and 100!!!")
    }
}

getGrid(16);