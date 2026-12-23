const languages = ["Happy Birthday",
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
      "Joyeux anniversaire"] ;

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

languages.forEach((text, index) => {
    const greeting = document.createElement("span");
    greeting.textContent = text;
    greeting.style.animationDelay = `${index * 0.08}s`;
    wishesArea.appendChild(greeting);
});


const buttons = document.querySelectorAll(".message-btn");

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        const popupId = button.dataset.popup;
        const popup = document.getElementById(popupId);

        popup.classList.toggle("show");
    });
});
window.addEventListener("load", () => {
    alert(`Happy Birthday! 🎂💗
           I made a little game just for you!
           There are five hidden buttons waiting to be discovered. Each button will lead you to the next one, and each one will be a little harder to find than the last.
           You can search wherever you want, click anything that catches your attention, and explore as much as you like.
           The most important thing is to find them all!
           Good luck, and enjoy the little surprise I made for you. 🫂💕`);
});