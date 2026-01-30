let boxes = document.querySelectorAll(".box");
let turn = "O";

let winnerPattern = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
];

let show = document.querySelector(".show");
let newGame = document.querySelector(".newGame");
let reset = document.querySelector(".reset");


let enabledBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
};


let disabledBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};


boxes.forEach(box => {
    box.addEventListener("click", () => { 
        if(turn === "O") {   
            box.innerText = "O";
            turn = "X";
        } else {
            box.innerText = "X";
            turn = "O";
        }
        box.disabled = true;
        checkWinner();
    });   
});


const checkWinner = () => {
    for (const pattern of winnerPattern) {
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if(pos1 !== "" && pos2 !== "" && pos3 !== "") {
            if(pos1 === pos2 && pos2 === pos3) {
                showWinner(pos1);
                return;
            }
        }
    }
};

const showWinner = (winner) => {
    show.innerText = `Congratulations, Winner is ${winner}`;
    show.classList.remove("hide");
    disabledBoxes();
};


const resetGame = () => {
    turn = "O";
    enabledBoxes();
    show.classList.add("hide");
};

newGame.addEventListener("click", resetGame);
reset.addEventListener("click", resetGame);
