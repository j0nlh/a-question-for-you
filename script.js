"use strict";

const startButton = document.querySelector(".hero-copy .button-primary");
const floatingHearts = document.querySelector(".floating-hearts");
const reasonCards = document.querySelectorAll(".reason-card");
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

// Keep the page visible even if JavaScript is unavailable.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.remove("reveal-pending");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.01 });
  revealItems.forEach((item) => {
    if (item.getBoundingClientRect().top >= window.innerHeight) {
      observer.observe(item);
      item.classList.add("reveal-pending");
    }
  });
}

function createHeart() {
  if (!floatingHearts || reducedMotion.matches) return;
  const heart = document.createElement("span");
  heart.className = "float-heart";
  heart.textContent = Math.random() > 0.5 ? "♥" : "♡";
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.setProperty("--duration", `${4 + Math.random() * 3}s`);
  heart.style.fontSize = `${12 + Math.random() * 17}px`;
  floatingHearts.appendChild(heart);
  heart.addEventListener("animationend", () => heart.remove());
  window.setTimeout(() => heart.remove(), 7500);
}

function releaseHearts(count, interval) {
  if (reducedMotion.matches) return;
  for (let i = 0; i < count; i++) window.setTimeout(createHeart, i * interval);
}

startButton?.addEventListener("click", () => releaseHearts(12, 120));

reasonCards.forEach((card) => {
  card.addEventListener("click", () => {
    const isOpen = card.classList.toggle("is-open");
    card.setAttribute("aria-expanded", String(isOpen));
  });
});

if (menuToggle && nav) {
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
}

// Open the apology letter.
const openApology = document.querySelector("#openApology");
const apologyLetter = document.querySelector("#apologyLetter");
const envelopeHint = document.querySelector("#envelopeHint");

if (openApology && apologyLetter) {
  openApology.addEventListener("click", () => {
    if (openApology.classList.contains("is-open")) return;
    openApology.classList.add("is-open");
    openApology.setAttribute("aria-expanded", "true");
    if (envelopeHint) envelopeHint.textContent = "Prej zemrës, veç për ty ♡";

    window.setTimeout(() => {
      apologyLetter.hidden = false;
      apologyLetter.scrollIntoView({
        behavior: reducedMotion.matches ? "instant" : "smooth",
        block: "start"
      });
      releaseHearts(12, 150);
    }, reducedMotion.matches ? 0 : 600);
  });
}

// Interactive heart and rotating love messages.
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

function createMiniHeart() {
  if (!heartContainer || reducedMotion.matches) return;
  const heart = document.createElement("span");
  heart.className = "mini-heart";
  heart.setAttribute("aria-hidden", "true");
  heart.textContent = Math.random() > .5 ? "♥" : "♡";
  const angle = Math.random() * Math.PI * 2;
  const distance = 60 + Math.random() * Math.min(160, window.innerWidth * .27);
  const colors = ["#c77f91", "#e9b9c1", "#b95e7b", "#f3a6bc", "#874858"];
  heart.style.setProperty("--x", `${Math.cos(angle) * distance}px`);
  heart.style.setProperty("--y", `${Math.sin(angle) * distance}px`);
  heart.style.setProperty("--rotation", `${Math.random() * 360}deg`);
  heart.style.setProperty("--heart-size", `${12 + Math.random() * 25}px`);
  heart.style.setProperty("--heart-color", colors[Math.floor(Math.random() * colors.length)]);
  heartContainer.appendChild(heart);
  heart.addEventListener("animationend", () => heart.remove());
  window.setTimeout(() => heart.remove(), 1800);
}

if (loveHeart && heartContainer && heartMessage) {
  loveHeart.addEventListener("click", () => {
    loveHeart.classList.remove("popping");
    void loveHeart.offsetWidth;
    loveHeart.classList.add("popping");

    for (let i = 0; i < 35; i++) createMiniHeart();

    heartMessage.classList.remove("show");
    void heartMessage.offsetWidth;
    heartMessage.textContent = loveMessages[heartClicks % loveMessages.length];
    heartMessage.classList.add("show");
    if (heartHint) heartHint.textContent = "Tap again, my love ♡";
    heartClicks++;
  });

  loveHeart.addEventListener("animationend", (event) => {
    if (event.animationName === "heartPop") loveHeart.classList.remove("popping");
  });
}
