import { INGREDIENTS } from '../game/recipes'

export default function Counter({ onAdd, disabled }) {
  return (
    <div className="counter" aria-label="Ingredients">
      {INGREDIENTS.map((ing) => (
        <button
          key={ing.id}
          className="ingredient"
          onClick={() => onAdd(ing.id)}
          disabled={disabled}
          aria-label={ing.label}
        >
          <span className="ing-icon" aria-hidden="true">
            {ing.icon}
          </span>
          <span className="ing-label">{ing.label}</span>
        </button>
      ))}
    </div>
  )
}
