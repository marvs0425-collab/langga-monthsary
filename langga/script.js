
const gift = document.getElementById("gift");

const giftPage = document.getElementById("giftPage");
const envelopePage = document.getElementById("envelopePage");
const letterPage = document.getElementById("letterPage");

const envelope = document.getElementById("envelope");

const backGift = document.getElementById("backGift");
const backEnvelope = document.getElementById("backEnvelope");
const backGiftFromLetter = document.getElementById("backGiftFromLetter");

function addKeyboardClick(element) {
    element.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            element.click();
        }
    });
}

addKeyboardClick(gift);
addKeyboardClick(envelope);

// CHANGE PAGE
function showPage(page) {
    const currentPage = document.querySelector(".page.active");

    if (currentPage === page) return;

    if (currentPage) {
        currentPage.classList.add("fade-out");

        setTimeout(() => {
            currentPage.classList.remove("active", "fade-out");
            page.classList.add("active");
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        }, 350);
        return;
    }

    page.classList.add("active");
}

// CLICK GIFT
gift.addEventListener("click", () => {
    gift.classList.add("open");

    setTimeout(() => {
        showPage(envelopePage);
    }, 1100);
});

// CLICK ENVELOPE
envelope.addEventListener("click", () => {
    if (envelope.classList.contains("open")) return;

    envelope.classList.add("open");

    setTimeout(() => {
        showPage(letterPage);
    }, 1600);
});

// BACK TO GIFT FROM ENVELOPE
backGift.addEventListener("click", () => {
    envelope.classList.remove("open");
    gift.classList.remove("open");

    showPage(giftPage);
});

// BACK TO ENVELOPE FROM LETTER
backEnvelope.addEventListener("click", () => {
    envelope.classList.remove("open");

    showPage(envelopePage);
});

// BACK TO GIFT FROM LETTER
backGiftFromLetter.addEventListener("click", () => {
    envelope.classList.remove("open");
    gift.classList.remove("open");

    showPage(giftPage);
});

// FLOATING HEARTS
function createHeart() {
    const heart = document.createElement("div");

    heart.className = "heart";
    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        (15 + Math.random() * 20) + "px";

    heart.style.animationDuration =
        (4 + Math.random() * 4) + "s";

    document.getElementById("hearts").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}

setInterval(createHeart, 450);
