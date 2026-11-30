import { ingredientIcon, ingredientLabel } from '../game/recipes'

export default function Customer({ customer }) {
  const ratio = Math.max(0, Math.min(1, customer.remaining / customer.max))
  const mood = ratio > 0.5 ? 'good' : ratio > 0.25 ? 'warn' : 'bad'
  const orderText = customer.recipe.steps.map(ingredientLabel).join(', ')

  return (
    <article className={`customer mood-${mood}`}>
      <div className="avatar" aria-hidden="true">
        {customer.avatar}
      </div>
      <h3 className="recipe-name">{customer.recipe.name}</h3>
      <div className="order" aria-label={`Order: ${orderText}`}>
        {customer.recipe.steps.map((step, i) => (
          <span key={`${step}-${i}`}>
            {i > 0 && <i className="arrow">→</i>}
            {ingredientIcon(step)}
          </span>
        ))}
      </div>
      <div
        className="patience"
        role="progressbar"
        aria-label="Patience"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(ratio * 100)}
      >
        <div className="patience-fill" style={{ width: `${ratio * 100}%` }} />
      </div>
    </article>
  )
}
