const MAX_LIVES = 3;
const STORAGE_KEY = "level2SavedState";

const FALLBACK_TOOLS = [
    {
        id: 1,
        name: "Labu Ukur",
        function: "Menampung dan mencampur larutan kimia dengan volume tertentu.",
        image: "../assets/images/tools/labu-ukur.png"
    },
    {
        id: 2,
        name: "Tabung Reaksi",
        function: "Menampung larutan dalam jumlah sedikit untuk percobaan.",
        image: "../assets/images/tools/tabung-reaksi.png"
    },
    {
        id: 3,
        name: "Beker Gelas",
        function: "Menampung bahan kimia atau larutan dalam jumlah banyak.",
        image: "../assets/images/tools/beker-gelas.png"
    },
    {
        id: 4,
        name: "Erlenmeyer",
        function: "Menampung dan mencampur larutan agar tidak mudah tumpah.",
        image: "../assets/images/tools/erlenmeyer.png"
    },
    {
        id: 5,
        name: "Pipet Tetes",
        function: "Mengambil dan memindahkan larutan dalam jumlah tetesan kecil.",
        image: "../assets/images/tools/pipet-tetes.png"
    },
    {
        id: 6,
        name: "Gelas Ukur",
        function: "Mengukur volume larutan secara perkiraan.",
        image: "../assets/images/tools/gelas-ukur.png"
    },
    {
        id: 7,
        name: "Corong",
        function: "Membantu menuangkan cairan ke wadah bermulut kecil.",
        image: "../assets/images/tools/corong.png"
    },
    {
        id: 8,
        name: "Rak Tabung Reaksi",
        function: "Menempatkan tabung reaksi agar tetap berdiri.",
        image: "../assets/images/tools/rak-tabung-reaksi.png"
    },
    {
        id: 9,
        name: "Kawat Kasa",
        function: "Sebagai alas penyebaran panas saat pemanasan.",
        image: "../assets/images/tools/kawat-kasa.png"
    },
    {
        id: 10,
        name: "Pembakar Spirtus",
        function: "Memanaskan bahan atau larutan di laboratorium.",
        image: "../assets/images/tools/pembakar-spirtus.png"
    }
];

window.FALLBACK_TOOLS = FALLBACK_TOOLS;

let selectedTool = null;
let score = Number(localStorage.getItem("labQuestScore") || 0);
let life = MAX_LIVES;
let progress = 0;
let gameEnded = false;

let selectedTools = [];
let shuffledFunctions = [];
let matchedIds = [];
let audioEnabled = localStorage.getItem("audioEnabled") !== "false";

function checkLevel2Access() {
    const level1Done = localStorage.getItem("level1Done") === "true";
    const level2Unlocked = localStorage.getItem("level2Unlocked") === "true";

    if (!level1Done || !level2Unlocked) {
        gameEnded = true;
        stopGameBGM();

        const lockOverlay = document.getElementById("lockOverlay");
        if (lockOverlay) {
            lockOverlay.classList.add("show");
        }

        return false;
    }

    return true;
}

function getToolData() {
    if (
        typeof window.allTools !== "undefined" &&
        Array.isArray(window.allTools) &&
        window.allTools.length > 0
    ) {
        return window.allTools;
    }

    if (
        typeof allTools !== "undefined" &&
        Array.isArray(allTools) &&
        allTools.length > 0
    ) {
        return allTools;
    }

    return FALLBACK_TOOLS;
}

function getRandomToolsLevel2(total) {
    const data = getToolData();

    const cleanData = data.filter(item =>
        item &&
        item.id !== undefined &&
        item.name &&
        item.function
    );

    const shuffled = [...cleanData].sort(() => Math.random() - 0.5);

    if (shuffled.length >= total) {
        return shuffled.slice(0, total);
    }

    return [...FALLBACK_TOOLS].slice(0, total);
}

function updateAudioButton() {
    const btn = document.getElementById("audioToggle");
    if (!btn) return;

    btn.innerText = audioEnabled ? "🔊 Audio ON" : "🔇 Audio OFF";
    btn.classList.toggle("off", !audioEnabled);
}

