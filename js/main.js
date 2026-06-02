const cinema = document.querySelector(".cinema");
const device = document.querySelector(".device");
const tabs = [...document.querySelectorAll(".tab")];
const playButton = document.querySelector(".play-button");
const soundButton = document.querySelector(".sound-toggle");
const progress = document.querySelector(".progress-track span");
const sceneKicker = document.querySelector("#sceneKicker");
const sceneTitle = document.querySelector("#sceneTitle");
const sceneText = document.querySelector("#sceneText");
const sceneIndex = document.querySelector("#sceneIndex");
const sceneTotal = document.querySelector("#sceneTotal");
const countdown = document.querySelector(".countdown");
const productCards = [...document.querySelectorAll("[data-mode-card]")];

let currentFilm = "product";
let currentScene = 0;
let timer = null;
let playing = false;
let soundEnabled = true;
let audio = null;
let alarmInterval = null;

const baseClasses = [
  "film-product", "film-story", "film-hand", "scene-student", "scene-suspect", "scene-charm",
  "scene-close", "scene-camera", "scene-story", "scene-emergency", "scene-manual",
  "show-camera", "show-grid", "show-danger", "show-safe", "show-phone", "show-map", "show-product-panel",
  "show-hands", "show-360", "fade-text", "scene-police", "scene-hand",
  "threat-approach", "threat-close", "hand-grip", "hand-pressure", "hand-hold"
];

const deviceModes = [
  "mode-normal", "mode-angry", "mode-safe", "mode-danger", "recording", "manual-press"
];

const productScenes = [
  {
    kicker: "Product Mode",
    title: "Normal Mode",
    text: "Daily standby uses infrared sensing, silent guarding, low power operation, and a hidden charm form.",
    mode: "normal",
    classes: "show-product-panel",
    duration: 5200,
    sound: "intro"
  },
  {
    kicker: "Angry Mode",
    title: "Active Warning",
    text: "After danger is detected, recording, high-decibel alarm, red flash warning, and GPS sharing activate together.",
    mode: "angry",
    classes: "show-product-panel show-danger",
    duration: 5600,
    sound: "alarm"
  },
  {
    kicker: "Extended Mode 3A",
    title: "Safe Recovery",
    text: "When safety is confirmed, the alarm stops but recording and location sharing continue until the user is fully safe.",
    mode: "safe",
    classes: "show-product-panel show-safe",
    duration: 5600,
    sound: "resolve"
  },
  {
    kicker: "Extended Mode 3B",
    title: "Danger Unresolved",
    text: "If danger remains, the system reactivates warning, keeps high-strength guarding, and notifies emergency contacts.",
    mode: "danger",
    classes: "show-product-panel show-danger",
    duration: 5600,
    sound: "alarm"
  }
];


