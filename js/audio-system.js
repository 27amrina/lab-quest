const sounds = {
    bgm: new Audio("../assets/audio/bgm.mp3"),
    click: new Audio("../assets/audio/click.mp3"),
    hover: new Audio("../assets/audio/hover.mp3"),
    correct: new Audio("../assets/audio/correct.mp3"),
    wrong: new Audio("../assets/audio/wrong.mp3"),
    reward: new Audio("../assets/audio/reward.mp3"),
    collect: new Audio("../assets/audio/collect-item.mp3"),
    found: new Audio("../assets/audio/item-found.mp3"),
    timer: new Audio("../assets/audio/timer.mp3"),
    gameOver: new Audio("../assets/audio/game-over.mp3"),
    win: new Audio("../assets/audio/win.mp3"),
    portal: new Audio("../assets/audio/portal.mp3"),
    transition: new Audio("../assets/audio/transition.mp3"),
    levelUp: new Audio("../assets/audio/level-up.mp3"),
    openPopup: new Audio("../assets/audio/open-popup.mp3"),
    closePopup: new Audio("../assets/audio/close-popup.mp3"),
    footsteps: new Audio("../assets/audio/footstep.mp3")
};

let audioEnabled = localStorage.getItem("audioEnabled") !== "false";

sounds.bgm.loop = true;
sounds.footsteps.loop = true;

sounds.bgm.volume = 0.25;
sounds.click.volume = 0.5;
sounds.hover.volume = 0.25;
sounds.correct.volume = 0.75;
sounds.wrong.volume = 0.75;
sounds.reward.volume = 0.8;
sounds.collect.volume = 0.7;
sounds.found.volume = 0.7;
sounds.timer.volume = 0.8;
sounds.gameOver.volume = 0.85;
sounds.win.volume = 0.85;
sounds.portal.volume = 0.8;
sounds.transition.volume = 0.75;
sounds.levelUp.volume = 0.85;
sounds.openPopup.volume = 0.65;
sounds.closePopup.volume = 0.65;
sounds.footsteps.volume = 0.28;

function playSound(name) {
    if (!audioEnabled) return;

    const sound = sounds[name];
    if (!sound) return;

    try {
        sound.pause();
        sound.currentTime = 0;
        sound.play().catch(() => { });
    } catch (e) {
        console.log("Audio gagal:", name);
    }
}
document.addEventListener("click", () => {
    if (audioEnabled && sounds.bgm.paused) {
        sounds.bgm.play().catch(() => { });
    }
}, { once: true });

function startBGM() {
    if (!audioEnabled) return;
    if (!sounds.bgm) return;

    try {
        sounds.bgm.volume = 0.25;
        sounds.bgm.loop = true;
        sounds.bgm.load();

        const playPromise = sounds.bgm.play();

        if (playPromise !== undefined) {
            playPromise.catch(() => {
                console.log("BGM belum bisa diputar. Klik tombol Mulai Bermain dulu.");
            });
        }
    } catch (e) {
        console.log("BGM gagal diputar.");
    }
}

function stopBGM() {
    sounds.bgm.pause();
    sounds.bgm.currentTime = 0;
}

function pauseBGM() {
    sounds.bgm.pause();
}

function resumeBGM() {
    if (!audioEnabled) return;

    sounds.bgm.play().catch(() => { });
}

function startFootsteps() {
    if (!audioEnabled) return;

    sounds.footsteps.play().catch(() => { });
}

function stopFootsteps() {
    sounds.footsteps.pause();
    sounds.footsteps.currentTime = 0;
}

function setAudioEnabled(value) {
    audioEnabled = value;
    localStorage.setItem("audioEnabled", value ? "true" : "false");

    if (!audioEnabled) {
        Object.values(sounds).forEach(sound => {
            sound.pause();
            sound.currentTime = 0;
        });
    } else {
        startBGM();
    }
}

function toggleGlobalAudio() {
    setAudioEnabled(!audioEnabled);
    return audioEnabled;
}

function isAudioEnabled() {
    return audioEnabled;
}

function addButtonAudio() {
    document.querySelectorAll("button").forEach(button => {
        button.addEventListener("mouseenter", () => {
            playSound("hover");
        });

        button.addEventListener("click", () => {
            playSound("click");
        });
    });
}

window.addEventListener("load", () => {
    addButtonAudio();
});