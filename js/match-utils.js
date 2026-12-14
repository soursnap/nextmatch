export function getLastFinishedMatch(teamSchedule) {
  return teamSchedule.findLast((match) => match.status === 'finished');
}

export function getNextMatch(teamSchedule) {
  return teamSchedule.find((match) => match.status === 'scheduled');
}
