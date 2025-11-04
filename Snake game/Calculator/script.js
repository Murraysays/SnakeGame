const displayBoard = document.querySelector("#display");
const ctx = displayBoard.getContext("2d");
const numbers = document.querySelectorAll("#num");
const boardWidth = displayBoard.width;
const boardHeight = displayBoard.height;
const fontColor = "white";

console.log(displayBoard.width);

// numbers.forEach(number => addEventListener("click", () => {
//     let displayNumber = number.textContent;
//     console.log(displayNumber);
//     ctx.font = "40px MV Boli";
//     ctx.fillStyle = fontColor;
//     ctx.fillText(displayNumber, 10, 50);
// }))
// numbers.forEach(number => addEventListener("click", () => {
//     let cellClicked = this.getAttribute("cellClicked")
//     console.log(cellClicked)
// }))

let num_9 = document.querySelector("#nine");
num_9.addEventListener("click", () => {
    let displayNumber = num_9.textContent;
    ctx.font = "40px MV Boli";
    ctx.fillStyle = fontColor;
    ctx.fillText(displayNumber, 10, 50);
});
