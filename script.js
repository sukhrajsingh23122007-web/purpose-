
document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // ELEMENTS
    // =====================================

    const intro = document.getElementById("intro");
    const introVideo = document.getElementById("introVideo");

    const mainWebsite = document.getElementById("mainWebsite");

    const soundBtn = document.getElementById("soundBtn");
    const skipBtn = document.getElementById("skipBtn");

    const hearts = document.getElementById("hearts");

    // All website pages
    const screens = [
        "welcomeScreen",
        "confessionScreen",
        "hintScreen",
        "proposalScreen",
        "yesScreen",
        "noScreen"
    ];

    let websiteStarted = false;
    let heartInterval = null;


    // =====================================
    // PAGE NAVIGATION
    // =====================================

    function showScreen(screenId) {

        screens.forEach((id) => {

            const screen = document.getElementById(id);

            if (screen) {
                screen.classList.remove("active");
            }

        });

        const targetScreen = document.getElementById(screenId);

        if (targetScreen) {
            targetScreen.classList.add("active");
        }

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    // =====================================
    // START WEBSITE AFTER INTRO
    // =====================================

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
    // INTRO VIDEO EVENTS
    // =====================================

    // When intro video finishes
    introVideo.addEventListener("ended", () => {
        startWebsite();
    });


    // Skip intro button
    skipBtn.addEventListener("click", () => {
        startWebsite();
    });


    // =====================================
    // SOUND ON / OFF
    // =====================================

    soundBtn.addEventListener("click", () => {

        introVideo.muted = !introVideo.muted;

        if (introVideo.muted) {

            soundBtn.textContent = "🔇 Sound On";

        } else {

            soundBtn.textContent = "🔊 Sound Off";

        }

        if (!introVideo.paused) {

            introVideo.play().catch((error) => {
                console.log("Video playback issue:", error);
            });

        }

    });


    // =====================================
    // INTRO VIDEO FALLBACK
    // =====================================

    introVideo.addEventListener("error", () => {

        console.warn(
            "Intro video could not load. Use Skip to continue."
        );

    });


    // =====================================
    // PAGE 1 → PAGE 2
    // WELCOME → CONFESSION
    // =====================================

    document.getElementById("openBtn").addEventListener("click", () => {

        showScreen("confessionScreen");

    });


    // =====================================
    // PAGE 2 → PAGE 3
    // CONFESSION → PUNJABI HINT
    // =====================================

    document.getElementById("continueBtn").addEventListener("click", () => {

        showScreen("hintScreen");

    });


    // =====================================
    // PAGE 3 → PAGE 4
    // PUNJABI HINT → FINAL PROPOSAL
    // =====================================

    document.getElementById("hintContinueBtn").addEventListener("click", () => {

        showScreen("proposalScreen");

    });


    // =====================================
    // PAGE 4 → YES
    // =====================================

    document.getElementById("yesBtn").addEventListener("click", () => {

        showScreen("yesScreen");

        heartBurst();

    });


    // =====================================
    // PAGE 4 → NO
    // =====================================

    document.getElementById("noBtn").addEventListener("click", () => {

        showScreen("noScreen");

    });


    // =====================================
    // CREATE FLOATING HEARTS
    // =====================================

    function createHeart() {

        const heart = document.createElement("span");

        heart.className = "heart";

        const heartTypes = [
            "❤️",
            "💗",
            "💕",
            "💖",
            "💘",
            "💓"
        ];

        heart.textContent =
            heartTypes[Math.floor(Math.random() * heartTypes.length)];

        heart.style.left = Math.random() * 100 + "%";

        heart.style.fontSize =
            (15 + Math.random() * 25) + "px";

        heart.style.animationDuration =
            (4 + Math.random() * 4) + "s";

        hearts.appendChild(heart);

        setTimeout(() => {

            heart.remove();

        }, 8500);

    }


    // =====================================
    // START HEART ANIMATION
    // =====================================

    function startHeartAnimation() {

        if (heartInterval !== null) return;

        heartInterval = setInterval(() => {

            createHeart();

        }, 450);

    }


    // =====================================
    // HEART BURST ON YES
    // =====================================

    function heartBurst() {

        for (let i = 0; i < 25; i++) {

            setTimeout(() => {

                createHeart();

            }, i * 100);

        }

    }


    // =====================================
    // INITIAL STATE
    // =====================================

    screens.forEach((id) => {

        const screen = document.getElementById(id);

        if (screen) {
            screen.classList.remove("active");
        }

    });

    document.getElementById("welcomeScreen").classList.add("active");


    // =====================================
    // DEBUG MESSAGE
    // =====================================

    console.log("❤️ Proposal Website Loaded Successfully!");

    console.log("Pages: 6");
    console.log("Intro Video: Ready");
    console.log("Punjabi Hint Page: Ready");
    console.log("Floating Hearts: Ready");

});
