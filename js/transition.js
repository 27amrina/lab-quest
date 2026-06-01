function goWithLoading(targetPage, text = "Loading next mission...") {
    const overlay = document.createElement("div");

    overlay.innerHTML = `
    <div style="
      position:fixed;
      inset:0;
      background:rgba(2,6,23,.96);
      display:flex;
      justify-content:center;
      align-items:center;
      z-index:99999;
      color:white;
      font-family:Poppins,Arial,sans-serif;
    ">
      <div style="text-align:center;width:420px;">
        <div style="font-size:70px;margin-bottom:20px;">🧪</div>
        <h1 style="color:#67e8f9;margin-bottom:16px;">${text}</h1>

        <div style="
          width:100%;
          height:16px;
          background:rgba(255,255,255,.15);
          border-radius:20px;
          overflow:hidden;
        ">
          <div id="loadingBar" style="
            width:0%;
            height:100%;
            background:linear-gradient(135deg,#22c55e,#06b6d4);
            transition:.1s;
          "></div>
        </div>
      </div>
    </div>
  `;

    document.body.appendChild(overlay);

    let progress = 0;
    const bar = overlay.querySelector("#loadingBar");

    const loading = setInterval(() => {
        progress += 5;
        bar.style.width = progress + "%";

        if (progress >= 100) {
            clearInterval(loading);
            window.location.href = targetPage;
        }
    }, 40);
}