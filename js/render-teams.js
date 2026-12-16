const teamsContainer = document.querySelector('#teams-container');

export function renderTeams(teams) {
  teams.forEach((team, index) => {
    const yRotateAngle = index * (360 / teams.length);
    const teamCard = document.createElement('button');
    teamCard.classList.add('team-card-button');

    const teamLogo = document.createElement('img');
    teamLogo.src = `./assets/logos/${team.id}.png`;

    const teamName = document.createElement('span');
    teamName.textContent = team.name;

    teamCard.append(teamLogo, teamName);
    teamCard.style.transform = `rotateY(${yRotateAngle}deg) translateZ(1400px)`;
    teamsContainer.append(teamCard);
  });
}
