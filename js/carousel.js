const teamsContainer = document.querySelector('#teams-container');

const prevButton = document.querySelector('#prev-button');

const nextButton = document.querySelector('#next-button');

export function initCarousel(teamCount) {
  const rotationStep = 360 / teamCount;

  let currentAngle = 0;

  prevButton.addEventListener('click', () => {
    currentAngle += rotationStep;
    updateTeamsContainerAngle(currentAngle);
  });

  nextButton.addEventListener('click', () => {
    currentAngle -= rotationStep;
    updateTeamsContainerAngle(currentAngle);
  });
}

function updateTeamsContainerAngle(currentAngle) {
  teamsContainer.style.transform = `translateZ(-1300px) rotateY(${currentAngle}deg)`;
}
