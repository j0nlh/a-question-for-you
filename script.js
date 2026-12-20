

const startButton = document.querySelector(".hero-copy .button-primary");
const floatingHearts = document.querySelector(".floating-hearts");
const reasonCards = document.querySelectorAll(".reason-card");
const yesButton = document.querySelector("#yesButton");
const thinkButton = document.querySelector("#thinkButton");
const answerMessage = document.querySelector("#answerMessage");
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav");

// Smoothly guide the visitor into the story and release a few floating hearts.
startButton.addEventListener("click", () => {
  document.querySelector("#story").scrollIntoView({ behavior: "smooth" });
  for (let i = 0; i < 12; i++) {
    window.setTimeout(createHeart, i * 120);
  }
});

function createHeart() {
  const heart = document.createElement("span");
  heart.className = "float-heart";
  heart.textContent = Math.random() > 0.5 ? "♥" : "♡";
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.setProperty("--duration", `${4 + Math.random() * 3}s`);
  heart.style.fontSize = `${12 + Math.random() * 17}px`;
  floatingHearts.appendChild(heart);
  heart.addEventListener("animationend", () => heart.remove());
}


reasonCards.forEach((card) => {
  card.addEventListener("click", () => {
    const isOpen = card.classList.toggle("is-open");
    card.setAttribute("aria-expanded", String(isOpen));
  });
});


yesButton.addEventListener("click", () => {
  answerMessage.textContent = "Mke bo njeriun ma tlumtur nbot, te dua";
  for (let i = 0; i < 24; i++) {
    window.setTimeout(createHeart, i * 90);
  }
});

thinkButton.addEventListener("click", () => {
  answerMessage.textContent = "Te dua shum Shejlla.";
   for (let i = 0; i < 24; i++) {
    window.setTimeout(createHeart, i * 90);
  }
});
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});


const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}


const loveHeart = document.querySelector("#loveHeart");
const heartContainer = document.querySelector("#heartContainer");
const heartMessage = document.querySelector("#heartMessage");
const heartHint = document.querySelector("#heartHint");

const loveMessages = [
  "Të dua shumë, Klarushe. Më fal që të kam lëndu. ♡",

  "Du me ta dëshmu me vepra sa shumë vlen për mu. ♡",

  "Buzëqeshja jote është një prej gjërave ma të bukura në jetën time.",

  "Nuk du vetëm me të thanë që më intereson për ty. Du edhe me ta dëshmu.",

  "Gjithmonë ki me pas një vend të veçantë në zemrën time. ♡"
];

let heartClicks = 0;

loveHeart.addEventListener("click", () => {

  loveHeart.classList.remove("popping");

  void loveHeart.offsetWidth;

  loveHeart.classList.add("popping");

  // Create 35 little hearts on every click
  for (let i = 0; i < 35; i++) {
    createMiniHeart();
  }

  heartMessage.classList.remove("show");

  void heartMessage.offsetWidth;

  heartMessage.textContent =
    loveMessages[heartClicks % loveMessages.length];

  heartMessage.classList.add("show");

  heartHint.textContent = "Tap again, my love ♡";

  heartClicks++;
});

loveHeart.addEventListener("animationend", (event) => {
  if (event.animationName === "heartPop") {
    loveHeart.classList.remove("popping");
  }
});

function createMiniHeart() {

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const heart = document.createElement("span");

  heart.className = "mini-heart";

  heart.textContent = Math.random() > .5 ? "♥" : "♡";

  const angle = Math.random() * Math.PI * 2;
  const distance = 60 + Math.random() * 160;

  const x = Math.cos(angle) * distance;
  const y = Math.sin(angle) * distance;

  const colors = [
    "#c77f91",
    "#e9b9c1",
    "#b95e7b",
    "#f3a6bc",
    "#874858"
  ];

  heart.style.setProperty("--x", `${x}px`);
  heart.style.setProperty("--y", `${y}px`);

  heart.style.setProperty(
    "--rotation",
    `${Math.random() * 360}deg`
  );

  heart.style.setProperty(
    "--heart-size",
    `${12 + Math.random() * 25}px`
  );

  heart.style.setProperty(
    "--heart-color",
    colors[Math.floor(Math.random() * colors.length)]
  );

  heartContainer.appendChild(heart);

  heart.addEventListener("animationend", () => {
    heart.remove();
  });
}


const openApology = document.querySelector("#openApology");
const apologyLetter = document.querySelector("#apologyLetter");
const envelopeHint = document.querySelector("#envelopeHint");
const forgiveButton = document.querySelector("#forgiveButton");
const timeButton = document.querySelector("#timeButton");
const apologyMessage = document.querySelector("#apologyMessage");

openApology.addEventListener("click", () => {
  if (openApology.classList.contains("is-open")) return;

  openApology.classList.add("is-open");
  openApology.setAttribute("aria-expanded", "true");

  envelopeHint.textContent = "Prej zemrës, veç për ty ♡";

  setTimeout(() => {
    apologyLetter.hidden = false;

    apologyLetter.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

    for (let i = 0; i < 12; i++) {
      setTimeout(createHeart, i * 150);
    }
  }, 600);
});

forgiveButton.addEventListener("click", () => {
  apologyMessage.textContent =
    "Faleminderit që po më dëgjon, Klarushe. " +
    "Du me të dëgju edhe unë, e me i përmirësu gjërat. " +
    "Të dua shumë. ♡";

  for (let i = 0; i < 24; i++) {
    setTimeout(createHeart, i * 90);
  }
});

timeButton.addEventListener("click", () => {
  apologyMessage.textContent =
    "E kuptoj plotësisht, Klarushe. " +
    "Merre krejt kohën që të duhet. " +
    "Kur të jesh gati me fol, unë jam këtu. ♡";
});
