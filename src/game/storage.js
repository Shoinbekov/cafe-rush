const KEY = 'cafe-rush.highscores'
const MAX_ENTRIES = 5

export function loadHighScores() {
  try {
    const raw = localStorage.getItem(KEY)
    const list = raw ? JSON.parse(raw) : []
    return Array.isArray(list) ? list.slice(0, MAX_ENTRIES) : []
  } catch {
    return []
  }
}

export function qualifiesForHighScore(score) {
  if (score <= 0) return false
  const list = loadHighScores()
  return list.length < MAX_ENTRIES || score > list[list.length - 1].score
}

export function saveHighScore(entry) {
  const list = [...loadHighScores(), entry]
    .sort((a, b) => b.score - a.score)
    .slice(0, MAX_ENTRIES)
  try {
    localStorage.setItem(KEY, JSON.stringify(list))
  } catch {
    // storage may be blocked; the game still works without saving
  }
  return list
}
