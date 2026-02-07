// ======================================================
// SÉLECTION DES ÉLÉMENTS
// ======================================================
const flowers = document.querySelectorAll('.flower');
const tufts = document.querySelectorAll('.tuft');
const scene = document.querySelector('.flowers');


// ======================================================
// 1️⃣ ANIMATION DE BALANCEMENT DES TOUFFES (HERBE)
// ======================================================
tufts.forEach(tuft => {
  let angle = Math.random() * 6 - 3; 
  let speed = Math.random() * 0.04 + 0.02;
  let direction = Math.random() > 0.5 ? 1 : -1;

  function sway() {
    angle += speed * direction;

    if (angle > 6 || angle < -6) {
      direction *= -1;
    }

    tuft.style.transform = `rotate(${angle}deg)`;
    requestAnimationFrame(sway);
  }

  sway();
});


// ======================================================
// 2️⃣ PARTICULES LUMINEUSES (FIREFLIES)
// ======================================================
function createParticle() {
  const particle = document.createElement('div');
  particle.className = 'particle';

  const size = Math.random() * 4 + 2;
  const startX = Math.random() * 100;
  const duration = Math.random() * 4000 + 3000;

  particle.style.width = `${size}px`;
  particle.style.height = `${size}px`;
  particle.style.left = `${startX}%`;
  particle.style.bottom = '0';

  scene.appendChild(particle);

  let start = null;

  function animate(timestamp) {
    if (!start) start = timestamp;
    const progress = timestamp - start;

    const y = (progress / duration) * 110;
    particle.style.bottom = `${y}%`;
    particle.style.opacity = `${1 - progress / duration}`;

    if (progress < duration) {
      requestAnimationFrame(animate);
    } else {
      particle.remove();
    }
  }

  requestAnimationFrame(animate);
}


setInterval(createParticle, 220);


function animate(timestamp) {
  if (!start) start = timestamp;
  const progress = timestamp - start;

  const y = (progress / duration) * 110;
  const x = startX + Math.sin(progress / 500) * 5; 
  particle.style.bottom = `${y}%`;
  particle.style.left = `${x}%`;
  particle.style.opacity = `${1 - progress / duration}`;

  if (progress < duration) requestAnimationFrame(animate);
  else particle.remove();
}



flowers.forEach(flower => {
  const petals = flower.querySelector('.petals');

  flower.addEventListener('click', () => {

    petals.classList.remove('spin');
    void petals.offsetWidth; 
    petals.classList.add('spin');

  });
});

// ======================================================
// LUCIOLE QUI CHANGE DE PLACE AU CLICK
// ======================================================

const firefly = document.getElementById('firefly');

function moveFirefly() {
  const x = Math.random() * 80 + 10;   
  const y = Math.random() * 70 + 15;

  firefly.style.left = x + "%";
  firefly.style.bottom = y + "%";

  
  firefly.style.transform = "scale(1.4)";
  setTimeout(() => firefly.style.transform = "scale(1)", 200);
}

firefly.addEventListener('click', e => {
  e.stopPropagation(); 
  moveFirefly();
});

