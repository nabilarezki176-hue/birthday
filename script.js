const languages = [
    "Happy Birthday",
    "Joyeux anniversaire",
    "Feliz cumpleaños",
    "Alles Gute zum Geburtstag",
    "Buon compleanno",
    "生日快乐",
    "お誕生日おめでとう",
    "생일 축하합니다",
    "С днём рождения",
    "عيد ميلاد سعيد",
    "Selamat ulang tahun",
    "Gefeliciteerd",
    "Grattis på födelsedagen",
    "Feliz aniversário",
    "जन्मदिन मुबारक",
    "Doğum günün kutlu olsun",
    "La mulți ani",
    "Tillykke med fødselsdagen",
    "Wszystkiego najlepszego",
    "Χρόνια πολλά",
    "Срећан рођендан",
    "Všechno nejlepší",
    "生日快乐",
    "Chúc mừng sinh nhật",
    "Joyeux anniversaire"
];

// Create the five animated candles.
const candleArea = document.getElementById("candles");
const wishesArea = document.getElementById("wishes");

for (let i = 0; i < 5; i++) {
    const candle = document.createElement("div");
    candle.className = "candle";

    const flame = document.createElement("div");
    flame.className = "flame";

    candle.appendChild(flame);
    candleArea.appendChild(candle);
}

// Add birthday greetings in different languages.
languages.forEach((text, index) => {
    const greeting = document.createElement("span");
    greeting.textContent = text;
    greeting.style.animationDelay = `${index * 0.08}s`;
    wishesArea.appendChild(greeting);
});

// Elements used by the hint and final-message features.
const hintButton = document.getElementById("hintButton");
const hintText = document.getElementById("hintText");
const fifthButtonBox = document.getElementById("fifthButtonBox");
const mainContent = document.getElementById("mainContent");
const finalScreen = document.getElementById("finalScreen");

const buttonOrder = ["messageBtn1", "messageBtn2", "messageBtn3", "messageBtn4", "messageBtn5"];
const openedButtons = new Set();

let hintUsed = false;
let finalMessageShown = false;

// Keep the fifth button hidden until the fourth message has been opened.
const messageButtons = document.querySelectorAll(".message-btn:not(#hintButton)");

messageButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const buttonNumber = Number(button.id.replace("messageBtn", ""));

        if (buttonNumber === 5) {
            showFinalMessage();
            return;
        }

        const popup = document.getElementById(button.dataset.popup);
        if (!popup) return;

        popup.classList.toggle("show");

        if (popup.classList.contains("show")) {
            openedButtons.add(button.id);
        }

        // Reveal the final button only after message 4 has been opened.
        if (buttonNumber === 4 && popup.classList.contains("show")) {
            fifthButtonBox.classList.remove("is-hidden");
        }
    });
});

// The hint can be used only once. It brightens the next undiscovered button,
// then the hint control disappears.
hintButton.addEventListener("click", () => {
    if (hintUsed || finalMessageShown) return;

    const nextButtonId = buttonOrder.find((id) => !openedButtons.has(id));
    const nextButton = document.getElementById(nextButtonId);

    if (!nextButton) return;

    // Do not reveal button 5 before the fourth message has been opened.
    if (nextButtonId === "messageBtn5" && fifthButtonBox.classList.contains("is-hidden")) {
        hintText.textContent = "You're very close. Find and open the fourth message first. 👀";
        return;
    }

    nextButton.classList.add("hint-highlight");
    hintText.textContent = "A little glow will guide you to the next button. ✨";

    hintUsed = true;
    hintButton.classList.add("is-hidden");
});

// Replace the birthday page with the final letter.
function showFinalMessage() {
    if (finalMessageShown) return;

    finalMessageShown = true;
    mainContent.classList.add("is-hidden");
    finalScreen.classList.add("show");
    finalScreen.setAttribute("aria-hidden", "false");
    document.body.classList.add("final-mode");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Keep the welcome message from the original project.
window.addEventListener("load", () => {
    alert("When you open this website, it's your birthday! 🎂❤️\n\nHappy Birthday, my love! 🥳💗\nYou are the best thing in my life.\n\nI wish you a lifetime of happiness, and I hope you achieve everything you've ever dreamed of.\nI'll always be by your side. ❤️\n\nThis is just a little gift for you. You deserve so much more, but unfortunately, I couldn't find enough time to finish all my ideas.\n\nBut think about next year... I promise you something even better! 😉\n\nFor now, this is just a simple website with a little game containing five buttons.\nEach button hides a secret or a message that you have to discover. 🔐\n\nYou only have ONE hint available.\nUse it whenever you need a little help. It will reveal the next button, then disappear. 👀💕\n\nAnd finally, I want you to know that no matter how many birthdays pass, how many years go by, or how much life changes, I'll always wish to see you happy and smiling.\n\nYou mean more to me than words could ever explain.\nI'm so lucky to have you in my life, and I hope I can keep making beautiful memories with you. ❤️\n\nHappy Birthday once again, my love.\nYou deserve the whole world and so much more.\nI love you. 🎂💗✨\n from nbl");
});
