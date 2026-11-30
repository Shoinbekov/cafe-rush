import { useEffect, useReducer } from 'react'
import Customer from './Customer'
import Counter from './Counter'
import Tray from './Tray'
import {
  createInitialState,
  gameReducer,
  levelFor,
  MAX_CUSTOMERS,
  MAX_LIVES,
  TICK_MS,
} from '../game/gameReducer'
import { sfx } from '../game/sound'

export default function Game({ onGameOver, onQuit }) {
  const [state, dispatch] = useReducer(gameReducer, null, createInitialState)
  const { status, paused, customers, tray, score, coins, stars, served, lives, event } = state
  const level = levelFor(served)
  const playing = status === 'playing' && !paused

  // Game loop: sends a tick every 100 ms while playing and not paused
  useEffect(() => {
    if (status !== 'playing' || paused) return undefined
    let last = performance.now()
    const id = setInterval(() => {
      const now = performance.now()
      dispatch({ type: 'tick', dt: now - last })
      last = now
    }, TICK_MS)
    return () => clearInterval(id)
  }, [status, paused])

  // Sound for each event (served / wrong / angry)
  useEffect(() => {
    if (event) sfx[event.type]?.()
  }, [event])

  // Report the result when the game ends
  useEffect(() => {
    if (status === 'over') onGameOver({ score, served })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status])

  const emptySlots = Math.max(0, MAX_CUSTOMERS - customers.length)

  return (
    <section className="game">
      <header className="hud">
        <div className="stat">
          <span>Score</span>
          <b>{score}</b>
        </div>
        <div className="stat">
          <span>Coins</span>
          <b>🪙 {coins}</b>
        </div>
        <div className="stat">
          <span>Stars</span>
          <b>⭐ {stars}</b>
        </div>
        <div className="stat">
          <span>Level</span>
          <b>{level}</b>
        </div>
        <div className="stat" aria-label={`${lives} lives left`}>
          <span>Lives</span>
          <b>
            {'❤️'.repeat(lives)}
            {'🖤'.repeat(MAX_LIVES - lives)}
          </b>
        </div>
        <button className="ghost" onClick={() => dispatch({ type: 'togglePause' })}>
          {paused ? '▶ Resume' : '⏸ Pause'}
        </button>
        <button className="ghost" onClick={onQuit}>
          ✕ Menu
        </button>
      </header>

      <div className="game-body">
        <div className="queue">
          {customers.map((c) => (
            <Customer key={c.id} customer={c} />
          ))}
          {Array.from({ length: emptySlots }, (_, i) => (
            <div key={`empty-${i}`} className="customer empty">
              Waiting…
            </div>
          ))}
        </div>

        <div className="station">
          <Tray
            key={event?.id}
            items={tray}
            shake={event?.type === 'wrong'}
            disabled={!playing}
            onServe={() => dispatch({ type: 'serve' })}
            onClear={() => dispatch({ type: 'clear' })}
          />
          <Counter disabled={!playing} onAdd={(id) => dispatch({ type: 'add', id })} />
        </div>
      </div>

      {event && (
        <div key={event.id} className={`toast toast-${event.type}`} role="status">
          {event.text}
        </div>
      )}

      {paused && (
        <div className="overlay">
          <div className="card">
            <h2>Paused</h2>
            <button className="primary big" onClick={() => dispatch({ type: 'togglePause' })}>
              ▶ Resume
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
