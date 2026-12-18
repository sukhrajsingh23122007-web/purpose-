
document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // GET HTML ELEMENTS
    // =====================================

    const intro = document.getElementById("intro");
    const introVideo = document.getElementById("introVideo");

    const mainWebsite = document.getElementById("mainWebsite");

    const soundBtn = document.getElementById("soundBtn");
    const skipBtn = document.getElementById("skipBtn");

    const openBtn = document.getElementById("openBtn");
    const continueBtn = document.getElementById("continueBtn");

    const yesBtn = document.getElementById("yesBtn");
    const noBtn = document.getElementById("noBtn");

    const hearts = document.getElementById("hearts");


    // =====================================
    // SCREEN ELEMENTS
    // =====================================

    const screens = [
        "welcomeScreen",
        "confessionScreen",
        "proposalScreen",
        "yesScreen",
        "noScreen"
    ];


    // =====================================
    // START WEBSITE AFTER INTRO
    // =====================================

    let websiteStarted = false;

    function startWebsite() {

        if (websiteStarted) return;

        websiteStarted = true;

        introVideo.pause();

        intro.style.display = "none";

        mainWebsite.style.display = "flex";

        showScreen("welcomeScreen");

        startHeartAnimation();

    }


    // =====================================
    // INTRO VIDEO ENDED
    // =====================================

    introVideo.addEventListener("ended", () => {

        startWebsite();

    });


    // =====================================
    // SKIP INTRO BUTTON
    // =====================================

    skipBtn.addEventListener("click", () => {

        startWebsite();

    });


    // =====================================
    // SOUND ON / OFF
    // =====================================

    soundBtn.addEventListener("click", async () => {

        introVideo.muted = !introVideo.muted;

        if (introVideo.muted) {

            soundBtn.textContent = "🔇 Sound On";

        } else {

            soundBtn.textContent = "🔊 Sound Off";

        }

        if (introVideo.paused && !websiteStarted) {

            try {

                await introVideo.play();

            } catch (error) {

                console.error("Intro playback error:", error);

            }

        }

    });


    // =====================================
    // SHOW SELECTED SCREEN
    // =====================================

    function showScreen(screenId) {

        screens.forEach(id => {

            const screen = document.getElementById(id);

            if (screen) {

                screen.classList.remove("active");

            }

        });

        const target = document.getElementById(screenId);

        if (target) {

            target.classList.add("active");

        }

    }


    // =====================================
    // WELCOME -> CONFESSION
    // =====================================

    openBtn.addEventListener("click", () => {

        showScreen("confessionScreen");

        heartBurst();

    });


    // =====================================
    // CONFESSION -> PROPOSAL
    // =====================================

    continueBtn.addEventListener("click", () => {

        showScreen("proposalScreen");

        heartBurst();

    });


    // =====================================
    // YES BUTTON
    // =====================================

    yesBtn.addEventListener("click", () => {

        showScreen("yesScreen");

        heartBurst();

        setTimeout(heartBurst, 500);

    });


    // =====================================
    // NO BUTTON
    // =====================================

    noBtn.addEventListener("click", () => {

        showScreen("noScreen");

        heartBurst();

    });


    // =====================================
    // CREATE FLOATING HEART
    // =====================================

    function createHeart() {

        const heart = document.createElement("div");

        heart.className = "heart";

        const heartTypes = ["❤️", "💕", "💗", "💖", "💘"];

        heart.textContent =
            heartTypes[Math.floor(Math.random() * heartTypes.length)];

        heart.style.left = Math.random() * 100 + "%";

        heart.style.fontSize =
            (15 + Math.random() * 20) + "px";

        heart.style.animationDuration =
            (4 + Math.random() * 4) + "s";

        hearts.appendChild(heart);

        setTimeout(() => {

            heart.remove();

        }, 8500);

    }


    // =====================================
    // CONTINUOUS HEART ANIMATION
    // =====================================

    let heartInterval = null;

    function startHeartAnimation() {

        if (heartInterval !== null) return;

        heartInterval = setInterval(() => {

            createHeart();

        }, 450);

    }


    // =====================================
    // HEART BURST EFFECT
    // =====================================

    function heartBurst() {

        for (let i = 0; i < 18; i++) {

            setTimeout(() => {

                createHeart();

            }, i * 80);

        }

    }


    console.log("Proposal website loaded successfully ❤️");

});
