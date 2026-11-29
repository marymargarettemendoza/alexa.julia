
/* =========================
   1. RUNAWAY ENTRANCE BUTTON
========================= */

let attempts = 0;

const enterBtn = document.getElementById("enterBtn");
const hint = document.getElementById("hint");
const runArea = document.querySelector(".run-area");

const hints = [
    "joke 😝",
    "totoo na to 🌸",
    "eto pala last 💗"
];

enterBtn.addEventListener("click", function () {

    attempts++;

    if (attempts <= 3) {

        const maxX = runArea.clientWidth - enterBtn.offsetWidth;
        const maxY = runArea.clientHeight - enterBtn.offsetHeight;

        const randomX = Math.random() * Math.max(0, maxX);
        const randomY = Math.random() * Math.max(0, maxY);

        enterBtn.style.left = randomX + "px";
        enterBtn.style.top = randomY + "px";
        enterBtn.style.transform = "none";

        hint.textContent = hints[attempts - 1];

    } else {

        openWebsite();

    }

});

/* =========================
   2. OPEN MAIN WEBSITE
========================= */

let heartInterval;

function openWebsite() {

    document.getElementById("opening").style.display = "none";

    document.getElementById("website").style.display = "block";

    window.scrollTo(0, 0);

    // Start floating decorations
    if (!heartInterval) {
        heartInterval = setInterval(createHeart, 900);
    }

}

function scrollToSection(id) {

    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });

}


/* =========================
   3. CLICKABLE FLOWERS
========================= */

const flowers = document.querySelectorAll(".flower");

flowers.forEach(function (flower) {

    flower.addEventListener("click", function () {

        const message = flower.dataset.message;

        document.getElementById("flowerMessage").textContent = message;

        flower.classList.remove("bloom");

        void flower.offsetWidth;

        flower.classList.add("bloom");

    });

});


/* =========================
   4. GROWING FLOWER GAME
========================= */

let waterCount = 0;

const waterBtn = document.getElementById("waterBtn");

const flowerStages = [
    "🌱",
    "🌿",
    "🌷",
    "🌸",
    "🌺",
    "💐"
];

const growMessages = [
    "waw! 🌱",
    "natubo na 🌿",
    "lapit na 🌷",
    "sige pa! 🌸",
    "ayan na! 🌺",
    "yey! 💐"
];

waterBtn.addEventListener("click", function () {

    if (waterCount >= 5) {
        return;
    }

    waterCount++;

    document.getElementById("growingFlower").textContent =
        flowerStages[waterCount];

    document.getElementById("growMessage").textContent =
        growMessages[waterCount];

    document.getElementById("waterCount").textContent =
        "watering: " + waterCount + " / 5";

    document.getElementById("progress").style.width =
        (waterCount * 20) + "%";

    if (waterCount === 5) {

        waterBtn.textContent = "Flower fully grown! ♡";

        createHeart();

    }

});


/* =========================
   5. RANDOM COMPLIMENTS
========================= */

const compliments = [

    "you make the world a little brighter just by being in it ♡",

    "you deserve happiness in its simplest and purest form",

    "your smile is a little sunshine on an ordinary day ☀️",

    "the world is lucky to have someone like you 💗",

    "you deserve all the flowers in the world 🌸",
];

let previousCompliment = -1;

document.getElementById("complimentBtn").addEventListener("click", function () {

    let random;

    do {
        random = Math.floor(Math.random() * compliments.length);
    } while (random === previousCompliment);

    previousCompliment = random;

    const complimentElement = document.getElementById("compliment");

    complimentElement.style.opacity = "0";

    setTimeout(function () {

        complimentElement.textContent = compliments[random];

        complimentElement.style.opacity = "1";

    }, 200);

});


/* =========================
   6. MOOD CORNER
========================= */

const moodMessages = {

    happy:
        "sana alam mo na ang ganda ng ngiti mo boi ☀️",

    tired:
        "pahinga ka para di lagi mapagod 🌷",

    sad:
        "wag malulungkot para cute ka 💗",

    stressed:
        "chilax lang... wag papa-stress masyado 🦋"

};

const moodButtons = document.querySelectorAll(".mood");

moodButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        moodButtons.forEach(function (mood) {
            mood.classList.remove("selected");
        });

        button.classList.add("selected");

        const selectedMood = button.dataset.mood;

        document.getElementById("moodMessage").textContent =
            moodMessages[selectedMood];

    });

});



/* =========================
   8. CATCH THE HEARTS GAME
========================= */

let score = 0;
let gameActive = false;

const gameHeart = document.getElementById("gameHeart");
const gameArea = document.getElementById("gameArea");
const gameScore = document.getElementById("gameScore");
const gameMessage = document.getElementById("gameMessage");
const startGame = document.getElementById("startGame");

function moveGameHeart() {
    const maxX = gameArea.clientWidth - gameHeart.offsetWidth;
    const maxY = gameArea.clientHeight - gameHeart.offsetHeight;

    gameHeart.style.left = Math.random() * maxX + "px";
    gameHeart.style.top = Math.random() * maxY + "px";
}

startGame.addEventListener("click", function () {
    score = 0;
    gameActive = true;

    gameScore.textContent = "hearts caught: 0 / 5";
    gameMessage.textContent = "catch the hearts! 💗";

    gameHeart.style.display = "block";
    startGame.textContent = "playing...";

    moveGameHeart();
});

gameHeart.addEventListener("click", function () {
    if (!gameActive) return;

    score++;

    gameScore.textContent = "hearts caught: " + score + " / 5";

    if (score >= 5) {
        gameActive = false;
        gameHeart.style.display = "none";

        gameMessage.textContent = "yey! ang galing naman 💗";
        startGame.textContent = "play again! 🎮";
    } else {
        moveGameHeart();
    }
});


/* =========================
   9. FINAL SURPRISE
========================= */

document.getElementById("surpriseBtn").addEventListener("click", function () {

    const surprise = document.getElementById("surpriseContent");

    surprise.classList.toggle("show");

    if (surprise.classList.contains("show")) {

        this.textContent = "A bouquet just for you! 🌷";

    } else {

        this.textContent = "Open your surprise! 💗";

    }

});


/* =========================
   10. FLOATING HEARTS
========================= */

function createHeart() {

    const heart = document.createElement("div");

    const decorations = ["♡", "💗", "🌸", "💕", "✨"];

    heart.className = "heart";

    heart.textContent =
        decorations[Math.floor(Math.random() * decorations.length)];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        (Math.random() * 15 + 12) + "px";

    heart.style.animationDuration =
        (Math.random() * 3 + 4) + "s";

    document.body.appendChild(heart);

    setTimeout(function () {
        heart.remove();
    }, 7000);

}
