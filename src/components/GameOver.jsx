import { useState } from 'react'
import HighScores from './HighScores'

export default function GameOver({ result, qualifies, highScores, onSave, onPlayAgain, onMenu }) {
  const [name, setName] = useState('')
  const [saved, setSaved] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    onSave(name.trim() || 'Anonymous')
    setSaved(true)
  }

  return (
    <section className="screen card">
      <h1>Game Over</h1>
      <p>
        Score: <b>{result.score}</b>
      </p>
      <p>
        Customers served: <b>{result.served}</b>
      </p>

      {qualifies && !saved && (
        <form onSubmit={handleSubmit}>
          <p>🏆 New high score! Enter your name:</p>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={12}
            placeholder="Your name"
            aria-label="Your name"
          />
          <button className="primary" type="submit">
            Save score
          </button>
        </form>
      )}

      <h2>High scores</h2>
      <HighScores list={highScores} />

      <div className="actions">
        <button className="primary" onClick={onPlayAgain}>
          ▶ Play again
        </button>
        <button className="ghost" onClick={onMenu}>
          Menu
        </button>
      </div>
    </section>
  )
}
