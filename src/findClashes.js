const { hasClash } = require('./clash');

function findClashes(sessions) {
  const pairs = [];
  for (let i = 0; i < sessions.length; i++) {
    for (let j = i + 1; j < sessions.length; j++) {
      if (hasClash(sessions[i], sessions[j])) {
        pairs.push([sessions[i], sessions[j]]);
      }
    }
  }
  return pairs;
}

module.exports = { findClashes };
