const scenes = [...document.querySelectorAll(".scene")];
const ambient = document.getElementById("ambient");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function showScene(index) {
  const current = scenes.findIndex(scene => scene.classList.contains("active"));
  const target = document.getElementById(`scene-${index}`);
  if (!target || target.classList.contains("active")) return;
  if (current >= 0) scenes[current].classList.remove("active");
  target.classList.add("active");
  window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  if (index === 2) launchFireworks(5);
  if (index === 6) launchFireworks(10);
}

function burstHearts(count = 18) {
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const heart = document.createElement("span");
      heart.className = "heart";
      heart.textContent = i % 3 === 0 ? "♡" : "♥";
      heart.style.left = `${Math.random() * 100}vw`;
      heart.style.fontSize = `${10 + Math.random() * 18}px`;
      heart.style.setProperty("--duration", `${3.5 + Math.random() * 3}s`);
      heart.style.setProperty("--drift", `${-70 + Math.random() * 140}px`);
      ambient.appendChild(heart);
      setTimeout(() => heart.remove(), 7000);
    }, i * 35);
  }
}

function burstConfetti(count = 45) {
  if (reducedMotion) return;
  for (let i = 0; i < count; i++) {
    const piece = document.createElement("span");
    piece.className = "petal";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.top = `${-10 + Math.random() * 20}vh`;
    piece.style.setProperty("--duration", `${2.5 + Math.random() * 2}s`);
    piece.style.setProperty("--drift", `${-120 + Math.random() * 240}px`);
    piece.style.width = `${5 + Math.random() * 6}px`;
    piece.style.height = `${8 + Math.random() * 9}px`;
    piece.style.background = i % 3 === 0 ? "#d9b676" : i % 2 === 0 ? "#f1a4b9" : "#cf718e";
    ambient.appendChild(piece);
    setTimeout(() => piece.remove(), 5000);
  }
}

function createAmbient() {
  for (let i = 0; i < 28; i++) {
    const particle = document.createElement("span");
    particle.className = "particle";
    particle.style.left = `${Math.random() * 100}vw`;
    particle.style.top = `${Math.random() * 100}vh`;
    particle.style.setProperty("--duration", `${2 + Math.random() * 4}s`);
    ambient.appendChild(particle);
  }
  if (!reducedMotion) {
    setInterval(() => {
      if (document.hidden) return;
      if (Math.random() > .72) {
        const petal = document.createElement("span");
        petal.className = "petal";
        petal.style.left = `${Math.random() * 100}vw`;
        petal.style.setProperty("--duration", `${7 + Math.random() * 5}s`);
        petal.style.setProperty("--drift", `${-80 + Math.random() * 160}px`);
        ambient.appendChild(petal);
        setTimeout(() => petal.remove(), 13000);
      }
    }, 1100);
  }
}
createAmbient();

const envelope = document.getElementById("envelope");
const openEnvelope = document.getElementById("open-envelope");
function openEnvelopeAction() {
  if (envelope.classList.contains("open")) return;
  envelope.classList.add("open");
  burstHearts(16);
  burstConfetti(40);
  setTimeout(() => showScene(2), 1450);
}
openEnvelope.addEventListener("click", openEnvelopeAction);
envelope.addEventListener("click", openEnvelopeAction);
envelope.addEventListener("keydown", event => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    openEnvelopeAction();
  }
});

document.getElementById("go-memories").addEventListener("click", () => showScene(3));

const memories = window.PHOTO_MEMORIES;

let memoryIndex = 0;
const memoryCard = document.getElementById("memory-card");
const memoryImage = document.getElementById("memory-image");
const placeholder = document.getElementById("photo-placeholder");
const missingName = document.getElementById("missing-name");
const heading = document.getElementById("memory-heading");
const quote = document.getElementById("memory-quote");
const count = document.getElementById("memory-count");
const memoryNumber = document.getElementById("memory-number");
const progressDots = document.getElementById("progress-dots");

memories.forEach((_, index) => {
  const dot = document.createElement("span");
  dot.classList.toggle("active", index === 0);
  progressDots.appendChild(dot);
});

function updatePhotoPlaceholder(element, filename) {
  element.addEventListener("error", () => {
    const fallback = document.createElement("span");
    fallback.className = "missing-photo";
    fallback.textContent = `Photo missing: ${filename}`;
    element.replaceWith(fallback);
  }, { once:true });
}