function toggleAudio() {
    audioEnabled = !audioEnabled;
    localStorage.setItem("audioEnabled", audioEnabled ? "true" : "false");

    updateAudioButton();

    if (audioEnabled) {
        playGameSound("click");
        startGameBGM();
    } else {
        stopGameBGM();
    }
}

function playGameSound(name) {
    if (!audioEnabled) return;

    if (typeof playSound === "function") {
        playSound(name);
    }
}

function startGameBGM() {
    if (!audioEnabled) return;

    if (typeof startBGM === "function") {
        startBGM();
    }
}

function stopGameBGM() {
    if (typeof stopBGM === "function") {
        stopBGM();
    }
}

function saveLevel2State() {
    if (gameEnded && localStorage.getItem("level2Done") !== "true") return;

    const data = {
        score,
        life,
        progress,
        selectedTools,
        shuffledFunctions,
        matchedIds,
        gameEnded
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function isValidState(data) {
    return data &&
        Array.isArray(data.selectedTools) &&
        Array.isArray(data.shuffledFunctions) &&
        Array.isArray(data.matchedIds) &&
        data.selectedTools.length === 10 &&
        data.shuffledFunctions.length === 10 &&
        data.selectedTools.every(item => item && item.id !== undefined && item.name && item.function) &&
        data.shuffledFunctions.every(item => item && item.id !== undefined && item.name && item.function);
}

function loadLevel2State() {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return false;

    try {
        const data = JSON.parse(saved);

        if (!isValidState(data)) {
            localStorage.removeItem(STORAGE_KEY);
            return false;
        }

        selectedTools = data.selectedTools;
        shuffledFunctions = data.shuffledFunctions;
        matchedIds = data.matchedIds;

        score = Number(data.score ?? score);
        life = Number(data.life ?? MAX_LIVES);
        progress = Number(data.progress ?? matchedIds.length);
        gameEnded = Boolean(data.gameEnded ?? false);

        if (life <= 0 && localStorage.getItem("level2Done") !== "true") {
            localStorage.removeItem(STORAGE_KEY);
            return false;
        }

        if (progress >= 10 && localStorage.getItem("level2Done") !== "true") {
            progress = matchedIds.length;
        }

        return true;

    } catch (error) {
        localStorage.removeItem(STORAGE_KEY);
        return false;
    }
}

function resetLevel2State() {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem("level2Done");

    score = Number(localStorage.getItem("labQuestScore") || 0);
    life = MAX_LIVES;
    progress = 0;
    matchedIds = [];
    selectedTool = null;
    gameEnded = false;

    selectedTools = getRandomToolsLevel2(10);
    shuffledFunctions = [...selectedTools].sort(() => Math.random() - 0.5);

    localStorage.setItem("level2Progress", "0");
    localStorage.setItem("level2Lives", String(MAX_LIVES));
    localStorage.setItem("level2Status", "playing");

    saveLevel2State();
}

function initState() {
    const loaded = loadLevel2State();

    if (!loaded) {
        resetLevel2State();
    }

    selectedTool = null;

    localStorage.setItem("currentLevel", "2");

    if (localStorage.getItem("level2Done") !== "true") {
        localStorage.setItem("level2Status", "playing");
        gameEnded = false;
    }

    updateHUD();
}

function updateHUD() {
    const scoreEl = document.getElementById("score");
    const progressEl = document.getElementById("progress");
    const lifeEl = document.getElementById("life");

    if (scoreEl) scoreEl.innerText = score;
    if (progressEl) progressEl.innerText = progress;
    if (lifeEl) lifeEl.innerText = `${life}/${MAX_LIVES}`;

    localStorage.setItem("level2Lives", String(life));
    localStorage.setItem("level2Progress", String(progress));
}

function updateLifeDisplay() {
    updateHUD();
    saveLevel2State();
}

function reduceLife() {
    if (gameEnded) return;

    life = Math.max(0, life - 1);
    updateLifeDisplay();

    if (life <= 0) {
        setTimeout(showLose, 700);
    }
}

function renderGame() {
    const toolsBox = document.getElementById("toolsBox");
    const functionsBox = document.getElementById("functionsBox");

    if (!toolsBox || !functionsBox) {
        console.error("Element toolsBox atau functionsBox tidak ditemukan.");
        return;
    }

    toolsBox.innerHTML = "";
    functionsBox.innerHTML = "";

    if (!selectedTools.length || !shuffledFunctions.length) {
        toolsBox.innerHTML = `<button class="card wrong" type="button">Data alat tidak ditemukan.</button>`;
        functionsBox.innerHTML = `<button class="card wrong" type="button">Data fungsi tidak ditemukan.</button>`;
        return;
    }

    selectedTools.forEach(tool => {
        const div = document.createElement("button");
        div.type = "button";
        div.className = "card tool-card";
        div.dataset.id = String(tool.id);

        div.innerHTML = `
            <img
                src="${tool.image || "../assets/images/tools/default.png"}"
                class="tool-card-img"
                onerror="this.src='../assets/images/tools/default.png'"
                alt="${tool.name}"
            >
            <div class="tool-info">
                <span>${tool.name}</span>
            </div>
        `;

        if (matchedIds.map(String).includes(String(tool.id))) {
            div.classList.add("correct", "disabled");
            div.disabled = true;
        } else {
            div.onclick = () => selectTool(div, tool);
        }

        toolsBox.appendChild(div);
    });

    shuffledFunctions.forEach(tool => {
        const div = document.createElement("button");
        div.type = "button";
        div.className = "card function-card";
        div.innerText = tool.function;
        div.dataset.id = String(tool.id);

        if (matchedIds.map(String).includes(String(tool.id))) {
            div.classList.add("correct", "disabled");
            div.disabled = true;
        } else {
            div.onclick = () => checkMatch(div, tool);
        }

        functionsBox.appendChild(div);
    });
}

function selectTool(element, tool) {
    if (gameEnded || element.disabled || element.classList.contains("correct")) return;

    playGameSound("click");

    document.querySelectorAll("#toolsBox .card").forEach(card => {
        if (!card.classList.contains("correct")) {
            card.classList.remove("active");
        }
    });

    element.classList.add("active");
    selectedTool = tool;

    showFeedback(`Dipilih: ${tool.name}. Sekarang klik fungsi yang sesuai.`, "#67e8f9");
}

function clearSelectedTool() {
    selectedTool = null;

    document.querySelectorAll("#toolsBox .card").forEach(card => {
        if (!card.classList.contains("correct")) {
            card.classList.remove("active");
        }
    });
}

function checkMatch(element, functionTool) {
    if (gameEnded || element.disabled || element.classList.contains("correct")) return;

    if (!selectedTool) {
        showFeedback("Pilih nama alat terlebih dahulu!", "#facc15");
        playGameSound("wrong");
        return;
    }

    const selectedElement = document.querySelector(
        `#toolsBox .card[data-id='${String(selectedTool.id)}']`
    );

    if (!selectedElement) {
        clearSelectedTool();
        showFeedback("Data alat tidak ditemukan. Pilih ulang alat.", "#facc15");
        return;
    }

    if (String(selectedTool.id) === String(functionTool.id)) {
        element.classList.add("correct", "disabled");
        selectedElement.classList.add("correct", "disabled");

        element.disabled = true;
        selectedElement.disabled = true;
        element.onclick = null;
        selectedElement.onclick = null;

        if (!matchedIds.map(String).includes(String(selectedTool.id))) {
            matchedIds.push(selectedTool.id);
        }

        score += 20;
        progress = matchedIds.length;

        localStorage.setItem("labQuestScore", String(score));

        updateHUD();
        clearSelectedTool();
        saveLevel2State();

        showFeedback("✅ Benar! Fungsi cocok.", "#22c55e");
        playGameSound("correct");

        if (progress >= 10) {
            setTimeout(showWin, 700);
        }

    } else {
        score = Math.max(0, score - 5);
        localStorage.setItem("labQuestScore", String(score));

        element.classList.add("wrong");
        selectedElement.classList.add("wrong");

        setTimeout(() => {
            element.classList.remove("wrong");
            selectedElement.classList.remove("wrong");
        }, 500);

        reduceLife();
        updateHUD();
        saveLevel2State();

        showFeedback("❌ Salah! Nyawa berkurang. Pilih alat lagi.", "#ef4444");
        playGameSound("wrong");

        clearSelectedTool();
    }
}

function showFeedback(text, color) {
    const feedback = document.getElementById("feedback");

    if (!feedback) return;

    feedback.innerText = text;
    feedback.style.color = color;

    clearTimeout(window.feedbackTimer);

    window.feedbackTimer = setTimeout(() => {
        feedback.innerText = "";
    }, 1800);
}

function showWin() {
    if (gameEnded && localStorage.getItem("level2Done") === "true") return;

    gameEnded = true;

    localStorage.setItem("level2Done", "true");
    localStorage.setItem("level2Status", "done");
    localStorage.setItem("level2Progress", "10");
    localStorage.setItem("level3Unlocked", "true");
    localStorage.setItem("currentLevel", "3");

    saveLevel2State();

    if (typeof setProgress === "function") {
        setProgress(70);
    } else {
        localStorage.setItem("progress", "70");
    }

    if (typeof unlockBadge === "function") {
        unlockBadge("function_master", "Function Master", "🔗");
    }

    stopGameBGM();
    playGameSound("win");

    const result = document.getElementById("result");
    const title = document.getElementById("resultTitle");
    const text = document.getElementById("resultText");
    const btn = document.getElementById("resultBtn");

    if (result) result.classList.add("show");
    if (title) title.innerText = "🎉 LEVEL 2 COMPLETE";
    if (text) {
        text.innerText =
            "Kamu berhasil mencocokkan nama alat dengan fungsinya. Level 3 sudah terbuka.";
    }

    if (btn) {
        btn.innerText = "LANJUT LEVEL 3";
        btn.onclick = () => {
            playGameSound("click");
            localStorage.setItem("level3Unlocked", "true");

            if (typeof goWithLoading === "function") {
                goWithLoading("level3.html", "Memasuki Level 3...");
            } else {
                window.location.href = "level3.html";
            }
        };
    }
}

function showLose() {
    if (gameEnded) return;

    gameEnded = true;

    localStorage.setItem("level2Status", "failed");
    saveLevel2State();

    stopGameBGM();
    playGameSound("gameOver");

    const result = document.getElementById("result");
    const title = document.getElementById("resultTitle");
    const text = document.getElementById("resultText");
    const btn = document.getElementById("resultBtn");

    if (result) result.classList.add("show");
    if (title) title.innerText = "💥 NYAWA HABIS";
    if (text) {
        text.innerText =
            "Nyawa kamu habis. Ulangi Level 2 untuk membuka Level 3.";
    }

    if (btn) {
        btn.innerText = "ULANGI LEVEL 2";
        btn.onclick = () => {
            playGameSound("click");
            resetLevel2State();
            location.reload();
        };
    }
}

function saveLevelExit() {
    playGameSound("click");
    saveLevel2State();

    if (typeof goWithLoading === "function") {
        goWithLoading("dashboard.html", "Kembali ke Dashboard...");
    } else {
        window.location.href = "dashboard.html";
    }
}

function scaleGame() {
    const stage = document.querySelector(".stage");
    if (!stage) return;

    if (window.innerWidth <= 900) {
        stage.style.transform = "none";
        stage.style.transformOrigin = "center center";
        return;
    }

    const scaleX = window.innerWidth / 1280;
    const scaleY = window.innerHeight / 720;
    const scale = Math.min(scaleX, scaleY, 1);

    stage.style.transformOrigin = "center center";
    stage.style.transform = `scale(${scale})`;
}

function validateSavedState() {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return;

    try {
        const data = JSON.parse(saved);

        if (!isValidState(data)) {
            localStorage.removeItem(STORAGE_KEY);
            localStorage.removeItem("level2Done");
        }
    } catch {
        localStorage.removeItem(STORAGE_KEY);
        localStorage.removeItem("level2Done");
    }
}

window.addEventListener("load", () => {
    validateSavedState();

    scaleGame();
    updateAudioButton();

    if (!checkLevel2Access()) return;

    initState();
    renderGame();

    if (audioEnabled && localStorage.getItem("level2Done") !== "true") {
        startGameBGM();
    }

    if (progress >= 10 && localStorage.getItem("level2Done") === "true") {
        showWin();
    }

    if ("serviceWorker" in navigator) {
        navigator.serviceWorker
            .register("../service-worker.js")
            .catch(() => {
                console.log("Service Worker belum ditemukan.");
            });
    }
});

window.addEventListener("resize", scaleGame);
window.addEventListener("orientationchange", scaleGame);