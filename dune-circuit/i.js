(() => {
  "use strict";

  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d");
  const ui = Object.fromEntries(
    ["distance", "score", "cells", "best", "panel", "kicker", "panelTitle",
      "panelText", "primary", "pause", "sound", "left", "right", "status"]
      .map(id => [id, document.getElementById(id)])
  );
  const WIDTH = 960;
  const HEIGHT = 560;
  const ROAD_X = 256;
  const LANE_WIDTH = 112;
  const LANES = 4;
  const ROAD_WIDTH = LANE_WIDTH * LANES;
  const PLAYER_Y = 448;
  const BEST_KEY = "duneCircuit.best.v1";
  const laneX = lane => ROAD_X + LANE_WIDTH * (lane + 0.5);
  const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
  let best = 0;
  try {
    best = Math.max(0, Number(localStorage.getItem(BEST_KEY)) || 0);
  } catch (_) { /* Storage may be unavailable in private browsing. */ }

  const game = {
    mode: "ready", lane: 1, x: laneX(1), distance: 0, cells: 0, score: 0,
    scroll: 0, speed: 285, nextWave: 0, objects: [], lastTime: null
  };
  let soundEnabled = false;
  let audioContext;
  let touchStart = null;

  function beep(frequency, duration = 0.08) {
    if (!soundEnabled) return;
    try {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return;
      audioContext = audioContext || new Audio();
      if (audioContext.state === "suspended") audioContext.resume().catch(() => {});
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      const now = audioContext.currentTime;
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(frequency, now);
      gain.gain.setValueAtTime(0.045, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      oscillator.start(now);
      oscillator.stop(now + duration);
    } catch (_) { /* The game remains playable without audio. */ }
  }

  function updateHud() {
    ui.distance.textContent = Math.floor(game.distance).toLocaleString() + " m";
    ui.score.textContent = game.score.toLocaleString();
    ui.cells.textContent = game.cells.toLocaleString();
    ui.best.textContent = best.toLocaleString();
    ui.pause.disabled = game.mode !== "running" && game.mode !== "paused";
    ui.pause.textContent = game.mode === "paused" ? "Resume" : "Pause";
    ui.left.disabled = ui.right.disabled = game.mode !== "running";
  }

  function showPanel(kicker, title, message, action) {
    ui.kicker.textContent = kicker;
    ui.panelTitle.textContent = title;
    ui.panelText.textContent = message;
    ui.primary.textContent = action;
    ui.panel.hidden = false;
  }

  function start() {
    Object.assign(game, {
      mode: "running", lane: 1, x: laneX(1), distance: 0, cells: 0,
      score: 0, scroll: 0, speed: 285, nextWave: 1.1, objects: [], lastTime: null
    });
    ui.panel.hidden = true;
    ui.status.textContent = "Run started.";
    ui.primary.blur();
    updateHud();
    beep(440);
  }

  function togglePause() {
    if (game.mode === "running") {
      game.mode = "paused";
      showPanel("Run paused", "Take a breather", "Your run is waiting for you.", "Resume run");
      ui.status.textContent = "Run paused.";
    } else if (game.mode === "paused") {
      game.mode = "running";
      game.lastTime = null;
      ui.panel.hidden = true;
      ui.primary.blur();
      ui.status.textContent = "Run resumed.";
    }
    updateHud();
  }

  function finish() {
    if (game.mode !== "running") return;
    game.mode = "over";
    if (game.score > best) {
      best = game.score;
      try { localStorage.setItem(BEST_KEY, String(best)); } catch (_) {}
    }
    showPanel("Run complete", "Circuit ended",
      Math.floor(game.distance) + " m traveled · " + game.score + " points.", "Drive again");
    ui.status.textContent = "Run complete. Score " + game.score + ".";
    updateHud();
    beep(155, 0.3);
  }

  function steer(direction) {
    if (game.mode !== "running") return;
    const next = clamp(game.lane + direction, 0, LANES - 1);
    if (next !== game.lane) {
      game.lane = next;
      beep(330, 0.035);
    }
  }

  function spawnWave() {
    const lanes = [0, 1, 2, 3];
    for (let i = lanes.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [lanes[i], lanes[j]] = [lanes[j], lanes[i]];
    }
    const count = game.distance > 350 && Math.random() < 0.48 ? 2 : 1;
    for (let i = 0; i < count; i++) {
      game.objects.push({
        kind: "traffic", x: laneX(lanes[i]), y: -55,
        paint: Math.floor(Math.random() * 4)
      });
    }
    if (Math.random() < 0.8) {
      game.objects.push({ kind: "cell", x: laneX(lanes[count]), y: -55 });
    }
  }

  function update(dt) {
    game.speed = Math.min(535, 285 + game.distance * 0.055);
    game.scroll += game.speed * dt;
    game.distance += game.speed * dt / 12;
    game.x += (laneX(game.lane) - game.x) * (1 - Math.exp(-15 * dt));
    game.nextWave -= dt;
    if (game.nextWave <= 0) {
      spawnWave();
      game.nextWave = Math.max(0.9, 1.65 - game.distance / 2200);
    }
    for (const object of game.objects) {
      object.y += game.speed * dt;
      const dx = Math.abs(object.x - game.x);
      const dy = Math.abs(object.y - PLAYER_Y);
      if (object.kind === "traffic" && dx < 35 && dy < 64) {
        game.score = Math.floor(game.distance * 2) + game.cells * 100;
        finish();
        return;
      }
      if (object.kind === "cell" && dx < 31 && dy < 48) {
        object.collected = true;
        game.cells++;
        beep(760, 0.12);
      }
    }
    game.objects = game.objects.filter(object => object.y < HEIGHT + 70 && !object.collected);
    game.score = Math.floor(game.distance * 2) + game.cells * 100;
  }

  function rounded(x, y, w, h, r, fill) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function drawTerrain() {
    const sand = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
    sand.addColorStop(0, "#b8714e");
    sand.addColorStop(0.5, "#d69a65");
    sand.addColorStop(1, "#a65c47");
    ctx.fillStyle = sand;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);
    const offset = game.scroll * 0.42;
    for (let i = 0; i < 24; i++) {
      const x = i % 2 === 0 ? 18 + ((i * 47) % 205) : 735 + ((i * 53) % 208);
      const y = ((i * 83 + offset) % 720) - 80;
      ctx.fillStyle = i % 3 === 0 ? "#96543f55" : "#f5c08355";
      ctx.beginPath();
      ctx.ellipse(x, y, 20 + i % 5 * 8, 4 + i % 3 * 2, -0.22, 0, Math.PI * 2);
      ctx.fill();
    }
    for (let i = 0; i < 10; i++) {
      const x = i % 2 ? 748 + (i * 31 % 170) : 25 + (i * 37 % 195);
      const y = ((i * 137 + offset * 1.3) % 800) - 100;
      ctx.fillStyle = "#77483666";
      ctx.beginPath();
      ctx.ellipse(x + 4, y + 5, 13, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ad6749";
      ctx.beginPath();
      ctx.moveTo(x - 10, y + 2);
      ctx.lineTo(x - 5, y - 8);
      ctx.lineTo(x + 5, y - 10);
      ctx.lineTo(x + 12, y + 1);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = "#754d43";
    ctx.fillRect(ROAD_X - 13, 0, ROAD_WIDTH + 26, HEIGHT);
    ctx.fillStyle = "#e6ad74";
    ctx.fillRect(ROAD_X - 8, 0, ROAD_WIDTH + 16, HEIGHT);
    ctx.fillStyle = "#303344";
    ctx.fillRect(ROAD_X, 0, ROAD_WIDTH, HEIGHT);
    ctx.fillStyle = "#3b3d4d";
    ctx.fillRect(ROAD_X + 7, 0, ROAD_WIDTH - 14, HEIGHT);
    ctx.fillStyle = "#f0c37f";
    ctx.fillRect(ROAD_X + 8, 0, 3, HEIGHT);
    ctx.fillRect(ROAD_X + ROAD_WIDTH - 11, 0, 3, HEIGHT);
    const dashOffset = game.scroll % 70;
    ctx.fillStyle = "#d4b991";
    for (let lane = 1; lane < LANES; lane++) {
      for (let y = dashOffset - 70; y < HEIGHT; y += 70) {
        ctx.fillRect(ROAD_X + lane * LANE_WIDTH - 2, y, 4, 32);
      }
    }
    for (let y = game.scroll % 44 - 44; y < HEIGHT; y += 44) {
      ctx.fillStyle = "#fff0c2";
      ctx.fillRect(ROAD_X - 7, y, 5, 10);
      ctx.fillRect(ROAD_X + ROAD_WIDTH + 2, y, 5, 10);
    }
  }

  const paints = [
    ["#f06c56", "#a3373d"], ["#82a7ca", "#456a96"],
    ["#d8b269", "#98713e"], ["#a58bc4", "#6a538e"]
  ];

  function drawCar(x, y, colors, player = false) {
    ctx.save();
    ctx.translate(x, y);
    rounded(-23 + 4, -39 + 6, 46, 78, 12, "#17182477");
    for (const side of [-1, 1]) {
      rounded(side * 22 - 3, -24, 6, 17, 3, "#202332");
      rounded(side * 22 - 3, 15, 6, 17, 3, "#202332");
    }
    rounded(-21, -39, 42, 78, 11, colors[1]);
    rounded(-19, -38, 38, 73, 10, colors[0]);
    rounded(-15, -18, 30, 30, 6, "#263748");
    rounded(-13, -16, 26, 9, 3, "#85b7c6");
    rounded(-13, 3, 26, 6, 2, "#58788b");
    if (player) {
      ctx.fillStyle = "#fff0bd";
      ctx.fillRect(-3, -35, 6, 15);
      ctx.fillRect(-3, 13, 6, 20);
    }
    rounded(-15, -34, 8, 5, 2, "#fff1b4");
    rounded(7, -34, 8, 5, 2, "#fff1b4");
    rounded(-15, 29, 8, 4, 2, "#ff654d");
    rounded(7, 29, 8, 4, 2, "#ff654d");
    ctx.restore();
  }

  function drawCell(x, y) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = "#70ead733";
    ctx.beginPath();
    ctx.arc(0, 0, 24, 0, Math.PI * 2);
    ctx.fill();
    rounded(-13, -18, 26, 36, 7, "#174f56");
    rounded(-11, -16, 22, 32, 6, "#6de2c8");
    ctx.fillStyle = "#174f56";
    ctx.beginPath();
    ctx.moveTo(2, -11);
    ctx.lineTo(-6, 2);
    ctx.lineTo(-1, 2);
    ctx.lineTo(-3, 11);
    ctx.lineTo(7, -3);
    ctx.lineTo(2, -3);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function render() {
    drawTerrain();
    for (const object of game.objects) {
      if (object.kind === "traffic") drawCar(object.x, object.y, paints[object.paint]);
      else drawCell(object.x, object.y);
    }
    drawCar(game.x, PLAYER_Y, ["#f9a84e", "#b95b35"], true);
  }

  let hudElapsed = 0;
  function frame(time) {
    const dt = game.lastTime === null ? 0 : Math.min(0.05, (time - game.lastTime) / 1000);
    game.lastTime = time;
    if (game.mode === "running") {
      update(dt);
      hudElapsed += dt;
      if (hudElapsed >= 0.1) {
        updateHud();
        hudElapsed = 0;
      }
    }
    render();
    requestAnimationFrame(frame);
  }

  ui.primary.addEventListener("click", () => {
    if (game.mode === "paused") togglePause();
    else start();
  });
  ui.pause.addEventListener("click", togglePause);
  ui.left.addEventListener("click", () => steer(-1));
  ui.right.addEventListener("click", () => steer(1));
  ui.sound.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    ui.sound.textContent = soundEnabled ? "Sound on" : "Sound off";
    ui.sound.setAttribute("aria-pressed", String(soundEnabled));
    if (soundEnabled) beep(520);
  });
  document.addEventListener("keydown", event => {
    if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
    const key = event.code;
    if (["ArrowLeft", "KeyA", "ArrowRight", "KeyD"].includes(key)) {
      if (game.mode === "running") {
        event.preventDefault();
        steer(key === "ArrowLeft" || key === "KeyA" ? -1 : 1);
      }
    } else if (key === "KeyP" || key === "Space") {
      if (key === "Space" && event.target instanceof HTMLElement && event.target.closest("button")) return;
      if (game.mode === "running" || game.mode === "paused") {
        event.preventDefault();
        togglePause();
      }
    } else if (key === "Enter" && (game.mode === "ready" || game.mode === "over") &&
      !(event.target instanceof HTMLElement && event.target.closest("button"))) {
      event.preventDefault();
      start();
    }
  });
  canvas.addEventListener("pointerdown", event => {
    if (event.pointerType !== "mouse") {
      touchStart = { x: event.clientX, id: event.pointerId };
      canvas.setPointerCapture(event.pointerId);
    }
  });
  canvas.addEventListener("pointerup", event => {
    if (!touchStart || touchStart.id !== event.pointerId) return;
    const delta = event.clientX - touchStart.x;
    if (Math.abs(delta) > 20) steer(delta < 0 ? -1 : 1);
    touchStart = null;
  });
  canvas.addEventListener("pointercancel", () => { touchStart = null; });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && game.mode === "running") togglePause();
    game.lastTime = null;
  });
  updateHud();
  requestAnimationFrame(frame);
})();

