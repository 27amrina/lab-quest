function setProgress(value) {
    const oldProgress = getProgress();
    const newProgress = Math.max(oldProgress, value);

    localStorage.setItem("learningProgress", newProgress);
}

function getProgress() {
    return Number(localStorage.getItem("learningProgress") || 0);
}

function unlockBadge(id, name, icon) {
    const badges = JSON.parse(localStorage.getItem("badges") || "[]");

    const exists = badges.find(badge => badge.id === id);

    if (!exists) {
        badges.push({ id, name, icon });
        localStorage.setItem("badges", JSON.stringify(badges));
        showBadgePopup(name, icon);
    }
}

function getBadges() {
    return JSON.parse(localStorage.getItem("badges") || "[]");
}

/* ===============================
   SISTEM LOCK / UNLOCK HALAMAN
================================ */

function unlockFeature(key) {
    const unlocked = JSON.parse(localStorage.getItem("unlockedFeatures") || "{}");

    unlocked[key] = true;

    localStorage.setItem("unlockedFeatures", JSON.stringify(unlocked));
}

function isUnlocked(key) {
    const unlocked = JSON.parse(localStorage.getItem("unlockedFeatures") || "{}");

    return unlocked[key] === true;
}

function lockPage(requiredKey, redirectPage, message) {
    if (!isUnlocked(requiredKey)) {
        alert(message);
        window.location.href = redirectPage;
    }
}

/* ===============================
   POPUP BADGE
================================ */

function showBadgePopup(name, icon) {
    if (typeof playSound === "function") {
        playSound("reward");
    }

    const popup = document.createElement("div");

    popup.className = "badge-popup";

    popup.innerHTML = `
        <div style="
            position:fixed;
            inset:0;
            background:rgba(2,6,23,.75);
            display:flex;
            justify-content:center;
            align-items:center;
            z-index:9999;
        ">
            <div style="
                width:420px;
                background:#0f172a;
                color:white;
                border:3px solid #22d3ee;
                border-radius:28px;
                padding:34px;
                text-align:center;
                box-shadow:0 0 40px rgba(34,211,238,.4);
            ">
                <div style="font-size:70px;margin-bottom:14px;">${icon}</div>
                <h1 style="color:#67e8f9;margin-bottom:12px;">Badge Unlocked!</h1>
                <h2>${name}</h2>
                <button onclick="this.closest('.badge-popup').remove()" style="
                    margin-top:24px;
                    border:none;
                    padding:14px 30px;
                    border-radius:16px;
                    background:linear-gradient(135deg,#22c55e,#06b6d4);
                    color:white;
                    font-size:18px;
                    font-weight:900;
                    cursor:pointer;
                ">OK</button>
            </div>
        </div>
    `;

    document.body.appendChild(popup);
}












// function setProgress(value) {
//     localStorage.setItem("learningProgress", value);
// }

// function getProgress() {
//     return Number(localStorage.getItem("learningProgress") || 0);
// }

// function unlockBadge(id, name, icon) {
//     const badges = JSON.parse(localStorage.getItem("badges") || "[]");

//     const exists = badges.find(badge => badge.id === id);

//     if (!exists) {
//         badges.push({ id, name, icon });
//         localStorage.setItem("badges", JSON.stringify(badges));
//         showBadgePopup(name, icon);
//     }
// }

// function getBadges() {
//     return JSON.parse(localStorage.getItem("badges") || "[]");
// }

// function showBadgePopup(name, icon) {
//     if (typeof playSound === "function") {
//         playSound("reward");
//     }
//     const popup = document.createElement("div");

//     popup.innerHTML = `
//     <div style="
//       position:fixed;
//       inset:0;
//       background:rgba(2,6,23,.75);
//       display:flex;
//       justify-content:center;
//       align-items:center;
//       z-index:9999;
//     ">
//       <div style="
//         width:420px;
//         background:#0f172a;
//         color:white;
//         border:3px solid #22d3ee;
//         border-radius:28px;
//         padding:34px;
//         text-align:center;
//         box-shadow:0 0 40px rgba(34,211,238,.4);
//       ">
//         <div style="font-size:70px;margin-bottom:14px;">${icon}</div>
//         <h1 style="color:#67e8f9;margin-bottom:12px;">Badge Unlocked!</h1>
//         <h2>${name}</h2>
//         <button onclick="this.closest('.badge-popup').remove()" style="
//           margin-top:24px;
//           border:none;
//           padding:14px 30px;
//           border-radius:16px;
//           background:linear-gradient(135deg,#22c55e,#06b6d4);
//           color:white;
//           font-size:18px;
//           font-weight:900;
//           cursor:pointer;
//         ">OK</button>
//       </div>
//     </div>
//   `;


//     popup.className = "badge-popup";
//     document.body.appendChild(popup);
// }