// const levelConfig = {
//     1: {
//         title: "LEVEL 1 — Lost Laboratory Tools",
//         target: 5,
//         time: 15 * 60,
//         nextPage: "level2.html"
//     },
//     2: {
//         title: "LEVEL 2 — Deeper Laboratory Maze",
//         target: 10,
//         time: 15 * 60,
//         nextPage: "level3.html"
//     },
//     3: {
//         title: "LEVEL 3 — Final Chemical Maze",
//         target: 15,
//         time: 15 * 60,
//         nextPage: "evaluasi.html"
//     }
// };


const levelConfig = {
    1: {
        title: "LEVEL 1 — LOST LABORATORY TOOLS",
        target: 5,
        time: 15 * 60,
        scorePerTool: 20,
        nextPage: "level2.html",
        retryPage: "level1.html",
        completeTitle: "🎉 LEVEL 1 COMPLETE",
        completeText: "Kamu berhasil menemukan 5 alat laboratorium yang hilang.",
        completeButton: "LANJUT LEVEL 2"
    },

    2: {
        title: "LEVEL 2 — DEEPER LABORATORY MAZE",
        target: 10,
        time: 15 * 60,
        scorePerTool: 25,
        nextPage: "level3.html",
        retryPage: "level2.html",
        completeTitle: "🎉 LEVEL 2 COMPLETE",
        completeText: "Kamu berhasil menemukan 10 alat laboratorium.",
        completeButton: "LANJUT LEVEL 3"
    },

    3: {
        title: "LEVEL 3 — FINAL CHEMICAL MAZE",
        target: 15,
        time: 15 * 60,
        scorePerTool: 30,
        nextPage: "evaluasi.html",
        retryPage: "level3.html",
        completeTitle: "🏆 FINAL MAZE COMPLETE",
        completeText: "Kamu berhasil menemukan 15 alat laboratorium. Lanjutkan ke evaluasi final.",
        completeButton: "LANJUT EVALUASI"
    }
};