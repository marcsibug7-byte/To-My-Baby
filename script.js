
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

    musicBtn.classList.toggle("is-playing", !bgMusic.paused);
}

// FLOATING HEARTS AND FLOWERS
function startFloatingDecorations() {
    if (!floatingDecorations || floatingDecorations.dataset.started) return;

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
        item.style.fontSize = (13 + Math.random() * 17) + "px";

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

        setTimeout(() => item.remove(), duration * 1000);
    }

    setInterval(createFloatingDecoration, 350);

    for (let i = 0; i < 15; i++) {
        setTimeout(createFloatingDecoration, i * 180);
    }
}

// OPEN SURPRISE
openBtn.addEventListener("click", async () => {
    welcome.classList.add("hidden");
    surprise.classList.remove("hidden");
    musicBtn.classList.remove("hidden");

    if (floatingDecorations) {
        floatingDecorations.classList.remove("hidden");
        startFloatingDecorations();
    }

    startRoseAnimation();

    try {
        bgMusic.volume = 1;
        await bgMusic.play();
    } catch (error) {
        console.error("Music playback error:", error);
        alert("Hindi nag-play ang music. Pindutin ang Play Music button para subukan ulit.");
    }

    updateMusicButton();
});

// MUSIC BUTTON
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

bgMusic.addEventListener("play", updateMusicButton);
bgMusic.addEventListener("pause", updateMusicButton);

bgMusic.addEventListener("error", () => {
    console.error("Audio file could not be loaded:", bgMusic.error);
});

// SCROLL FADE-IN
const fadeElements = document.querySelectorAll(
    ".intro, .rose-section, .memories, .memory-row, .video-section, .love-letter, .ending"
);

fadeElements.forEach(element => {
    element.classList.add("fade-in-section");
});

if ("IntersectionObserver" in window) {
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

    fadeElements.forEach(element => fadeObserver.observe(element));
} else {
    fadeElements.forEach(element => element.classList.add("show"));
}

/* ==================================
   GIANT TRANSPARENT GLOWING PINK ROSE
================================== */

