let mazeConfig;
let targetTotal;
let selectedTools = [];
let playerPos = { x: 40, y: 40 };
let found = 0;
let score = Number(localStorage.getItem("labQuestScore") || 0);
let timeLeft = 0;
let activeTool = null;
let timerInterval = null;

const walls = [
    { x: 0, y: 0, w: 900, h: 20 }, { x: 0, y: 570, w: 900, h: 20 }, { x: 0, y: 0, w: 20, h: 590 }, { x: 880, y: 0, w: 20, h: 590 },
    { x: 70, y: 70, w: 270, h: 22 }, { x: 420, y: 70, w: 340, h: 22 },
    { x: 70, y: 135, w: 22, h: 300 }, { x: 160, y: 135, w: 260, h: 22 },
    { x: 480, y: 125, w: 22, h: 210 }, { x: 570, y: 135, w: 240, h: 22 },
    { x: 230, y: 220, w: 300, h: 22 }, { x: 640, y: 220, w: 22, h: 210 },
    { x: 100, y: 320, w: 280, h: 22 }, { x: 450, y: 330, w: 280, h: 22 },
    { x: 210, y: 420, w: 22, h: 125 }, { x: 300, y: 485, w: 300, h: 22 },
    { x: 720, y: 390, w: 22, h: 140 },
    { x: 760, y: 80, w: 22, h: 130 }, { x: 350, y: 360, w: 22, h: 110 },
    { x: 540, y: 440, w: 220, h: 22 }
];

const toolPositions = [
    { x: 805, y: 55 }, { x: 345, y: 105 }, { x: 65, y: 500 }, { x: 610, y: 510 }, { x: 795, y: 320 },
    { x: 140, y: 200 }, { x: 560, y: 105 }, { x: 735, y: 500 }, { x: 430, y: 285 }, { x: 245, y: 385 },
    { x: 820, y: 210 }, { x: 95, y: 455 }, { x: 505, y: 390 }, { x: 670, y: 55 }, { x: 380, y: 520 }
];

function startMazeGame(levelNumber) {
    mazeConfig = levelConfig[levelNumber];
    targetTotal = mazeConfig.target;
    timeLeft = mazeConfig.time;
    selectedTools = getRandomTools(targetTotal);

    document.getElementById("levelTitle").innerText = mazeConfig.title;
    document.getElementById("targetTotal").innerText = targetTotal;
    document.getElementById("score").innerText = score;

    renderWalls();
    renderPlayer();
    renderInventory();
    spawnTools();
    startTimer();
}

function renderWalls() {
    const maze = document.getElementById("maze");

    walls.forEach(w => {
        const div = document.createElement("div");
        div.className = "wall";
        div.style.left = w.x + "px";
        div.style.top = w.y + "px";
        div.style.width = w.w + "px";
        div.style.height = w.h + "px";
        maze.appendChild(div);
    });
}

function renderPlayer() {
    const player = document.getElementById("player");
    player.style.left = playerPos.x + "px";
    player.style.top = playerPos.y + "px";
}

function spawnTools() {
    const maze = document.getElementById("maze");

    selectedTools.forEach((tool, index) => {
        const pos = toolPositions[index];

        const el = document.createElement("div");
        el.className = "tool";
        el.dataset.id = tool.id;
        el.style.left = pos.x + "px";
        el.style.top = pos.y + "px";
        el.innerText = "🧪";

        maze.appendChild(el);
    });
}

function renderInventory() {
    const inv = document.getElementById("inventory");
    inv.innerHTML = "";

    selectedTools.forEach(tool => {
        const div = document.createElement("div");
        div.className = "inv-item";
        div.id = "inv-" + tool.id;
        div.innerText = "☐ ???";
        inv.appendChild(div);
    });
}

function move(dx, dy) {
    if (document.getElementById("popup").classList.contains("show")) return;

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

        const near =
            playerPos.x < tx + 40 &&
            playerPos.x + 38 > tx &&
            playerPos.y < ty + 40 &&
            playerPos.y + 38 > ty;

        if (near) {
            const id = Number(el.dataset.id);
            activeTool = selectedTools.find(t => t.id === id);

            if (!activeTool) return;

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

    const options = generateOptions(tool);
    const optionsBox = document.getElementById("options");
    optionsBox.innerHTML = "";

    options.forEach(name => {
        const btn = document.createElement("button");
        btn.className = "opt";
        btn.innerText = name;
        btn.onclick = () => answerTool(name);
        optionsBox.appendChild(btn);
    });
}

function generateOptions(correctTool) {
    const wrong = allTools
        .filter(t => t.id !== correctTool.id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map(t => t.name);

    return [...wrong, correctTool.name].sort(() => Math.random() - 0.5);
}

function answerTool(answer) {
    const feedback = document.getElementById("feedback");

    if (answer === activeTool.name) {
        feedback.style.color = "#22c55e";
        feedback.innerText = "✅ Benar! Alat berhasil diamankan.";

        score += mazeConfig.scorePerTool;
        found++;

        localStorage.setItem("labQuestScore", score);

        document.getElementById("score").innerText = score;
        document.getElementById("found").innerText = found;
        document.getElementById("inv-" + activeTool.id).innerText = "☑ " + activeTool.name;

        activeTool.element.remove();

        setTimeout(() => {
            closePopup();

            if (found >= targetTotal) {
                winGame();
            }
        }, 900);
    } else {
        feedback.style.color = "#ef4444";
        feedback.innerText = "❌ Salah. Perhatikan gambar dan petunjuk fungsi.";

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
    timerInterval = setInterval(() => {
        timeLeft--;

        const m = Math.floor(timeLeft / 60);
        const s = timeLeft % 60;

        document.getElementById("timer").innerText =
            `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            loseGame();
        }

        if (found >= targetTotal) {
            clearInterval(timerInterval);
        }
    }, 1000);
}

function winGame() {
    clearInterval(timerInterval);

    showResult(
        mazeConfig.completeTitle,
        mazeConfig.completeText,
        mazeConfig.completeButton,
        mazeConfig.nextPage
    );
}

function loseGame() {
    showResult(
        "⏱ WAKTU HABIS",
        "Kamu belum menemukan semua alat. Silakan coba lagi.",
        "COBA LAGI",
        mazeConfig.retryPage
    );
}

function showResult(title, text, btn, link) {
    document.getElementById("result").classList.add("show");
    document.getElementById("resultTitle").innerText = title;
    document.getElementById("resultText").innerText = text;
    document.getElementById("resultBtn").innerText = btn;
    document.getElementById("resultBtn").onclick = () => window.location.href = link;
}

document.addEventListener("keydown", e => {
    if (e.key === "ArrowUp" || e.key.toLowerCase() === "w") move(0, -20);
    if (e.key === "ArrowDown" || e.key.toLowerCase() === "s") move(0, 20);
    if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") move(-20, 0);
    if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") move(20, 0);
});