const $ = id => document.getElementById(id);
const scene = $("scene"), guy = $("guy"), rose = $("rose"), go = $("go");
const wait = ms => new Promise(r => setTimeout(r, ms));

function say(title, sub) {
  $("title").textContent = title;
  $("sub").textContent = sub;
}

go.addEventListener("click", async () => {
  go.disabled = true;
  audio = audio || new (window.AudioContext || window.webkitAudioContext)();
  audio.resume();
  scene.classList.add("day");
  rose.classList.remove("show");
  guy.className = "run";
  guy.getAnimations().forEach(a => a.cancel());
  guy.style.visibility = "visible";
  say("Good morning, Disha ji", "Wait, someone is coming...");

  const dust = setInterval(kickDust, 180);

  // runs from far away (small, near the horizon) up to the screen
  await guy.animate(
    [{ transform: "translateY(-24vh) scale(.1)" }, { transform: "translateY(0) scale(1.1)" }],
    { duration: 2800, easing: "cubic-bezier(.45,.05,.75,.7)", fill: "forwards" }
  ).finished;

  clearInterval(dust);
  guy.className = "arrived";
  say("*Pro cringy runner is here*", "I ran all the way.");
  await wait(900);
  guy.classList.add("winking");   // specs glint
  await wait(900);

  guy.classList.add("given");
  rose.classList.add("show");
  setTimeout(throughScreen, 650);
  say("This is for you", "Have a beautiful day, Disha ji.");
  for (let i = 0; i < 28; i++) setTimeout(petal, i * 120);

  await wait(2500);
  go.textContent = "once more";
  go.disabled = false;
});

function petal() {
  const p = document.createElement("i");
  p.className = "petal";
  p.style.left = Math.random() * 100 + "%";
  p.style.animationDuration = 3 + Math.random() * 3 + "s";
  p.addEventListener("animationend", () => p.remove());
  scene.appendChild(p);
}

function add(className, styles, text = "") {
  const el = document.createElement("i");
  el.className = className;
  el.textContent = text;
  Object.assign(el.style, styles);
  el.addEventListener("animationend", () => el.remove());
  scene.appendChild(el);
}

function kickDust() {
  const feet = guy.querySelector(".shadow").getBoundingClientRect();
  add("dust", { left: feet.left + Math.random() * feet.width + "px", top: feet.top - 8 + "px" });
}

// the moment the rose pushes "through" the screen
function throughScreen() {
  [0, 160, 320].forEach(d => add("ripple", { animationDelay: d + "ms" }));
  scene.classList.add("shake");
  setTimeout(() => scene.classList.remove("shake"), 500);
  for (let i = 0; i < 22; i++) {
    add("spark", { left: 10 + Math.random() * 80 + "%", top: 40 + Math.random() * 50 + "%", animationDelay: Math.random() + "s", opacity: 0 }, "✦");
  }
  if (navigator.vibrate) navigator.vibrate(60);
  chime();
}

var audio;
function chime() {
  [523, 659, 784, 1047].forEach((freq, i) => {
    const o = audio.createOscillator(), g = audio.createGain();
    const t = audio.currentTime + i * 0.14;
    o.frequency.value = freq;
    g.gain.setValueAtTime(0.12, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 1);
    o.connect(g).connect(audio.destination);
    o.start(t);
    o.stop(t + 1);
  });
}
