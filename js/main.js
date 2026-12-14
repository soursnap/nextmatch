import { fetchEPLTeams, fetchTeamSchedule } from './football-api.js';
import { getLastFinishedMatch, getNextMatch } from './match-utils.js';

const eplTeams = await fetchEPLTeams();

const tottenhamTeam = eplTeams.find((team) => team.id.toLowerCase().includes('tottenham'));

const tottenhamSchedule = await fetchTeamSchedule(tottenhamTeam.id);

const tottenhamLastMatch = getLastFinishedMatch(tottenhamSchedule);

const tottenhamNextmatch = getNextMatch(tottenhamSchedule);

// console.log(eplTeams);
// console.log(tottenhamSchedule);
console.log(tottenhamLastMatch);
console.log(tottenhamNextmatch);
