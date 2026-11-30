import { useState } from 'react'
import StartScreen from './components/StartScreen'
import Game from './components/Game'
import GameOver from './components/GameOver'
import { loadHighScores, qualifiesForHighScore, saveHighScore } from './game/storage'

export default function App() {
  const [screen, setScreen] = useState('start') // 'start' | 'game' | 'over'
  const [runKey, setRunKey] = useState(0)
  const [result, setResult] = useState(null)
  const [qualifies, setQualifies] = useState(false)
  const [highScores, setHighScores] = useState(loadHighScores)

  function play() {
    setRunKey((k) => k + 1)
    setScreen('game')
  }

  function handleGameOver(finalResult) {
    setResult(finalResult)
    setQualifies(qualifiesForHighScore(finalResult.score))
    setScreen('over')
  }

  function handleSave(name) {
    setHighScores(
      saveHighScore({
        name,
        score: result.score,
        served: result.served,
        date: new Date().toISOString().slice(0, 10),
      }),
    )
  }

  return (
    <main className="app">
      {screen === 'start' && <StartScreen onPlay={play} highScores={highScores} />}

      {screen === 'game' && (
        <Game key={runKey} onGameOver={handleGameOver} onQuit={() => setScreen('start')} />
      )}

      {screen === 'over' && result && (
        <GameOver
          result={result}
          qualifies={qualifies}
          highScores={highScores}
          onSave={handleSave}
          onPlayAgain={play}
          onMenu={() => setScreen('start')}
        />
      )}
    </main>
  )
}
