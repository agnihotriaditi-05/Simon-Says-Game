// Game State
let gameSeq = [];
let userSeq = [];

let btns = ["yellow", "red", "purple", "green"];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");

// Start Game
document.addEventListener("keypress", function () {
    if (started == false) {
        console.log("Game Started");
        started = true;

        levelUp();
    }
});

// Level Up
function levelUp() {

    userSeq = []; // Clear user's sequence for new level

    level++;
    h2.innerText = `Level ${level}`;

    // Generate Random Button
    let randomIdx = Math.floor(Math.random() * 4);
    let randomColor = btns[randomIdx];

    gameSeq.push(randomColor);

    console.log(gameSeq);

    // Select button from HTML
    let randomBtn = document.querySelector(`.${randomColor}`);

    // Flash button
    gameFlash(randomBtn);
}

// Flash animation for computer
function gameFlash(btn) {

    btn.classList.add("flash");

    setTimeout(function () {
        btn.classList.remove("flash");
    }, 250);

}

// Flash animation for user click
function userFlash(btn) {

    btn.classList.add("userflash");

    setTimeout(function () {
        btn.classList.remove("userflash");
    }, 250);

}

// User Click
function btnPress() {

    let btn = this;

    userFlash(btn);

    let userColor = btn.getAttribute("type");

    userSeq.push(userColor);

    console.log(userSeq);

    checkAns(userSeq.length - 1);

}

// Compare Game Sequence & User Sequence
function checkAns(idx) {

    if (userSeq[idx] === gameSeq[idx]) {

        // User completed current level
        if (userSeq.length == gameSeq.length) {

            setTimeout(levelUp, 1000);

        }

    } else {

        h2.innerHTML = `Game Over! Your Score was <b>${level}</b> <br> Press any key to start`;

        document.querySelector("body").style.backgroundColor = "red";

        setTimeout(function () {
            document.querySelector("body").style.backgroundColor = "white";
        }, 200);

        reset();

    }

}

// Add Click Event to all buttons
let allBtns = document.querySelectorAll(".btn");

for (let btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

// Reset Game
function reset() {

    started = false;

    gameSeq = [];

    userSeq = [];

    level = 0;

}