const storyScenes = [
  {
    kicker: "Story Film",
    title: "Night walk.",
    text: "A student walks alone. Tomato Guardian hangs visibly on the backpack.",
    mode: "normal",
    classes: "scene-story scene-student scene-charm",
    duration: 4100,
    sound: "night"
  },
  {
    kicker: "Normal Mode",
    title: "Backpack guardian.",
    text: "The device is not floating alone. It is attached to the user's bag as a safety charm.",
    mode: "normal",
    classes: "scene-story scene-student scene-charm",
    duration: 3600,
    sound: "soft"
  },
  {
    kicker: "Sensing",
    title: "Sensing expands.",
    text: "Green waves scan the surrounding sidewalk while the student keeps walking.",
    mode: "normal",
    classes: "scene-story scene-student scene-charm show-grid",
    duration: 3600,
    sound: "scan"
  },
  {
    kicker: "Threat Appears",
    title: "Someone follows.",
    text: "A suspicious person enters the frame behind the user.",
    mode: "normal",
    classes: "scene-story scene-student scene-suspect scene-charm threat-approach",
    duration: 3900,
    sound: "tension"
  },
  {
    kicker: "Danger Detected",
    title: "Danger detected.",
    text: "Tomato Guardian changes posture before the student reacts.",
    mode: "angry",
    classes: "scene-story scene-student scene-suspect scene-close threat-close show-danger",
    duration: 3700,
    sound: "alarm"
  },
  {
    kicker: "Angry Mode",
    title: "Visible warning.",
    text: "The face becomes angry and the warning bolts cut through the dark.",
    mode: "angry",
    classes: "scene-story scene-student scene-suspect scene-close threat-close show-danger",
    duration: 3700,
    sound: "alarm"
  },
  {
    kicker: "Recording",
    title: "Evidence capture.",
    text: "The camera starts recording, with the lens still centered in the stem.",
    mode: "angry",
    classes: "scene-story scene-student scene-suspect scene-camera show-360 show-grid threat-close show-danger",
    duration: 4300,
    sound: "record"
  },
  {
    kicker: "Notification",
    title: "Contacts notified.",
    text: "The phone UI confirms the warning and location share.",
    mode: "angry",
    classes: "scene-story scene-emergency show-phone show-map show-danger",
    duration: 4100,
    sound: "notify"
  },
  {
    kicker: "The Threat Leaves",
    title: "The suspect backs away.",
    text: "The warning changes the scene before direct contact happens.",
    mode: "angry",
    classes: "scene-story scene-student scene-suspect threat-approach show-danger",
    duration: 3800,
    sound: "tension"
  },
  {
    kicker: "Safety Check",
    title: "Safety confirmed.",
    text: "Tomato Guardian moves into safe recovery and keeps guarding quietly.",
    mode: "safe",
    classes: "scene-story scene-student scene-close show-safe",
    duration: 3900,
    sound: "resolve"
  },
  {
    kicker: "Safe Recovery",
    title: "Recovery recording.",
    text: "The blue guardian halo remains while the emergency warning fades.",
    mode: "safe",
    classes: "scene-story scene-student scene-close show-safe",
    duration: 3800,
    sound: "resolve"
  },
  {
    kicker: "Danger Unresolved",
    title: "The threat is not gone.",
    text: "Purple-red alert mode continues and the device escalates automatically.",
    mode: "danger",
    classes: "scene-story scene-close show-danger",
    duration: 3900,
    sound: "alarm"
  },
  {
    kicker: "Emergency Response",
    title: "Help arrives.",
    text: "The story ends with emergency reporting active and Tomato Guardian still protecting.",
    mode: "danger",
    classes: "scene-story scene-emergency scene-police show-phone show-map show-danger",
    duration: 4300,
    sound: "emergency"
  },
  {
    kicker: "Tomato Guardian",
    title: "Stay Safe. Stay Protected.",
    text: "A product film experience built from the storyboard, not a pasted storyboard sheet.",
    mode: "safe",
    classes: "scene-story scene-close show-safe",
    duration: 4500,
    sound: "ending"
  }
];

const handScenes = [
  {
    kicker: "Hand Mode",
    title: "Original shape.",
    text: "Start from the correct original product expression before any force is applied.",
    mode: "normal",
    classes: "scene-hand scene-close",
    duration: 3300,
    sound: "soft"
  },
  {
    kicker: "Grip",
    title: "Hands move in.",
    text: "Both hands approach the tomato body. The expression remains original before the long press is confirmed.",
    mode: "normal",
    classes: "scene-hand scene-close show-hands hand-grip",
    duration: 3600,
    sound: "tension"
  },
  {
    kicker: "Pressure",
    title: "Silicone body deforms.",
    text: "The hands squeeze inward. The body compresses visibly, but the product still uses the correct mode artwork.",
    mode: "normal",
    classes: "scene-hand scene-close show-hands hand-pressure show-danger",
    deviceExtra: "manual-press",
    duration: 3900,
    sound: "countdown"
  },
  {
    kicker: "5 Second Hold",
    title: "Countdown starts.",
    text: "Holding pressure for five seconds prevents accidental emergency activation.",
    mode: "normal",
    classes: "scene-hand scene-close show-hands hand-hold show-danger",
    deviceExtra: "manual-press",
    countdown: true,
    duration: 4700,
    sound: "countdown"
  },
  {
    kicker: "Manual Alert",
    title: "Angry mode launches.",
    text: "The leaves rise, red warning light activates, recording starts, and the emergency flow begins.",
    mode: "angry",
    classes: "scene-hand scene-close show-danger show-phone show-map",
    duration: 4300,
    sound: "emergency"
  },
  {
    kicker: "Emergency Sent",
    title: "Help is notified.",
    text: "The manual trigger sends GPS, notification, recording, and emergency call status.",
    mode: "danger",
    classes: "scene-hand scene-emergency show-danger show-phone show-map",
    duration: 4300,
    sound: "emergency"
  }
];

