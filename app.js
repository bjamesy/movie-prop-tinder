const container = document.getElementById("card-container");

fetch("profiles.json")
  .then(res => res.json())
  .then(data => {

    const profiles = data.profiles.map(profile => {
      return {
        name: profile.name,
        age: profile.age,
        location: profile.location,
        occupation: profile.occupation,
        bio: profile.bio,
        img: "images/" + profile.photos[0]
      };
    });

    profiles.reverse().forEach(createCard);
  });


  function createCard(profile){

    const card = document.createElement("div");
    card.className = "card";
    card.style.backgroundImage = `url(${profile.img})`;
  
    const like = document.createElement("div");
    like.className = "badge like";
    like.innerText = "LIKE";
  
    const nope = document.createElement("div");
    nope.className = "badge nope";
    nope.innerText = "NOPE";
  
    const info = document.createElement("div");
    info.className = "profile-info";
  
    info.innerHTML = `
      <h2>${profile.name}, ${profile.age}</h2>
      <p>${profile.occupation}</p>
      <p>${profile.location}</p>
    `;
  
    card.appendChild(like);
    card.appendChild(nope);
    card.appendChild(info);
  
    container.appendChild(card);
  
    addSwipe(card, like, nope);
  }

function addSwipe(card, like, nope){

  let startX = 0;

  card.addEventListener("touchstart", e=>{
    startX = e.touches[0].clientX;
  });

  card.addEventListener("touchmove", e=>{

    let moveX = e.touches[0].clientX - startX;

    card.style.transform =
      `translateX(${moveX}px) rotate(${moveX * 0.05}deg)`;

    if(moveX > 0){
      like.style.opacity = Math.min(moveX / 100, 1);
      nope.style.opacity = 0;
    } else {
      nope.style.opacity = Math.min(-moveX / 100, 1);
      like.style.opacity = 0;
    }

  });

  card.addEventListener("touchend", e=>{

    let moveX = e.changedTouches[0].clientX - startX;

    if(Math.abs(moveX) > 120){

      card.style.transition = "0.3s";

      card.style.transform =
        `translateX(${moveX > 0 ? 1000 : -1000}px)`;

      setTimeout(()=>{
        card.remove();
      },300);

    } else {

      card.style.transition = "0.3s";
      card.style.transform = "";

      like.style.opacity = 0;
      nope.style.opacity = 0;
    }

  });
}