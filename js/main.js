import { fetchEPLTeams, fetchTeamSchedule } from './football-api.js';
import { getLastFinishedMatch, getNextMatch } from './match-utils.js';
import { renderTeams } from './render-teams.js';
import { initCarousel } from './carousel.js';

const teams = await fetchEPLTeams();

renderTeams(teams);

initCarousel(teams.length);
