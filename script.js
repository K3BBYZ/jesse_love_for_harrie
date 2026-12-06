const openButton = document.getElementById("openLetter");
const letter = document.getElementById("letter");

const loveMessage = 
"Dear Harrie 💜,\n\n" +
"Sometimes words are not enough to explain how special someone is. " +
"You bring happiness, warmth and beauty into Jesse's world. " +
"This little website was created just for you, " +
"to remind you that you are loved, appreciated and truly special.\n\n" +
"With love, Jesse ❤️";

openButton.addEventListener("click", function () {
    letter.classList.remove("hidden");
    openButton.textContent = "Opened with love ❤️";
    openButton.disabled = true;

    letter.innerHTML = `
        <h2>💌 A Letter For Harrie</h2>
        <p id="typedMessage"></p>
    `;

    let index = 0;
    const output = document.getElementById("typedMessage");

    function typeMessage() {
        if (index < loveMessage.length) {
            output.innerHTML +=
                loveMessage[index] === "\n" ? "<br>" :
                loveMessage[index];

            index++;
            setTimeout(typeMessage, 45);
        }
    }

    typeMessage();
});

// Floating purple hearts
function createHeart() {
    const heart = document.createElement("div");

    heart.classList.add("heart");
    heart.textContent = "💜";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 25) + "px";
    heart.style.animationDuration = (4 + Math.random() * 4) + "s";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 8000);
}

setInterval(createHeart, 400);
const proposal = document.getElementById("proposal");

openButton.addEventListener("click", function () {
    setTimeout(() => {
        proposal.classList.remove("hidden");
    }, 5000);
});

document.getElementById("yesButton").addEventListener("click", function () {
    document.getElementById("answer").textContent =
        "Awww! Sending you endless purple hearts! 💜💜💜";
});

document.getElementById("thinkButton").addEventListener("click", function () {
    document.getElementById("answer").textContent =
        "Take your time, Harrie. Your happiness matters. 💜";
});
// Reveal the romantic sections gradually

openButton.addEventListener("click", function () {
    const sections = [
        document.querySelector(".love-story"),
        document.querySelector(".gallery"),
        document.querySelector(".final-screen")
    ];

    sections.forEach((section, index) => {
        setTimeout(() => {
            section.classList.remove("hidden");
        }, 10000 + index * 4000);
    });
});