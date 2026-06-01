let mazeConfig = null;
let targetTotal = 0;
let selectedTools = [];
let playerPos = { x: 40, y: 40 };
let found = 0;
let score = Number(localStorage.getItem("labQuestScore") || 0);
let timeLeft = 900;
let activeTool = null;
let timerInterval = null;
let currentLevel = 1;
let foundTools = [];
let gameStarted = false;
let gameEnded = false;

const fallbackLevelConfig = {
    1: {
        title: "Level 1 - Labirin",
        target: 5,
        time: 900,
        scorePerTool: 10,
        completeTitle: "🎉 Level 1 Selesai!",
        completeText: "Kamu berhasil menemukan semua alat laboratorium.",
        completeButton: "Lanjut Level 2",
        nextPage: "level2.html",
        retryPage: "level1.html"
    }
};

const fallbackTools = [
    {
        id: 1,
        name: "Labu Ukur",
        function: "Mengukur volume larutan dengan tepat.",
        image: "../assets/images/tools/labu-ukur.png"
    },
    {
        id: 2,
        name: "Tabung Reaksi",
        function: "Menampung larutan dalam jumlah sedikit.",
        image: "../assets/images/tools/tabung-reaksi.png"
    },
    {
        id: 3,
        name: "Beker Gelas",
        function: "Menampung dan mencampur larutan.",
        image: "../assets/images/tools/beker-gelas.png"
    },
    {
        id: 4,
        name: "Pipet Tetes",
        function: "Mengambil larutan dalam jumlah kecil.",
        image: "../assets/images/tools/pipet-tetes.png"
    },
    {
        id: 5,
        name: "Erlenmeyer",
        function: "Mencampur larutan agar tidak mudah tumpah.",
        image: "../assets/images/tools/erlenmeyer.png"
    }
];

const walls = [
    { x: 0, y: 0, w: 900, h: 20 },
    { x: 0, y: 570, w: 900, h: 20 },
    { x: 0, y: 0, w: 20, h: 590 },
    { x: 880, y: 0, w: 20, h: 590 },

    { x: 70, y: 70, w: 270, h: 22 },
    { x: 420, y: 70, w: 340, h: 22 },
    { x: 70, y: 135, w: 22, h: 300 },
    { x: 160, y: 135, w: 260, h: 22 },
    { x: 480, y: 125, w: 22, h: 210 },
    { x: 570, y: 135, w: 240, h: 22 },
    { x: 230, y: 220, w: 300, h: 22 },
    { x: 640, y: 220, w: 22, h: 210 },
    { x: 100, y: 320, w: 280, h: 22 },
    { x: 450, y: 330, w: 280, h: 22 },
    { x: 210, y: 420, w: 22, h: 125 },
    { x: 300, y: 485, w: 300, h: 22 },
    { x: 720, y: 390, w: 22, h: 140 },
    { x: 760, y: 80, w: 22, h: 130 },
    { x: 350, y: 360, w: 22, h: 110 },
    { x: 540, y: 440, w: 220, h: 22 }
];

const toolPositions = [
    { x: 805, y: 55 },
    { x: 345, y: 105 },
    { x: 65, y: 500 },
    { x: 610, y: 510 },
    { x: 795, y: 320 }
];

function getToolsData() {
    if (typeof allTools !== "undefined" && Array.isArray(allTools) && allTools.length > 0) {
        return allTools;
    }

    return fallbackTools;
}

function getLevelConfig(levelNumber) {
    if (typeof levelConfig !== "undefined" && levelConfig[levelNumber]) {
        return levelConfig[levelNumber];
    }

    return fallbackLevelConfig[levelNumber];
}

function getRandomTools(total) {
    const tools = getToolsData();
    return [...tools].sort(() => Math.random() - 0.5).slice(0, total);
}