function startRoseAnimation() {
    const canvas = document.getElementById("roseCanvas");

    if (!canvas || canvas.dataset.started) return;

    canvas.dataset.started = "true";

    const ctx = canvas.getContext("2d");

    let width, height;
    let particles = [];
    let startTime = null;

    function resize() {
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        width = rect.width;
        height = rect.height;

        canvas.width = width * dpr;
        canvas.height = height * dpr;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        particles = Array.from({ length: 140 }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            size: Math.random() * 2 + 0.4,
            speed: Math.random() * 0.45 + 0.12,
            alpha: Math.random() * 0.7 + 0.2
        }));
    }

    function glowLine(points, color, size = 1) {
        ctx.beginPath();

        points.forEach((p, i) => {
            if (i === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
        });

        ctx.strokeStyle = color;
        ctx.lineWidth = size;
        ctx.shadowColor = color;
        ctx.shadowBlur = 16;
        ctx.stroke();
        ctx.shadowBlur = 0;
    }

    function drawPetal(cx, cy, angle, length, opening, time) {
        const steps = 26;
        const across = 9;
        const points = [];

        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const petalWidth = Math.sin(Math.PI * t) * length * 0.34;

            for (let j = 0; j <= across; j++) {
                const v = j / across - 0.5;

                const localX = v * petalWidth * 2 * opening;
                const localY = -length * t * opening;
                const sway = Math.sin(time + angle) * 2.5;

                const x = cx +
                    localX * Math.cos(angle) -
                    localY * Math.sin(angle) + sway;

                const y = cy +
                    localX * Math.sin(angle) +
                    localY * Math.cos(angle);

                points.push({ x, y });
            }
        }

        ctx.save();
        ctx.shadowColor = "#ff4d9d";
        ctx.shadowBlur = 15;

        for (const p of points) {
            ctx.fillStyle = `rgba(255, ${105 + Math.random() * 65}, 190, 0.85)`;
            ctx.fillRect(p.x, p.y, 1.6, 1.6);
        }

        ctx.restore();

        for (let i = 0; i <= steps; i++) {
            const row = points.slice(
                i * (across + 1),
                (i + 1) * (across + 1)
            );

            glowLine(row, "rgba(255, 115, 185, 0.55)", 0.8);
        }
    }

    function drawLeaf(cx, cy, direction, growth) {
        const length = 135 * growth;
        const endX = cx + direction * length;
        const endY = cy - 42 * growth;

        ctx.save();

        ctx.beginPath();
        ctx.moveTo(cx, cy);

        ctx.quadraticCurveTo(
            cx + direction * 65 * growth,
            cy - 115 * growth,
            endX,
            endY
        );

        ctx.quadraticCurveTo(
            cx + direction * 55 * growth,
            cy + 15 * growth,
            cx,
            cy
        );

        ctx.strokeStyle = "rgba(255, 130, 190, 0.9)";
        ctx.shadowColor = "#ff4caa";
        ctx.shadowBlur = 15;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(endX, endY);

        ctx.strokeStyle = "rgba(255, 180, 210, 0.9)";
        ctx.stroke();

        for (let i = 1; i < 11; i++) {
            const t = i / 12;
            const x = cx + (endX - cx) * t;
            const y = cy + (endY - cy) * t;

            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(
                x + direction * 18 * growth,
                y - 18 * growth
            );

            ctx.strokeStyle = "rgba(255, 145, 190, 0.65)";
            ctx.stroke();
        }

        ctx.restore();
    }

    function animate(timestamp) {
        if (!startTime) startTime = timestamp;

        const elapsed = (timestamp - startTime) / 1000;
        const bloom = Math.min(elapsed / 5, 1);
        const opening = 0.08 + 0.92 * (1 - Math.pow(1 - bloom, 3));

        // CLEAR WITHOUT BACKGROUND COLOR
        ctx.clearRect(0, 0, width, height);

        // FLOATING GLOWING PARTICLES
        particles.forEach(p => {
            p.y -= p.speed;

            if (p.y < 0) {
                p.y = height;
                p.x = Math.random() * width;
            }

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

            ctx.fillStyle = `rgba(255, 140, 195, ${p.alpha})`;
            ctx.shadowColor = "#ff6aa8";
            ctx.shadowBlur = 12;
            ctx.fill();
        });

        ctx.shadowBlur = 0;

        const cx = width / 2;
        const flowerY = height * 0.20;
        const stemBottom = height * 0.98;

        // LONG GLOWING STEM
        ctx.beginPath();
        ctx.moveTo(cx, flowerY + 20);

        ctx.bezierCurveTo(
            cx - 35,
            height * 0.43,
            cx + 35,
            height * 0.70,
            cx,
            stemBottom
        );

        ctx.strokeStyle = "#d66a9b";
        ctx.lineWidth = 3;
        ctx.shadowColor = "#ff5da5";
        ctx.shadowBlur = 18;
        ctx.stroke();
        ctx.shadowBlur = 0;

        // LARGE LEAVES
        drawLeaf(cx, height * 0.62, -1, opening);
        drawLeaf(cx, height * 0.48, 1, opening);

        // OUTER ROSE PETALS
        for (let i = 0; i < 12; i++) {
            const angle = (Math.PI * 2 * i) / 12;
            const layer = i % 3;

            drawPetal(
                cx,
                flowerY,
                angle,
                100 + layer * 20,
                opening,
                elapsed
            );
        }

        // INNER ROSE PETALS
        for (let i = 0; i < 5; i++) {
            drawPetal(
                cx,
                flowerY + 5,
                (Math.PI * 2 * i) / 5,
                55,
                opening,
                elapsed + 1
            );
        }

        // GLOWING ROSE CENTER
        const centerGlow = ctx.createRadialGradient(
            cx, flowerY, 1,
            cx, flowerY, 35
        );

        centerGlow.addColorStop(0, "#fff0f8");
        centerGlow.addColorStop(0.3, "#ff77b5");
        centerGlow.addColorStop(1, "rgba(255, 60, 150, 0)");

        ctx.fillStyle = centerGlow;
        ctx.beginPath();
        ctx.arc(cx, flowerY, 35, 0, Math.PI * 2);
        ctx.fill();

        requestAnimationFrame(animate);
    }

    resize();

    window.addEventListener("resize", resize);

    requestAnimationFrame(animate);
}
