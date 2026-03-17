const container = document.getElementById("card-container");

let profiles = [];
let currentIndex = 0;
let photoIndex = 0;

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

  const profile = profiles[currentIndex % profiles.length];
  photoIndex = 0;

  const card = document.createElement("div");
  card.className = "card";

  const yesOverlay = document.createElement("div");
  yesOverlay.className = "overlay yes";
  yesOverlay.textContent = "YES";

  const nopeOverlay = document.createElement("div");
  nopeOverlay.className = "overlay nope";
  nopeOverlay.textContent = "NOPE";

  const img = document.createElement("img");
  img.src = profile.images[photoIndex];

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

  // ⭐ MISSING HANDLER — THIS FIXES SWIPING
  card.addEventListener("touchmove", e => {

    moveX = e.touches[0].clientX - startX;

    card.style.transform = `translateX(${moveX}px) rotate(${moveX * 0.05}deg)`;

    if (moveX > 0) {
      yesOverlay.style.opacity = Math.min(moveX / 120, 1);
      nopeOverlay.style.opacity = 0;
    } else {
      nopeOverlay.style.opacity = Math.min(-moveX / 120, 1);
      yesOverlay.style.opacity = 0;
    }

  });

  card.addEventListener("touchend", e => {

    const tapDistance = Math.abs(moveX);

    if (tapDistance < 10) {

      const tapX = e.changedTouches[0].clientX;
      const screenMid = window.innerWidth / 2;

      if (tapX > screenMid) {
        nextPhoto(profile, img);
      } else {
        previousPhoto(profile, img);
      }

      return;
    }

    card.style.transition = "transform 0.3s ease";

    if (moveX > 120) {

      showMatch(profile);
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

function nextPhoto(profile, img) {

  photoIndex++;

  if (photoIndex >= profile.images.length) {
    photoIndex = profile.images.length - 1;
  }

  img.src = profile.images[photoIndex];
}

function previousPhoto(profile, img) {

  photoIndex--;

  if (photoIndex < 0) {
    photoIndex = 0;
  }

  img.src = profile.images[photoIndex];
}

function showMatch(profile){

  const matchScreen = document.getElementById("match-screen");
  const matchPhoto = document.getElementById("match-photo");

  matchPhoto.src = `images/${profile.photos[0]}`;

  matchScreen.classList.remove("hidden");

  document.getElementById("message-btn").onclick = () => {
    window.location.href = `chat.html?id=${profile.id}`;
  };

  document.getElementById("continue-btn").onclick = () => {
    matchScreen.classList.add("hidden");
  };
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
    card.remove();
    showNextCard();
  }, 300);
}