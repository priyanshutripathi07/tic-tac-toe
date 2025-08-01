let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let turnO = true; // true => O, false => X

const clickSound = new Audio("click.mp3");
const winSound = new Audio("win.mp3");
const resetSound = new Audio("reset.mp3");

const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

const resetGame = () => {
    resetSound.play();
    turnO = true;
    enableBoxes();
    msgContainer.classList.add("hide");
};

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO) {
            box.innerText = "O";
            box.style.color = "#e91e63"; // Pink
            turnO = false;
        } else {
            box.innerText = "X";
            box.style.color = "#00e5ff"; // Cyan
            turnO = true;
        }
        clickSound.play();
        box.disabled = true;
        checkWinner();
    });
});

    const disableBoxes = () => {
        for(let box of boxes) {
            box.disabled = true;
        }
    }

      const enableBoxes = () => {
        for(let box of boxes) {
            box.disabled = false;
            box.innerText = "";
        }
    }

const showWinner = (winner) => {
    winSound.play();
    msg.innerText = `🎉 ${winner} Wins the Game! 🎉`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};

const checkWinner = () => {
    for (let pattern of winPatterns) {
        let [a, b, c] = pattern;
        let pos1 = boxes[a].innerText;
        let pos2 = boxes[b].innerText;
        let pos3 = boxes[c].innerText;

        if (pos1 && pos1 === pos2 && pos2 === pos3) {
            showWinner(pos1);
        }
    }
};

   newGameBtn.addEventListener("click", resetGame);
   resetBtn.addEventListener("click", resetGame);

   const themeToggle = document.querySelector("#theme-toggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  // Change button text dynamically
  if (document.body.classList.contains("dark-mode")) {
    themeToggle.innerText = "☀️ Light Mode";
  } else {
    themeToggle.innerText = "🌙 Dark Mode";
  }
});