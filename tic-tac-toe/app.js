 // Winning Pattern: Cases when a player can win.
// In tic tac toe, winning patterns are:
// 0, 1, 2
// 3, 4, 5
// 6, 7, 8
// 0, 3, 6
// 1, 4, 7
// 2, 5, 8
// 0, 4, 8
// 2, 4, 6

// Select Player Option
const playerSelectContainer = document.querySelector(
    ".container--select-player"
);
const playerOButton = document.querySelector("#player-o");
const playerXButton = document.querySelector("#player-x");

// Start Game
const startGameContainer = document.querySelector(".container--start-game");

// Game
const gameContainer = document.querySelector(".container--game");
const gameHeading = document.querySelector(".game__heading");
const boxes = document.querySelectorAll(".box");
const turnMsg = document.querySelector("#turn-msg");
const resetBtn = document.querySelector("#reset-btn");

const msg = document.querySelector("#msg");
const newGameBtn = document.querySelector("#new-btn");

// In tic tac toe, we have alternate turns for each player.
// So, we have to keep a track of whose turn is next.
// Here, we have used a var 'isOTurn' to do this.
let isOTurn = true;

let oStartsFirst = true;
// To keep a track of which player starts the game.

const updateTurnDisplay = () => {
    turnMsg.innerText = `Turn: ${isOTurn ? "O" : "X"}`;
};

const startGame = () => {
    updateTurnDisplay();
    playerSelectContainer.classList.add("hide");
    startGameContainer.classList.remove("hide");
    animateFor800ms(startGameContainer);

    setTimeout(() => {
        startGameContainer.classList.add("hide");
        gameContainer.classList.remove("hide");
        animateFor800ms(gameContainer);
    }, 1500);
};

playerOButton.addEventListener("click", () => {
    oStartsFirst = true;
    isOTurn = true;
    startGame();
});

playerXButton.addEventListener("click", () => {
    oStartsFirst = false;
    isOTurn = false;
    startGame();
});

let numberOfClicks = 0;
// To determine the draw condition.

// To store winning patterns, we can use a 2D array:
const winPattern = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (isOTurn) {
            box.style.color = "#7067cf";
            box.firstElementChild.innerText = "O";
            isOTurn = false;
        } else {
            box.style.color = "#7b287d";
            box.firstElementChild.innerText = "X";
            isOTurn = true;
        }
        updateTurnDisplay();
        animateFor500ms(box.firstElementChild);

        // With this implementation, we are able to change the inner text of the box by clicking it again.
        // But it should not be the case.
        // Every box can be edited only once in tic tac toe game.
        // So, we do:
        box.disabled = true;
        // This adds 'disabled' attribute to the box.
        // 'disabled' attribute in HTML, makes an element unusable, unclickable and not editable.

        numberOfClicks++;

        // Now, to check for winner, we can create a separate func and we have to call it just after changing the inner text of the box.
        checkWinner();
    });
});

const animateFor800ms = (element) => {
    element.classList.remove("animated--0_8s");
    void element.offsetWidth;
    // This line is used to restart an animation.
    // It forces a reflow of the DOM.
    // Reflow: It happens when a browser recalculates the position and geometry of certain parts of a webpage.
    // When it occurs, the animation restarts.
    // void:
    // 'element.offsetWidth' returns a value so we use 'void' to ensure that returned value is ignored.

    element.classList.add("animated--0_8s");
};

const animateFor500ms = (element) => {
    element.classList.remove("animated--0_5s");
    void element.offsetWidth;
    element.classList.add("animated--0_5s");
};

const disableBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
        box.classList.add("disabled");
    }
};

const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.classList.remove("disabled");
    }
};

const disableGame = () => {
    resetBtn.classList.add("hide");
    gameHeading.classList.add("hide");
    turnMsg.classList.add("hide");
    msg.classList.remove("hide");
    newGameBtn.classList.remove("hide");

    animateFor800ms(gameContainer);
    disableBoxes();
};

const enableGame = () => {
    resetBtn.classList.remove("hide");
    gameHeading.classList.remove("hide");
    turnMsg.classList.remove("hide");
    msg.classList.add("hide");
    newGameBtn.classList.add("hide");

    enableBoxes();
};

const resetGame = () => {
    isOTurn = oStartsFirst;
    updateTurnDisplay();
    numberOfClicks = 0;
    enableBoxes();
    animateFor800ms(gameContainer);

    boxes.forEach((box) => {
        box.firstElementChild.innerText = "";
        box.style.boxShadow = "none";
    });
};

newGameBtn.addEventListener("click", () => {
    enableGame();
    resetGame();
});

resetBtn.addEventListener("click", resetGame);

const showWinner = (winner) => {
    msg.innerText = `🎉 Woohoo! ${winner} wins the game!`;
    disableGame();
};

const highlightWinBoxes = (pattern) => {
    pattern.forEach((value) => {
        boxes[value].style.boxShadow = "0 0 15px #b7c0ee";
    });
};

const checkWinner = () => {
    for (let pattern of winPattern) {
        let value1 = boxes[pattern[0]].innerText;
        let value2 = boxes[pattern[1]].innerText;
        let value3 = boxes[pattern[2]].innerText;

        if (value1 && value1 === value2 && value2 === value3) {
            showWinner(value1);
            highlightWinBoxes(pattern);

            // If we found a winner, there is no need to go further.
            // So, we return.
            return;
        }
    }

    // If there is no winner, we will check for draw condition.
    checkDraw();
};

const showDraw = () => {
    msg.innerText = "🤝 It's a draw! Great match!";
    disableGame();
};

const checkDraw = () => {
    let maxMoves = 9;
    if (numberOfClicks === maxMoves) showDraw();
};