function renderMemory(nextIndex, direction = 1) {
  if (nextIndex < 0) nextIndex = 0;
  if (nextIndex >= memories.length) {
    showScene(4);
    return;
  }
  memoryCard.classList.remove("visible");
  memoryCard.classList.add("changing");
  setTimeout(() => {
    memoryIndex = nextIndex;
    const memory = memories[memoryIndex];
    memoryImage.hidden = false;
    placeholder.hidden = true;
    memoryImage.src = memory.imagePath;
    memoryImage.alt = `Memory ${memory.memoryNumber}: ${memory.heading}`;
    heading.textContent = memory.heading;
    quote.textContent = memory.quote;
    count.textContent = `Memory ${memoryIndex + 1} of ${memories.length}`;
    memoryNumber.textContent = memory.memoryNumber;
    document.querySelectorAll(".progress-dots span").forEach((dot, index) => dot.classList.toggle("active", index === memoryIndex));
    memoryCard.style.transform = `translateX(${direction * 18}px)`;
    memoryCard.classList.remove("changing");
    requestAnimationFrame(() => {
      memoryCard.style.transform = "";
      memoryCard.classList.add("visible");
    });
    burstHearts(5);
  }, reducedMotion ? 10 : 330);
}

memoryImage.addEventListener("load", () => {
  memoryImage.hidden = false;
  placeholder.hidden = true;
});
memoryImage.addEventListener("error", () => {
  memoryImage.hidden = true;
  placeholder.hidden = false;
  missingName.textContent = memories[memoryIndex].image.replace("images/", "");
});

document.getElementById("previous-memory").addEventListener("click", () => renderMemory(memoryIndex - 1, -1));
document.getElementById("next-memory").addEventListener("click", () => renderMemory(memoryIndex + 1, 1));

let touchStartX = 0;
let touchStartY = 0;
const memoryScene = document.getElementById("scene-3");
memoryScene.addEventListener("touchstart", event => {
  touchStartX = event.changedTouches[0].clientX;
  touchStartY = event.changedTouches[0].clientY;
}, { passive:true });
memoryScene.addEventListener("touchend", event => {
  const dx = event.changedTouches[0].clientX - touchStartX;
  const dy = event.changedTouches[0].clientY - touchStartY;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
    renderMemory(memoryIndex + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
  }
}, { passive:true });

const galleryGrid = document.getElementById("gallery-grid");
const galleryViewer = document.getElementById("gallery-viewer");
const viewerImage = document.getElementById("viewer-image");
let galleryIndex = 0;

function renderGallery() {
  memories.forEach((memory, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "gallery-card";
    card.dataset.index = String(index);
    card.setAttribute("aria-label", `Open memory ${index + 1}: ${memory.heading}`);

    const frame = document.createElement("span");
    frame.className = "gallery-photo";
    const image = document.createElement("img");
    image.src = memory.imagePath;
    image.alt = "";
    image.loading = "lazy";
    updatePhotoPlaceholder(image, memory.filename);
    frame.appendChild(image);

    const details = document.createElement("span");
    details.className = "gallery-caption";
    const number = document.createElement("span");
    number.className = "gallery-number";
    number.textContent = `MEMORY ${memory.memoryNumber}`;
    const title = document.createElement("strong");
    title.textContent = memory.heading;
    details.append(number, title);
    card.append(frame, details);
    galleryGrid.appendChild(card);
  });
}

function renderGalleryViewer() {
  const memory = memories[galleryIndex];
  viewerImage.src = memory.imagePath;
  viewerImage.alt = `Memory ${memory.memoryNumber}: ${memory.heading}`;
  document.getElementById("viewer-number").textContent = `MEMORY ${memory.memoryNumber} OF ${memories.length}`;
  document.getElementById("gallery-title").textContent = memory.heading;
  document.getElementById("viewer-description").textContent = memory.description;
  document.getElementById("viewer-quote").textContent = `“${memory.quote}”`;
}

function openGallery(index) {
  galleryIndex = index;
  renderGalleryViewer();
  galleryViewer.hidden = false;
  requestAnimationFrame(() => galleryViewer.classList.add("open"));
  burstHearts(6);
}

function closeGallery() {
  galleryViewer.classList.remove("open");
  setTimeout(() => { galleryViewer.hidden = true; }, 420);
}

function moveGallery(direction) {
  galleryIndex = (galleryIndex + direction + memories.length) % memories.length;
  renderGalleryViewer();
}

renderGallery();
galleryGrid.addEventListener("click", event => {
  const card = event.target.closest(".gallery-card");
  if (card) openGallery(Number(card.dataset.index));
});
document.getElementById("close-gallery").addEventListener("click", closeGallery);
document.getElementById("gallery-previous").addEventListener("click", () => moveGallery(-1));
document.getElementById("gallery-next").addEventListener("click", () => moveGallery(1));
galleryViewer.addEventListener("click", event => {
  if (event.target === galleryViewer) closeGallery();
});

