
/* =================================
   AAI BIRTHDAY WEBSITE
   JAVASCRIPT
================================= */


/* 1. BIRTHDAY COUNTDOWN */

// CHANGE THESE TWO NUMBERS TO AAI'S BIRTHDAY
// Example: 15 August = month 8, day 15

const BIRTHDAY_MONTH = 12;
const BIRTHDAY_DAY = 25;

function updateCountdown() {

    const now = new Date();

    let year = now.getFullYear();

    let birthday = new Date(
        year,
        BIRTHDAY_MONTH - 1,
        BIRTHDAY_DAY,
        0, 0, 0
    );

    // If birthday has passed, count towards next year
    if (birthday <= now) {
        birthday = new Date(
            year + 1,
            BIRTHDAY_MONTH - 1,
            BIRTHDAY_DAY,
            0, 0, 0
        );
    }

    let difference = birthday - now;

    let days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    let hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    let minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    let seconds = Math.floor(
        (difference / 1000) % 60
    );

    document.getElementById("days").innerText =
        String(days).padStart(2, "0");

    document.getElementById("hours").innerText =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").innerText =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").innerText =
        String(seconds).padStart(2, "0");

}

updateCountdown();

setInterval(updateCountdown, 1000);


/* 2. PHOTO SLIDESHOW */

const photos = [

    {
        image: "aai2.jpeg",
        caption: "My favourite person ❤️"
    },

    {
        image: "aai3.jpeg",
        caption: "A smile that makes everything better 🌷"
    },

    {
        image: "aai..jpg",
        caption: "My forever blessing ✨"
    },

    {
        image: "aai1.jpg",
        caption: "My first and forever home 💗"
    },
     {
        image: "aai5.jpg",
        caption: "My first and forever home 💗"
    }

];

let currentSlide = 0;

const slideImage =
    document.getElementById("slideImage");

const slideCaption =
    document.getElementById("slideCaption");

const slideDots =
    document.getElementById("slideDots");


function showSlide(index) {

    currentSlide =
        (index + photos.length) % photos.length;

    slideImage.style.opacity = "0";

    setTimeout(function() {

        slideImage.src = photos[currentSlide].image;

        slideCaption.innerText =
            photos[currentSlide].caption;

        slideImage.style.opacity = "1";

    }, 200);

    slideDots.innerHTML = "";

    photos.forEach(function(photo, i) {

        let dot = document.createElement("span");

        dot.classList.add("dot");

        if (i === currentSlide) {
            dot.classList.add("active");
        }

        dot.addEventListener("click", function() {
            showSlide(i);
        });

        slideDots.appendChild(dot);

    });

}


document.getElementById("nextBtn")
    .addEventListener("click", function() {

        showSlide(currentSlide + 1);

    });


document.getElementById("prevBtn")
    .addEventListener("click", function() {

        showSlide(currentSlide - 1);

    });


showSlide(0);


// Automatic slideshow every 4 seconds

setInterval(function() {

    showSlide(currentSlide + 1);

}, 4000);


/* 3. SECRET LETTER */

const openLetter =
    document.getElementById("openLetter");

const closeLetter =
    document.getElementById("closeLetter");

const letterContent =
    document.getElementById("letterContent");

const envelope =
    document.getElementById("envelope");


openLetter.addEventListener("click", function() {

    letterContent.classList.add("show");

    envelope.style.display = "none";

    letterContent.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});


closeLetter.addEventListener("click", function() {

    letterContent.classList.remove("show");

    envelope.style.display = "block";

});


/* 4. INTERACTIVE GIFT BOX */

const gift =
    document.getElementById("gift");

const giftButton =
    document.getElementById("giftButton");

const giftMessage =
    document.getElementById("giftMessage");

const giftText =
    document.getElementById("giftText");

let giftOpened = false;


giftButton.addEventListener("click", function() {

    if (!giftOpened) {

        giftOpened = true;

        gift.classList.add("open");

        giftText.innerText =
            "Surprise, Aai! ❤️";

        giftButton.innerText =
            "Your Surprise Is Opened!";

        giftMessage.classList.add("show");

        createConfetti(70);

    }

});


/* 5. BACKGROUND MUSIC */

const music =
    document.getElementById("birthdayMusic");

const musicButton =
    document.getElementById("musicButton");


