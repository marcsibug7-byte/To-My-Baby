
const openBtn = document.getElementById("openBtn");
const welcome = document.getElementById("welcome");
const surprise = document.getElementById("surprise");

const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

function updateMusicButton() {
    musicBtn.textContent = bgMusic.paused
        ? "♫ Play Music"
        : "♫ Pause Music";
}

// Open surprise and start music
openBtn.addEventListener("click", async () => {
    welcome.classList.add("hidden");
    surprise.classList.remove("hidden");
    musicBtn.classList.remove("hidden");

    try {
        bgMusic.volume = 1;
        await bgMusic.play();
        updateMusicButton();
    } catch (error) {
        console.error("Music playback error:", error);
        updateMusicButton();
        alert("Hindi nag-play ang music. Pindutin ang Play Music button para subukan ulit.");
    }
});

// Play and pause music manually
musicBtn.addEventListener("click", async () => {
    if (bgMusic.paused) {
        try {
            await bgMusic.play();
        } catch (error) {
            console.error("Unable to play music:", error);
            alert("Hindi ma-play ang music file. Pakicheck ang pangalan at location nito.");
        }
    } else {
        bgMusic.pause();
    }

    updateMusicButton();
});

// Keep button label updated
bgMusic.addEventListener("play", updateMusicButton);
bgMusic.addEventListener("pause", updateMusicButton);

bgMusic.addEventListener("error", () => {
    console.error("Audio file could not be loaded:", bgMusic.error);
});
