'use strict';

import { API_KEY } from './config.js';

const BASE_URL = 'https://openfootapi.com/v1';

// TODO: Докрутить эндпоинт, чтобы получать команды из других лиг
async function fetchEPLTeams() {
  const response = await fetch(`${BASE_URL}/standings?competition=comp_premier_league_eng`, {
    headers: { Authorization: `Bearer ${API_KEY}` },
  });
  const result = await response.json();

  const eplTeams = result.data.table.map((elem) => ({ id: elem.team.id, name: elem.team.name }));

  return eplTeams;
}

async function fetchMatchesByTeamId(teamId) {
  const currentSeason = getCurrentSeason();
  const response = await fetch(`${BASE_URL}/matches?team=${teamId}&season=${currentSeason}`, {
    headers: { Authorization: `Bearer ${API_KEY}` },
  });
  const result = await response.json();

  return result;
}

function getCurrentSeason() {
  const now = new Date();
  let currentYear = now.getFullYear();
  const currentMonth = now.getMonth();
  if (currentMonth <= 6) {
    currentYear -= 1;
  }
  const nextYear = String(currentYear + 1).slice(2);

  const currentSeason = `${currentYear}/${nextYear}`;

  return currentSeason;
}

//OPENFOOT API использует разные id одной и той же команды для получения матчей АПЛ и Еврокубков
async function fetchTeamSchedule(teamId) {
  const eurTeamId = teamId.slice(0, -3) + 'eur';
  const teamIds = [teamId, eurTeamId];

  const allMatchesData = teamIds.map((id) => fetchMatchesByTeamId(id));

  const result = await Promise.all(allMatchesData);

  const allMatches = [result[0].data, result[1].data]
    .flat()
    .sort((a, b) => new Date(a.kickoffAt) - new Date(b.kickoffAt));

  return allMatches;
}

function getLastFinishedMatch(teamSchedule) {
  return teamSchedule.findLast((match) => match.status === 'finished');
}

function getNextMatch(teamSchedule) {
  return teamSchedule.find((match) => match.status === 'scheduled');
}