const timelineItems = [
  { title:"An unexpected Free Fire meeting", text:"A game brought us into the same moment, with no idea where that first hello might lead." },
  { title:"The beginning of a friendship", text:"A simple connection grew as we started getting to know each other." },
  { title:"Little by little", text:"Conversations, shared smiles, and small details made the friendship feel more familiar." },
  { title:"Memories along the way", text:"Photos and thoughtful moments became little keepsakes from the journey so far." },
  { title:"One and a half years together", text:"A year and a half of friendship and memories, with more still waiting to be made." },
  { title:"Welcoming 2027", text:"A new year brings fresh hopes for your happiness and more good moments ahead." }
];

const timeline = document.getElementById("journey-timeline");
timelineItems.forEach((item, index) => {
  const entry = document.createElement("li");
  entry.className = "timeline-item";
  entry.innerHTML = `<span class="timeline-marker">${String(index + 1).padStart(2, "0")}</span>`;
  const content = document.createElement("div");
  content.className = "timeline-content";
  const title = document.createElement("h2");
  title.textContent = item.title;
  const text = document.createElement("p");
  text.textContent = item.text;
  content.append(title, text);
  entry.appendChild(content);
  timeline.appendChild(entry);
});

const loveNotes = [
  "You make ordinary moments feel a little more special.",
  "I'm glad a random game brought someone like you into my life.",
  "Some connections are unexpected, but their memories stay close.",
  "I hope 2027 gives you a thousand reasons to smile.",
  "Never underestimate how special you are.",
  "Here's to more conversations, laughter, and beautiful memories.",
  "May your dreams become your favourite reality.",
  "The best part of an unexpected journey is discovering its lovely little moments.",
  "I hope today is gentle with you and gives you something to smile about.",
  "Your kindness makes the world around you feel a little softer.",
  "May every new chapter bring you closer to the things you hope for.",
  "Some of my favourite memories began with a simple hello.",
  "You deserve peaceful days and exciting reasons to dream.",
  "I'm grateful for the friendship we have built, one moment at a time.",
  "May your confidence grow as beautifully as your plans.",
  "A little reminder: you are appreciated more than you know.",
  "Here's to finding joy in the small things and wonder in the big ones.",
  "Your smile has a way of brightening an ordinary day.",
  "I hope the year ahead is full of good surprises.",
  "Keep being curious, kind, and wonderfully yourself.",
  "A shared laugh can turn a regular day into a favourite memory.",
  "May you always have the courage to follow what makes you happy.",
  "Every year brings new pages; I hope yours are filled with warmth.",
  "I'm glad our paths crossed, and I look forward to the memories still ahead."
];
let previousNote = -1;
const noteCard = document.getElementById("note-card");
document.getElementById("new-love-note").addEventListener("click", () => {
  let nextNote = Math.floor(Math.random() * loveNotes.length);
  if (loveNotes.length > 1 && nextNote === previousNote) {
    nextNote = (nextNote + 1 + Math.floor(Math.random() * (loveNotes.length - 1))) % loveNotes.length;
  }
  previousNote = nextNote;
  document.getElementById("love-note-text").textContent = loveNotes[nextNote];
  noteCard.classList.remove("revealed");
  void noteCard.offsetWidth;
  noteCard.classList.add("revealed");
  burstHearts(8);
});

document.querySelectorAll(".question-card").forEach(card => {
  card.addEventListener("click", () => {
    const isExpanded = card.getAttribute("aria-expanded") === "true";
    card.setAttribute("aria-expanded", String(!isExpanded));
    card.classList.toggle("revealed", !isExpanded);
  });
});

document.querySelectorAll("[data-scene-target]").forEach(button => {
  button.addEventListener("click", () => showScene(Number(button.dataset.sceneTarget)));
});

const gift = document.getElementById("gift");
const letterModal = document.getElementById("letter-modal");
function openGift() {
  if (gift.classList.contains("open")) return;
  gift.classList.add("open");
  burstConfetti(70);
  burstHearts(24);
  launchFireworks(7);
  setTimeout(() => {
    letterModal.hidden = false;
    requestAnimationFrame(() => letterModal.classList.add("open"));
  }, 800);
}
document.getElementById("open-gift").addEventListener("click", openGift);
gift.addEventListener("click", openGift);
gift.addEventListener("keydown", event => {
  if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openGift(); }
});

function closeLetter() {
  letterModal.classList.remove("open");
  setTimeout(() => {
    letterModal.hidden = true;
    showScene(5);
  }, 420);
}
document.getElementById("close-modal").addEventListener("click", closeLetter);
document.getElementById("smile-button").addEventListener("click", closeLetter);
letterModal.addEventListener("click", event => { if (event.target === letterModal) closeLetter(); });