musicButton.addEventListener("click", function() {

    if (music.paused) {

        music.play().then(function() {

            musicButton.innerText = "♫ Music On";

        }).catch(function() {

            musicButton.innerText = "Tap to Play ♫";

        });

    } else {

        music.pause();

        musicButton.innerText = "♫ Music";

    }

});


/* 6. BIRTHDAY CAKE */

const blowButton =
    document.getElementById("blowButton");

const candleText =
    document.getElementById("candleText");

const cakeMessage =
    document.getElementById("cakeMessage");

let candlesBlown = false;


blowButton.addEventListener("click", function() {

    if (candlesBlown) return;

    candlesBlown = true;

    candleText.innerHTML = "💨 ✨ 💨";

    cakeMessage.innerHTML =
        "Happy Birthday Aai! ❤️<br>" +
        "May all your wishes come true!";

    blowButton.innerText =
        "Wish Made! ❤️";

    createConfetti(120);

});


/* 7. CONFETTI */

function createConfetti(amount) {

    const decorations = [
        "🌸", "💗", "✨", "🎉", "❤️", "🌷"
    ];

    for (let i = 0; i < amount; i++) {

        let piece = document.createElement("div");

        piece.classList.add("confetti");

        piece.innerText =
            decorations[
                Math.floor(Math.random() * decorations.length)
            ];

        piece.style.left =
            Math.random() * 100 + "vw";

        piece.style.fontSize =
            (Math.random() * 15 + 12) + "px";

        piece.style.animationDuration =
            (Math.random() * 3 + 3) + "s";

        piece.style.animationDelay =
            Math.random() * 1.5 + "s";

        document.body.appendChild(piece);

        setTimeout(function() {

            piece.remove();

        }, 7000);

    }

}


/* 8. FLOATING HEARTS */

function createHeart() {

    const container =
        document.getElementById("floating-hearts");

    const heart = document.createElement("span");

    heart.classList.add("heart");

    const symbols = [
        "♡", "♥", "🌸", "✨", "💕"
    ];

    heart.innerText =
        symbols[Math.floor(Math.random() * symbols.length)];

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.fontSize =
        (Math.random() * 18 + 12) + "px";

    heart.style.color = "#d96b8c";

    heart.style.animationDuration =
        (Math.random() * 5 + 5) + "s";

    container.appendChild(heart);

    setTimeout(function() {

        heart.remove();

    }, 10000);

}


// Create a floating heart every 700 milliseconds

setInterval(createHeart, 700);


/* 9. BUTTON SCROLL EFFECT */

document.querySelectorAll('a[href^="#"]').forEach(
    function(link) {

        link.addEventListener("click", function(event) {

            const target =
                document.querySelector(link.getAttribute("href"));

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });

            }

        });

    }
);

/* ==========================
   WELCOME PAGE TRANSITION
========================== */

const enterButton =
    document.getElementById("enterWebsite");

const welcomePage =
    document.getElementById("welcomePage");

const flowerContainer =
    document.getElementById("flowerShower");


enterButton.addEventListener("click", function() {

    // Prevent repeated clicks
    enterButton.disabled = true;

    enterButton.innerText = "Sending You Lots Of Love... ❤️";

    // Start flower shower
    startFlowerShower();

    // Fade out welcome screen
    welcomePage.classList.add("hide");

    // Remove welcome screen after transition
    setTimeout(function() {

        welcomePage.style.display = "none";

        // Show the main birthday website
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 1000);

});


/* FLOWER SHOWER ANIMATION */

function startFlowerShower() {

    const flowers = [
        "🌸",
        "🌷",
        "🌺",
        "🌼",
        "💮",
        "🌹",
        "✨"
    ];

    // Create a beautiful flower shower
    for (let i = 0; i < 130; i++) {

        setTimeout(function() {

            const flower =
                document.createElement("span");

            flower.classList.add("flower-petal");

            flower.innerText =
                flowers[
                    Math.floor(Math.random() * flowers.length)
                ];

            flower.style.left =
                Math.random() * 100 + "vw";

            flower.style.fontSize =
                (Math.random() * 25 + 15) + "px";

            flower.style.animationDuration =
                (Math.random() * 3 + 3) + "s";

            flower.style.animationDelay =
                Math.random() * 0.5 + "s";

            flowerContainer.appendChild(flower);

            setTimeout(function() {
                flower.remove();
            }, 7500);

        }, i * 35);

    }

}

