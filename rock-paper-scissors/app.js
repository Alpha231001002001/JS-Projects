 // To track user's score and computer's score:
let userScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll(".choice");
const result = document.querySelector(".result");
const resultContainer = document.querySelector(".result-container");
const userScoreMsg = document.querySelector("#score-user");
const computerScoreMsg = document.querySelector("#score-computer");
const emoji = document.querySelector(".emoji");

const generateComputerChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randomIndex = Math.floor(Math.random() * 3);
    // Math.random() returns a random floating-point number b/w 0 and 1 [0, 1).
    // Math.random() * 3 -> Random number in range [0, 3)
    // Math.floor(Math.random() * 3) -> Returns int 0, 1 or 2.

    return options[randomIndex];
};

const animate = (playerScore) => {
    playerScore.classList.remove("animated");
    void playerScore.offsetWidth;
    playerScore.classList.add("animated");
};

// Checked on every game so the message adapts if the window is
// resized or the phone is rotated after the page loads.
const isMobile = () => window.innerWidth < 768;

const showDraw = (choice) => {
    result.innerText = isMobile()
        ? `Tie! Both chose ${choice}` // To have a smaller msg on mobile screens.
        : `Both chose ${choice}! It's a tie!`;
    resultContainer.style.backgroundColor = "black";
    emoji.innerText = "🤝";

    animate(resultContainer);
};

const showWinner = (isUserWinner, userChoice, computerChoice) => {
    if (isUserWinner) {
        result.innerText = isMobile()
            ? `You Win! ${userChoice} > ${computerChoice}`
            : `Woohoo! Your ${userChoice} crushes CPU's ${computerChoice}`;
        resultContainer.style.backgroundColor = "green";
        emoji.innerText = "🎉";
    } else {
        result.innerText = isMobile()
            ? `You Lost! ${computerChoice} > ${userChoice}`
            : `Oops! CPU's ${computerChoice} beats your ${userChoice}`;
        resultContainer.style.backgroundColor = "#ff225b";
        emoji.innerText = "🥲";
    }

    animate(resultContainer);
};

const updateScore = (isUserWinner) => {
    if (isUserWinner) {
        userScoreMsg.innerText = ++userScore;
        animate(userScoreMsg);
    } else {
        computerScoreMsg.innerText = ++computerScore;
        animate(computerScoreMsg);
    }
};

const playGame = (userChoice) => {
    const computerChoice = generateComputerChoice();

    if (userChoice === computerChoice) showDraw(userChoice);
    else {
        let isUserWinner = true;
        if (userChoice === "rock")
            isUserWinner = computerChoice === "scissors" ? true : false;
        else if (userChoice === "paper")
            isUserWinner = computerChoice === "scissors" ? false : true;
        else isUserWinner = computerChoice === "rock" ? false : true;

        showWinner(isUserWinner, userChoice, computerChoice);
        updateScore(isUserWinner);
    }

    // If userChoice is "rock", computerChoice must be either "paper" or "scissors"
    // B/z if both are "rock", the draw condition above will handle it.
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});