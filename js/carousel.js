const teamsContainer = document.querySelector('#teams-container');

const prevButton = document.querySelector('#prev-button');

const nextButton = document.querySelector('#next-button');

export function initCarousel(teamCount) {
  const allCards = document.querySelectorAll('.team-card-button');
  allCards[0].classList.add('active');
  const rotationStep = 360 / teamCount;

  let currentAngle = 0;

  let activeIndex = 0;

  prevButton.addEventListener('click', () => {
    currentAngle += rotationStep;
    updateTeamsContainerAngle(currentAngle);
    allCards[activeIndex].classList.remove('active');
    activeIndex = getCardIndex(currentAngle, rotationStep, teamCount);
    allCards[activeIndex].classList.add('active');
  });

  nextButton.addEventListener('click', () => {
    currentAngle -= rotationStep;
    updateTeamsContainerAngle(currentAngle);
    allCards[activeIndex].classList.remove('active');
    activeIndex = getCardIndex(currentAngle, rotationStep, teamCount);
    allCards[activeIndex].classList.add('active');
  });
}

function updateTeamsContainerAngle(currentAngle) {
  teamsContainer.style.transform = `translateZ(-1300px) rotateY(${currentAngle}deg)`;
}

function getCardIndex(currentAngle, rotationStep, teamCount) {
  const rawIndex = -currentAngle / rotationStep;
  return ((rawIndex % teamCount) + teamCount) % teamCount;
}