function prepareMazeGame(levelNumber = 1) {
    currentLevel = levelNumber;
    mazeConfig = getLevelConfig(levelNumber);

    if (!mazeConfig) {
        alert("Level config tidak ditemukan.");
        return;
    }

    targetTotal = mazeConfig.target || 5;
    timeLeft = mazeConfig.time || 900;
    found = 0;
    foundTools = [];
    playerPos = { x: 40, y: 40 };
    activeTool = null;
    gameStarted = false;
    gameEnded = false;

    selectedTools = getRandomTools(targetTotal);

    document.getElementById("levelTitle").innerText = mazeConfig.title || "Level 1";
    document.getElementById("targetTotal").innerText = targetTotal;
    document.getElementById("found").innerText = found;
    document.getElementById("score").innerText = score;

    renderWalls();
    renderPlayer();
    renderInventory();
    spawnTools();
    updateTimerText();
}

function startMazeGame(levelNumber = 1) {
    if (!mazeConfig) {
        prepareMazeGame(levelNumber);
    }

    if (gameStarted) return;

    gameStarted = true;
    gameEnded = false;
    startTimer();

    console.log("Maze game berhasil dimulai.");
}

function renderWalls() {
    const maze = document.getElementById("maze");
    document.querySelectorAll(".wall").forEach(el => el.remove());

    walls.forEach(w => {
        const wall = document.createElement("div");
        wall.className = "wall";
        wall.style.left = w.x + "px";
        wall.style.top = w.y + "px";
        wall.style.width = w.w + "px";
        wall.style.height = w.h + "px";
        maze.appendChild(wall);
    });
}

function renderPlayer() {
    const player = document.getElementById("player");
    player.style.left = playerPos.x + "px";
    player.style.top = playerPos.y + "px";
}

function renderInventory() {
    const inventory = document.getElementById("inventory");
    inventory.innerHTML = "";

    selectedTools.forEach(tool => {
        const item = document.createElement("div");
        item.className = "inv-item";
        item.id = "inv-" + tool.id;
        item.innerText = foundTools.includes(tool.id) ? "☑ " + tool.name : "☐ ???";
        inventory.appendChild(item);
    });
}

function spawnTools() {
    const maze = document.getElementById("maze");
    document.querySelectorAll(".tool").forEach(el => el.remove());

    selectedTools.forEach((tool, index) => {
        const pos = toolPositions[index];
        if (!pos) return;

        const el = document.createElement("div");
        el.className = "tool";
        el.dataset.id = tool.id;
        el.style.left = pos.x + "px";
        el.style.top = pos.y + "px";
        el.innerText = "🧪";
        maze.appendChild(el);
    });
}

function move(dx, dy) {
    if (!gameStarted || gameEnded) return;

    const popup = document.getElementById("popup");
    const result = document.getElementById("result");

    if (popup.classList.contains("show")) return;
    if (result.classList.contains("show")) return;

    const next = {
        x: playerPos.x + dx,
        y: playerPos.y + dy
    };

    if (next.x < 20 || next.y < 20 || next.x > 840 || next.y > 530) return;
    if (isColliding(next.x, next.y, 38, 38)) return;

    playerPos = next;
    renderPlayer();
    checkToolCollision();
}

function isColliding(x, y, w, h) {
    return walls.some(wall => {
        return x < wall.x + wall.w &&
            x + w > wall.x &&
            y < wall.y + wall.h &&
            y + h > wall.y;
    });
}

function checkToolCollision() {
    document.querySelectorAll(".tool").forEach(el => {
        const tx = parseInt(el.style.left);
        const ty = parseInt(el.style.top);

        const hit =
            playerPos.x < tx + 42 &&
            playerPos.x + 38 > tx &&
            playerPos.y < ty + 42 &&
            playerPos.y + 38 > ty;

        if (hit) {
            const id = Number(el.dataset.id);
            activeTool = selectedTools.find(t => t.id === id);

            if (!activeTool) return;
            if (foundTools.includes(activeTool.id)) return;

            activeTool.element = el;
            openQuestion(activeTool);
        }
    });
}

