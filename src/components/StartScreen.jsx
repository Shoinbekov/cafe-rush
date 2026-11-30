import HighScores from './HighScores'

export default function StartScreen({ onPlay, highScores }) {
  return (
    <section className="screen card">
      <h1>☕ Café Rush</h1>
      <p className="lead">Run the café. Customers are waiting, and their patience runs out fast.</p>

      <ol className="howto">
        <li>Read the customer's order. Icons go left to right, and that is the order to follow.</li>
        <li>Tap the ingredients in the same order. They appear in the tray.</li>
        <li>Press <b>Serve</b>. Correct order gives points, coins and stars. Wrong order costs a life.</li>
        <li>Don't let patience run out. You have 3 lives.</li>
      </ol>

      <button className="primary big" onClick={onPlay}>
        ▶ Play
      </button>

      <h2>High scores</h2>
      <HighScores list={highScores} />
    </section>
  )
}
