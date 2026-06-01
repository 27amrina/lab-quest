const CACHE_NAME = "labyrinth-chemical-tools-v5";

const FILES_TO_CACHE = [
    "./",
    "./index.html",
    "./home.html",
    "./manifest.json",

    "./pages/story.html",
    "./pages/pemahaman.html",
    "./pages/materi.html",
    "./pages/mini-quiz.html",
    "./pages/mission-start.html",
    "./pages/level1.html",
    "./pages/level2.html",
    "./pages/level3.html",
    "./pages/evaluasi.html",
    "./pages/sertifikat.html",
    "./pages/leaderboard.html",
    "./pages/profil-guru.html",
    "./pages/petunjuk.html",
    "./pages/referensi.html",
    "./pages/dashboard.html",
    "./pages/result-page.html",
    "./pages/tentang-aplikasi.html",
    "./pages/teacher-mode.html",

    "./js/tools-data.js",
    "./js/level-config.js",
    "./js/maze-engine.js",
    "./js/progress-system.js",
    "./js/audio-system.js",
    "./js/transition.js",

    "./css/maze.css",

    "./assets/video/Opening Lomba.mp4",

    "./assets/audio/click.mp3",
    "./assets/audio/correct.mp3",
    "./assets/audio/wrong.mp3",
    "./assets/audio/reward.mp3",
    "./assets/audio/win.mp3",

    "./assets/images/logo-btikp.png",
    "./assets/images/logo-sekolah.png",
    "./assets/images/profesor-kimia.png",
    "./assets/images/lab-modern.jpg",
    "./assets/images/lab-rusak.png",
    "./assets/images/labirin-bg.png",

    "./assets/images/tools/labu-ukur.png",
    "./assets/images/tools/tabung-reaksi.png",
    "./assets/images/tools/beker-gelas.png",
    "./assets/images/tools/gelas-ukur.png",
    "./assets/images/tools/pipet-ukur.png",
    "./assets/images/tools/penjepit-tabung.png",
    "./assets/images/tools/pipet-tetes.png",
    "./assets/images/tools/mortar-alu.png",
    "./assets/images/tools/botol-semprot.png",
    "./assets/images/tools/cawan-porselin.png",
    "./assets/images/tools/kawat-nikrom.png",
    "./assets/images/tools/erlenmeyer.png",
    "./assets/images/tools/pembakar-spirtus.png",
    "./assets/images/tools/batang-pengaduk.png",
    "./assets/images/tools/kaca-arloji.png",
    "./assets/images/tools/klem-buret.png",
    "./assets/images/tools/statif.png",
    "./assets/images/tools/kertas-saring.png",
    "./assets/images/tools/rak-tabung.png",
    "./assets/images/tools/bola-hisap.png",
    "./assets/images/tools/corong.png",
    "./assets/images/tools/kawat-kasa.png",
    "./assets/images/tools/buret.png",
    "./assets/images/tools/pipet-gondok.png",
    "./assets/images/tools/plat-tetes.png",
    "./assets/images/tools/lemari-asam.png",
    "./assets/images/tools/oven.png",
    "./assets/images/tools/neraca.png",
    "./assets/images/tools/bunsen.png",
    "./assets/images/tools/kertas-indikator.png",
    "./assets/images/tools/centrifuge.png",
    "./assets/images/tools/eksikator.png",
    "./assets/images/tools/corong-pisah.png",
    "./assets/images/tools/mikropipet.png"
];

self.addEventListener("install", event => {
    self.skipWaiting();

    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                return Promise.all(
                    FILES_TO_CACHE.map(file => {
                        return cache.add(file).catch(error => {
                            console.warn("Gagal cache:", file, error);
                        });
                    })
                );
            })
    );
});

self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys()
            .then(keys => {
                return Promise.all(
                    keys.map(key => caches.delete(key))
                );
            })
            .then(() => self.clients.claim())
    );
});

self.addEventListener("fetch", event => {
    if (event.request.method !== "GET") return;

    const requestUrl = new URL(event.request.url);

    if (requestUrl.protocol !== "http:" && requestUrl.protocol !== "https:") {
        return;
    }

    if (event.request.mode === "navigate") {
        event.respondWith(
            fetch(event.request)
                .then(response => {
                    const clone = response.clone();

                    caches.open(CACHE_NAME).then(cache => {
                        cache.put(event.request, clone);
                    });

                    return response;
                })
                .catch(() => {
                    return caches.match(event.request)
                        .then(cached => cached || caches.match("./index.html"));
                })
        );
        return;
    }

    event.respondWith(
        fetch(event.request)
            .then(response => {
                const clone = response.clone();

                caches.open(CACHE_NAME).then(cache => {
                    cache.put(event.request, clone);
                });

                return response;
            })
            .catch(() => caches.match(event.request))
    );
});