function openQuestion(tool) {
    document.getElementById("popup").classList.add("show");
    document.getElementById("popupImage").src = tool.image;
    document.getElementById("feedback").innerText = "";

    const hint = document.getElementById("hint");
    if (hint) {
        hint.innerText = "Petunjuk fungsi: " + tool.function;
    }

    const optionsBox = document.getElementById("options");
    optionsBox.innerHTML = "";

    generateOptions(tool).forEach(name => {
        const btn = document.createElement("button");
        btn.className = "opt";
        btn.innerText = name;
        btn.onclick = () => answerTool(name);
        optionsBox.appendChild(btn);
    });
}

function generateOptions(correctTool) {
    const tools = getToolsData();

    const wrong = tools
        .filter(t => t.id !== correctTool.id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map(t => t.name);

    return [...wrong, correctTool.name].sort(() => Math.random() - 0.5);
}

function answerTool(answer) {
    const feedback = document.getElementById("feedback");

    if (!activeTool || gameEnded) return;

    if (answer === activeTool.name) {
        feedback.style.color = "#22c55e";
        feedback.innerText = "✅ Benar! Alat berhasil masuk inventory.";

        score += mazeConfig.scorePerTool || 10;
        foundTools.push(activeTool.id);
        found = foundTools.length;

        localStorage.setItem("labQuestScore", score);

        document.getElementById("score").innerText = score;
        document.getElementById("found").innerText = found;

        const inv = document.getElementById("inv-" + activeTool.id);
        if (inv) inv.innerText = "☑ " + activeTool.name;

        if (activeTool.element) {
            activeTool.element.remove();
        }

        setTimeout(() => {
            closePopup();

            if (found >= targetTotal) {
                winGame();
            }
        }, 700);

    } else {
        feedback.style.color = "#ef4444";
        feedback.innerText = "❌ Salah. Coba pilih jawaban yang benar.";

        score = Math.max(0, score - 5);
        localStorage.setItem("labQuestScore", score);
        document.getElementById("score").innerText = score;
    }
}

function closePopup() {
    document.getElementById("popup").classList.remove("show");
    activeTool = null;
}

function startTimer() {
    clearInterval(timerInterval);

    timerInterval = setInterval(() => {
        if (!gameStarted || gameEnded) return;

        timeLeft--;
        updateTimerText();

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            loseGame();
        }
    }, 1000);
}

function updateTimerText() {
    const m = Math.floor(timeLeft / 60);
    const s = timeLeft % 60;

    document.getElementById("timer").innerText =
        `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function winGame() {
    if (gameEnded) return;

    gameEnded = true;
    gameStarted = false;
    clearInterval(timerInterval);

    localStorage.setItem("level1Done", "true");
    localStorage.setItem("level1Status", "done");
    localStorage.setItem("level2Unlocked", "true");
    localStorage.setItem("currentLevel", "2");

    if (typeof setProgress === "function") {
        setProgress(50);
    }

    if (typeof unlockBadge === "function") {
        unlockBadge("tool_hunter", "Tool Hunter", "🧪");
    }

    showResult(
        mazeConfig.completeTitle,
        mazeConfig.completeText + "\n\nSkor: " + score,
        mazeConfig.completeButton,
        mazeConfig.nextPage
    );
}

function loseGame() {
    if (gameEnded) return;

    gameEnded = true;
    gameStarted = false;
    clearInterval(timerInterval);

    showResult(
        "⏱ Waktu Habis",
        "Kamu belum menemukan semua alat. Silakan coba lagi.",
        "Coba Lagi",
        mazeConfig.retryPage || "level1.html"
    );
}

function showResult(title, text, btn, link) {
    const result = document.getElementById("result");

    result.classList.add("show");
    document.getElementById("resultTitle").innerText = title;
    document.getElementById("resultText").innerText = text;
    document.getElementById("resultBtn").innerText = btn;
    document.getElementById("resultBtn").onclick = () => {
        window.location.href = link;
    };
}

document.addEventListener("keydown", e => {
    if (!gameStarted || gameEnded) return;

    if (e.key === "ArrowUp" || e.key.toLowerCase() === "w") move(0, -20);
    if (e.key === "ArrowDown" || e.key.toLowerCase() === "s") move(0, 20);
    if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") move(-20, 0);
    if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") move(20, 0);
});