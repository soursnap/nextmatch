const teamsContainer = document.querySelector('#teams-container');

export function renderTeams(teams) {
  teams.forEach((team) => {
    const teamCard = document.createElement('button');
    teamCard.classList.add('team-card-button');

    const teamLogo = document.createElement('img');
    teamLogo.src = `./assets/logos/${team.id}.png`;

    const teamName = document.createElement('span');
    teamName.textContent = team.name;

    teamCard.append(teamLogo, teamName);
    teamsContainer.append(teamCard);
  });
}
