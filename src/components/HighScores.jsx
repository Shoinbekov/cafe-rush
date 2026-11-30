export default function HighScores({ list }) {
  if (list.length === 0) {
    return <p className="muted">No high scores yet. Be the first!</p>
  }

  return (
    <ol className="highscores">
      {list.map((entry, i) => (
        <li key={`${entry.name}-${entry.date}-${i}`}>
          <span>
            {i + 1}. {entry.name}
          </span>
          <b>{entry.score}</b>
        </li>
      ))}
    </ol>
  )
}
