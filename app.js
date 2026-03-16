const container = document.getElementById("card-container");

let profiles = [];
let currentIndex = 0;

fetch("profiles.json")
  .then(res => res.json())
  .then(data => {
    profiles = data.profiles.map(profile => ({
      ...profile,
      images: profile.photos.map(p => `images/${p}`)
    }));

    showNextCard();
  });

function showNextCard() {
  if (profiles.length === 0) return;

  const profile = profiles[currentIndex % profiles.length];

  const card = document.createElement("div");
  card.className = "card";

  const yesOverlay = document.createElement("div");
  yesOverlay.className = "overlay yes";
  yesOverlay.textContent = "YES";

  const nopeOverlay = document.createElement("div");
  nopeOverlay.className = "overlay nope";
  nopeOverlay.textContent = "NOPE";

  const img = document.createElement("img");
  img.src = profile.images[0];

  const info = document.createElement("div");
  info.className = "profile-info";

  info.innerHTML = `
    <h2>${profile.name}, ${profile.age}</h2>
    <p>${profile.occupation} • ${profile.location}</p>
    <p>${profile.bio}</p>
  `;

  card.appendChild(yesOverlay);
  card.appendChild(nopeOverlay);
  card.appendChild(img);
  card.appendChild(info);

  container.appendChild(card);

  let startX = 0;
  let moveX = 0;

  card.addEventListener("touchstart", e => {
    startX = e.touches[0].clientX;
    card.style.transition = "none";
  });

  card.addEventListener("touchmove", e => {
    moveX = e.touches[0].clientX - startX;

    card.style.transform =
      `translateX(${moveX}px) rotate(${moveX * 0.05}deg)`;

    if (moveX > 0) {
      yesOverlay.style.opacity = Math.min(moveX / 120, 1);
      nopeOverlay.style.opacity = 0;
    } else {
      nopeOverlay.style.opacity = Math.min(-moveX / 120, 1);
      yesOverlay.style.opacity = 0;
    }
  });

  card.addEventListener("touchend", () => {

    card.style.transition = "transform 0.3s ease";

    if (moveX > 120) {
      swipe(card, "YES");
    } else if (moveX < -120) {
      swipe(card, "NO");
    } else {
      card.style.transform = "translateX(0)";
      yesOverlay.style.opacity = 0;
      nopeOverlay.style.opacity = 0;
    }

    moveX = 0;
  });
}

function swipe(card, choice) {

  const profile = profiles[currentIndex % profiles.length];

  console.log(`${choice} for ${profile.name}`);

  if (choice === "YES") {
    card.style.transform = "translateX(1200px) rotate(25deg)";
  } else {
    card.style.transform = "translateX(-1200px) rotate(-25deg)";
  }

  currentIndex++;

  setTimeout(() => {
    container.innerHTML = "";
    showNextCard();
  }, 300);
}