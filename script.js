
const openBtn = document.getElementById("openBtn");
const welcome = document.getElementById("welcome");
const surprise = document.getElementById("surprise");

const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

const floatingDecorations = document.getElementById("floatingDecorations");

// UPDATE MUSIC BUTTON

function updateMusicButton() {
    musicBtn.textContent = bgMusic.paused
        ? "♫ Play Music"
        : "♫ Pause Music";

    musicBtn.classList.toggle(
        "is-playing",
        !bgMusic.paused
    );
}

// FLOATING HEARTS AND FLOWERS
function startFloatingDecorations() {

    if (!floatingDecorations || floatingDecorations.dataset.started) {
        return;
    }

    floatingDecorations.dataset.started = "true";

    const decorations = [
        "♡", "♥", "💕", "♡",
        "✿", "❀", "🌸", "🌷", "💮"
    ];

    function createFloatingDecoration() {

        const item = document.createElement("span");

        item.classList.add("floating-decoration");

        item.textContent = decorations[
            Math.floor(Math.random() * decorations.length)
        ];

        item.style.left = Math.random() * 100 + "vw";

        item.style.fontSize =
            (13 + Math.random() * 17) + "px";

        item.style.color = [
            "#c98f91",
            "#d8a6a0",
            "#b99b83",
            "#e2b8b0",
            "#e8c3c7"
        ][Math.floor(Math.random() * 5)];

        const duration = 8 + Math.random() * 10;

        item.style.animationDuration = duration + "s";

        floatingDecorations.appendChild(item);

        setTimeout(() => {
            item.remove();
        }, duration * 1000);
    }

    // Continuous floating decorations
    setInterval(createFloatingDecoration, 350);

    // Initial decorations
    for (let i = 0; i < 15; i++) {
        setTimeout(createFloatingDecoration, i * 180);
    }
}

// OPEN SURPRISE AND START MUSIC
openBtn.addEventListener("click", async () => {

    welcome.classList.add("hidden");

    surprise.classList.remove("hidden");

    musicBtn.classList.remove("hidden");

    // Start floating hearts and flowers only after clicking Open
    if (floatingDecorations) {
        floatingDecorations.classList.remove("hidden");
        startFloatingDecorations();
    }

    try {
        bgMusic.volume = 1;

        await bgMusic.play();

        updateMusicButton();

    } catch (error) {

        console.error("Music playback error:", error);

        updateMusicButton();

        alert(
            "Hindi nag-play ang music. Pindutin ang Play Music button para subukan ulit."
        );
    }
});

// PLAY AND PAUSE MUSIC MANUALLY
musicBtn.addEventListener("click", async () => {

    if (bgMusic.paused) {

        try {
            await bgMusic.play();

        } catch (error) {

            console.error("Unable to play music:", error);

            alert(
                "Hindi ma-play ang music file. Pakicheck ang pangalan at location nito."
            );
        }

    } else {

        bgMusic.pause();
    }

    updateMusicButton();
});

// KEEP MUSIC BUTTON UPDATED
bgMusic.addEventListener("play", updateMusicButton);

bgMusic.addEventListener("pause", updateMusicButton);

bgMusic.addEventListener("error", () => {
    console.error(
        "Audio file could not be loaded:",
        bgMusic.error
    );
});

/* SCROLL FADE-IN ANIMATION */

const fadeElements = document.querySelectorAll(
    ".intro, .memories, .memory-row, .video-section, .love-letter, .ending"
);

fadeElements.forEach(element => {
    element.classList.add("fade-in-section");
});

const fadeObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

fadeElements.forEach(element => {
    fadeObserver.observe(element);
});
