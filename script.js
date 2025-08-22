// Select DOM elements
let boxes = document.querySelectorAll('.box');
let resetBtn = document.querySelector('#reset-btn');
let newGameBtn = document.querySelector('#new-btn');
let msgContainer = document.querySelector('.msg-container');
let msg = document.querySelector('#msg');

let isOTurn = true;

// All possible winning patterns
const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

// Reset the game board
const resetGame = () => {
    isOTurn = true;
    boxes.forEach(box => {
        box.innerText = "";
        box.style.pointerEvents = "auto"; 
        box.classList.remove("winner");  
    });
    msgContainer.classList.add("hide");
}

// Show winner message and highlight winning line
const showWinner = (winner, winningPattern) => {
    msg.innerText = `Congratulations!! Winner is ${winner}`;
    msgContainer.classList.remove('hide');

    if (winningPattern) {
        for (let idx of winningPattern) {
            boxes[idx].classList.add("winner");
        }
    }

    boxes.forEach(box => box.style.pointerEvents = "none");
}

// Show draw message
const showDraw = () => {
    msg.innerText = "It's a Draw!";
    msgContainer.classList.remove('hide');
    boxes.forEach(box => box.style.pointerEvents = "none");
}

// Check if someone won or if it's a draw
const checkWinner = () => {
    for (let pattern of winPatterns) {
        const [a,b,c] = pattern;
        if (
            boxes[a].innerText !== "" &&
            boxes[a].innerText === boxes[b].innerText &&
            boxes[a].innerText === boxes[c].innerText
        ) {
            showWinner(boxes[a].innerText, pattern);
            return true;
        }
    }

    // Check for draw
    if ([...boxes].every(box => box.innerText !== "")) {
        showDraw();
        return true;
    }

    return false;
}

// Handle click on each box with animation
boxes.forEach(box => {
    box.addEventListener('click', () => {
        box.innerText = isOTurn ? "O" : "X";
        box.style.pointerEvents = "none";

        // Add pop-in animation for X/O
        box.classList.add("animate");
        setTimeout(() => box.classList.remove("animate"), 300);

        isOTurn = !isOTurn;
        checkWinner();
    });
});

// Reset / New Game buttons
newGameBtn.addEventListener('click', resetGame);
resetBtn.addEventListener('click', resetGame);
