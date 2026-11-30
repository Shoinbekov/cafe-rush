import { ingredientIcon, ingredientLabel } from '../game/recipes'

export default function Tray({ items, shake, disabled, onServe, onClear }) {
  const hasItems = items.length > 0

  return (
    <div className={`tray ${shake ? 'shake' : ''}`}>
      <div className="tray-items">
        {hasItems ? (
          items.map((id, i) => (
            <span key={`${id}-${i}`} className="tray-item" title={ingredientLabel(id)}>
              {ingredientIcon(id)}
            </span>
          ))
        ) : (
          <span className="tray-empty">Tray is empty. Add ingredients in the right order.</span>
        )}
      </div>
      <div className="tray-actions">
        <button className="ghost" onClick={onClear} disabled={disabled || !hasItems}>
          🗑 Clear
        </button>
        <button className="primary" onClick={onServe} disabled={disabled || !hasItems}>
          Serve ✅
        </button>
      </div>
    </div>
  )
}