const films = {
  product: productScenes,
  story: storyScenes,
  hand: handScenes
};

function getAudio() {
  if (audio) return audio;
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return null;

  let ctx;
  try {
    ctx = new AudioContext();
  } catch (error) {
    console.warn("Audio unavailable:", error);
    soundEnabled = false;
    soundButton.textContent = "Sound Off";
    return null;
  }
  const master = ctx.createGain();
  master.gain.value = .16;
  master.connect(ctx.destination);

  const music = ctx.createOscillator();
  const musicGain = ctx.createGain();
  music.type = "sine";
  music.frequency.value = 96;
  musicGain.gain.value = .18;
  music.connect(musicGain).connect(master);
  music.start();

  const pad = ctx.createOscillator();
  const padGain = ctx.createGain();
  pad.type = "triangle";
  pad.frequency.value = 146.83;
  padGain.gain.value = .06;
  pad.connect(padGain).connect(master);
  pad.start();

  const siren = ctx.createOscillator();
  const sirenGain = ctx.createGain();
  siren.type = "sawtooth";
  siren.frequency.value = 58;
  sirenGain.gain.value = 0;
  siren.connect(sirenGain).connect(master);
  siren.start();

  const buzz = ctx.createOscillator();
  const buzzGain = ctx.createGain();
  buzz.type = "square";
  buzz.frequency.value = 36;
  buzzGain.gain.value = 0;
  buzz.connect(buzzGain).connect(master);
  buzz.start();

  audio = { ctx, master, music, musicGain, pad, padGain, siren, sirenGain, buzz, buzzGain };
  return audio;
}

function tone(freq, duration = .12, type = "sine", gain = .18) {
  if (!soundEnabled) return;
  const bus = getAudio();
  if (!bus) return;
  const { ctx, master } = bus;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime);
  amp.gain.setValueAtTime(0, ctx.currentTime);
  amp.gain.linearRampToValueAtTime(gain, ctx.currentTime + .015);
  amp.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + duration);
  osc.connect(amp).connect(master);
  osc.start();
  osc.stop(ctx.currentTime + duration + .03);
}

function setAlarm(active) {
  clearInterval(alarmInterval);
  alarmInterval = null;
  if (!soundEnabled) return;
  const bus = getAudio();
  if (!bus) return;
  const { ctx, siren, sirenGain, buzzGain } = bus;

  if (!active) {
    sirenGain.gain.cancelScheduledValues(ctx.currentTime);
    buzzGain.gain.cancelScheduledValues(ctx.currentTime);
    sirenGain.gain.linearRampToValueAtTime(0, ctx.currentTime + .18);
    buzzGain.gain.linearRampToValueAtTime(0, ctx.currentTime + .18);
    return;
  }

  sirenGain.gain.linearRampToValueAtTime(.18, ctx.currentTime + .08);
  buzzGain.gain.linearRampToValueAtTime(.12, ctx.currentTime + .08);
  let high = false;
  alarmInterval = setInterval(() => {
    if (!audio || !playing) return;
    high = !high;
    siren.frequency.linearRampToValueAtTime(high ? 88 : 52, ctx.currentTime + .22);
    buzzGain.gain.linearRampToValueAtTime(high ? .17 : .07, ctx.currentTime + .16);
  }, 260);
}

