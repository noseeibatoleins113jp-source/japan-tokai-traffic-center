(() => {
  const tracks = [
    { name: "BGM 1", src: "recording22.wav" },
    { name: "BGM 2", src: "recording23.wav" },
    { name: "BGM 3", src: "recording25.wav" }
  ];

  const player = document.createElement("aside");
  player.id = "bgm-player";
  player.setAttribute("aria-label", "BGMプレーヤー");
  player.innerHTML = `
    <p class="bgm-title">サイトBGM</p>
    <div class="bgm-controls">
      <select aria-label="BGMを選択">
        ${tracks.map((track, index) => `<option value="${index}">${track.name}</option>`).join("")}
      </select>
      <button type="button">再生</button>
    </div>
    <label class="bgm-volume">音量
      <input type="range" min="0" max="1" step="0.05" value="0.25" aria-label="BGM音量">
    </label>
    <p class="bgm-status" role="status" aria-live="polite">再生ボタンでBGMを開始します</p>
    <audio preload="none"></audio>
  `;
  document.body.appendChild(player);

  const audio = player.querySelector("audio");
  const select = player.querySelector("select");
  const button = player.querySelector("button");
  const volume = player.querySelector('input[type="range"]');
  const status = player.querySelector(".bgm-status");
  let currentTrack = 0;

  function loadTrack(index) {
    currentTrack = index;
    audio.src = tracks[currentTrack].src;
    audio.load();
  }

  async function playTrack() {
    try {
      if (audio.getAttribute("src") !== tracks[currentTrack].src) loadTrack(currentTrack);
      await audio.play();
      button.textContent = "一時停止";
      status.textContent = `${tracks[currentTrack].name}を再生中`;
    } catch (error) {
      button.textContent = "再生";
      status.textContent = "BGMを再生できませんでした。ファイルを確認してください。";
      console.error("BGM playback failed:", error);
    }
  }

  audio.volume = Number(volume.value);

  button.addEventListener("click", () => {
    if (audio.paused) {
      playTrack();
    } else {
      audio.pause();
      button.textContent = "再生";
      status.textContent = "一時停止中";
    }
  });

  select.addEventListener("change", () => {
    const shouldResume = !audio.paused;
    loadTrack(Number(select.value));
    status.textContent = `${tracks[currentTrack].name}を選択しました`;
    if (shouldResume) playTrack();
  });

  volume.addEventListener("input", () => {
    audio.volume = Number(volume.value);
  });

  audio.addEventListener("ended", () => {
    const nextTrack = (currentTrack + 1) % tracks.length;
    select.value = String(nextTrack);
    loadTrack(nextTrack);
    playTrack();
  });

  audio.addEventListener("error", () => {
    button.textContent = "再生";
    status.textContent = "BGMファイルを読み込めませんでした";
  });
})();