const answerMessage = document.getElementById("answer-message");
document.querySelectorAll("[data-answer]").forEach(button => {
  button.addEventListener("click", () => {
    answerMessage.textContent = button.dataset.answer === "Always" ? "I knew it — here's to us! ♡" : "That's my favourite answer — here's to us! ♡";
    burstHearts(30);
    launchFireworks(6);
    burstConfetti(35);
    setTimeout(() => showScene(6), 1300);
  });
});

document.getElementById("replay-journey").addEventListener("click", () => {
  memoryIndex = 0;
  renderMemory(0, 1);
  envelope.classList.remove("open");
  gift.classList.remove("open");
  document.querySelectorAll(".question-card").forEach(card => {
    card.classList.remove("revealed");
    card.setAttribute("aria-expanded", "false");
  });
  showScene(1);
});
document.getElementById("replay-fireworks").addEventListener("click", () => launchFireworks(12));

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
let fireworks = [];
let particles = [];
let animationFrame;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(dpr,0,0,dpr,0,0);
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function launchFirework() {
  if (reducedMotion) return;
  const x = 40 + Math.random() * (window.innerWidth - 80);
  const y = 70 + Math.random() * (window.innerHeight * .45);
  const colors = ["#e6c27a","#f5a7bd","#fff4d6","#c99a62"];
  const color = colors[Math.floor(Math.random() * colors.length)];
  for (let i = 0; i < 34; i++) {
    const angle = (Math.PI * 2 * i) / 34;
    const speed = 1.2 + Math.random() * 3;
    particles.push({x,y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,life:1,color,size:1+Math.random()*1.5});
  }
  fireworks.push({x,y,color,life:1});
}
function launchFireworks(count) {
  if (reducedMotion) return;
  for (let i = 0; i < count; i++) setTimeout(launchFirework, i * 180);
  if (!animationFrame) animateFireworks();
}
function animateFireworks() {
  ctx.clearRect(0,0,window.innerWidth,window.innerHeight);
  particles.forEach(p => {
    p.x += p.vx; p.y += p.vy; p.vy += .025; p.vx *= .99; p.life -= .018;
    ctx.globalAlpha = Math.max(p.life,0);
    ctx.fillStyle = p.color;
    ctx.beginPath(); ctx.arc(p.x,p.y,p.size,0,Math.PI*2); ctx.fill();
  });
  particles = particles.filter(p => p.life > 0);
  ctx.globalAlpha = 1;
  if (particles.length) animationFrame = requestAnimationFrame(animateFireworks);
  else animationFrame = null;
}

const music = document.getElementById("background-music");
const musicButton = document.getElementById("music-button");
const muteButton = document.getElementById("mute-button");
const musicFile = "";
musicButton.addEventListener("click", async () => {
  if (!music.paused) {
    music.pause();
    musicButton.classList.remove("playing");
    musicButton.setAttribute("aria-label","Play background music");
  } else {
    try {
      if (!musicFile) {
        musicButton.classList.add("failed");
        musicButton.setAttribute("aria-label","Add music.mp3 to enable music");
        return;
      }
      if (!music.src) music.src = musicFile;
      await music.play();
      musicButton.classList.add("playing");
      musicButton.classList.remove("failed");
      musicButton.setAttribute("aria-label","Pause background music");
    } catch (error) {
      musicButton.classList.add("failed");
      musicButton.setAttribute("aria-label","Music could not be played");
    }
  }
});
music.addEventListener("error", () => musicButton.classList.add("failed"));
muteButton.addEventListener("click", () => {
  music.muted = !music.muted;
  muteButton.classList.toggle("muted", music.muted);
  muteButton.setAttribute("aria-label", music.muted ? "Unmute music" : "Mute music");
  muteButton.title = music.muted ? "Unmute music" : "Mute music";
});

const secretModal = document.getElementById("secret-modal");
document.getElementById("secret-button").addEventListener("click", () => {
  secretModal.hidden = false;
  requestAnimationFrame(() => secretModal.classList.add("open"));
  burstHearts(12);
});
function closeSecret() {
  secretModal.classList.remove("open");
  setTimeout(() => { secretModal.hidden = true; }, 420);
}
document.getElementById("close-secret").addEventListener("click", closeSecret);
secretModal.addEventListener("click", event => {
  if (event.target === secretModal) closeSecret();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    if (!galleryViewer.hidden) closeGallery();
    if (!secretModal.hidden) closeSecret();
    if (!letterModal.hidden) closeLetter();
  }
  if (!galleryViewer.hidden && event.key === "ArrowLeft") moveGallery(-1);
  if (!galleryViewer.hidden && event.key === "ArrowRight") moveGallery(1);
});

renderMemory(0);