function playCue(cue) {
  if (!soundEnabled) return;
  const bus = getAudio();
  if (!bus) return;
  const { ctx, music, musicGain, padGain } = bus;
  if (ctx.state === "suspended") ctx.resume();

  setAlarm(cue === "alarm" || cue === "emergency");

  const low = cue === "alarm" || cue === "emergency" ? 74 : cue === "resolve" ? 122 : 96;
  music.frequency.cancelScheduledValues(ctx.currentTime);
  music.frequency.linearRampToValueAtTime(low, ctx.currentTime + .4);
  musicGain.gain.linearRampToValueAtTime(cue === "night" ? .24 : .16, ctx.currentTime + .3);
  padGain.gain.linearRampToValueAtTime(cue === "alarm" ? .025 : .07, ctx.currentTime + .3);

  if (cue === "alarm") {
    tone(760, .16, "sawtooth", .12);
    setTimeout(() => tone(520, .18, "sawtooth", .12), 170);
    setTimeout(() => tone(110, .28, "square", .08), 60);
  }
  if (cue === "scan") tone(430, .18, "triangle", .11);
  if (cue === "record") tone(900, .08, "square", .08);
  if (cue === "notify") {
    tone(660, .1, "sine", .12);
    setTimeout(() => tone(990, .14, "sine", .1), 120);
  }
  if (cue === "countdown") {
    [0, 700, 1400, 2100, 2800].forEach((delay, index) => {
      setTimeout(() => tone(500 + index * 40, .08, "square", .12), delay);
    });
  }
  if (cue === "emergency") {
    tone(880, .13, "square", .14);
    setTimeout(() => tone(440, .18, "square", .12), 180);
    setTimeout(() => tone(880, .13, "square", .14), 380);
  }
  if (cue === "resolve" || cue === "ending") tone(329.63, .42, "sine", .12);
}

function clearClasses() {
  cinema.classList.remove(...baseClasses);
  device.classList.remove(...deviceModes);
}

function applyScene(scene) {
  const scenes = films[currentFilm];
  clearClasses();
  cinema.classList.add(`film-${currentFilm}`);
  if (scene.classes) cinema.classList.add(...scene.classes.split(" "));
  device.classList.add(`mode-${scene.mode || "normal"}`);
  if (scene.deviceExtra) device.classList.add(...scene.deviceExtra.split(" "));

  sceneKicker.textContent = scene.kicker;
  sceneTitle.textContent = scene.title;
  sceneText.textContent = scene.text;
  sceneIndex.textContent = String(currentScene + 1).padStart(2, "0");
  sceneTotal.textContent = String(scenes.length).padStart(2, "0");
  progress.style.width = `${(currentScene / scenes.length) * 100}%`;
  productCards.forEach((card) => {
    card.classList.toggle("active", currentFilm === "product" && card.dataset.modeCard === scene.mode);
  });

  if (scene.countdown) {
    runCountdown();
  } else {
    countdown.textContent = "5";
  }

  if (playing) playCue(scene.sound);
}

function runCountdown() {
  let value = 5;
  countdown.textContent = value;
  const tick = setInterval(() => {
    value -= 1;
    countdown.textContent = Math.max(value, 0);
    if (value <= 0 || !playing) clearInterval(tick);
  }, 700);
}

function nextScene() {
  const scenes = films[currentFilm];
  applyScene(scenes[currentScene]);
  clearTimeout(timer);
  timer = setTimeout(() => {
    currentScene += 1;
    if (currentScene >= scenes.length) {
      currentScene = 0;
      playing = false;
      playButton.textContent = "Replay Film";
      progress.style.width = "100%";
      setAlarm(false);
      return;
    }
    nextScene();
  }, scenes[currentScene].duration);
}

function startFilm() {
  playing = true;
  playButton.textContent = "Restart Film";
  currentScene = 0;
  try {
    const bus = getAudio();
    if (bus && bus.ctx.state === "suspended") bus.ctx.resume();
  } catch (error) {
    console.warn("Film will play without audio:", error);
    soundEnabled = false;
    soundButton.textContent = "Sound Off";
  }
  nextScene();
}

function switchFilm(film) {
  currentFilm = film;
  currentScene = 0;
  playing = false;
  clearTimeout(timer);
  if (audio) setAlarm(false);
  tabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.film === film));
  const labels = {
    product: "Start Product Mode",
    story: "Start Story Mode",
    hand: "Start Hand Mode"
  };
  playButton.textContent = labels[film];
  progress.style.width = "0%";
  applyScene(films[currentFilm][0]);
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => switchFilm(tab.dataset.film));
});

document.addEventListener("click", (event) => {
  if (event.target.closest(".play-button")) startFilm();
});

soundButton.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  soundButton.textContent = soundEnabled ? "Sound On" : "Sound Off";
  if (audio) audio.master.gain.value = soundEnabled ? .16 : 0;
  if (!soundEnabled) setAlarm(false);
});

switchFilm("product");
