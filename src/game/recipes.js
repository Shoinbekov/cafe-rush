// Ingredients the player can put on the tray
export const INGREDIENTS = [
  { id: 'espresso', label: 'Espresso', icon: '☕' },
  { id: 'milk', label: 'Milk', icon: '🥛' },
  { id: 'chocolate', label: 'Chocolate', icon: '🍫' },
  { id: 'ice', label: 'Ice', icon: '🧊' },
  { id: 'matcha', label: 'Matcha', icon: '🍵' },
  { id: 'honey', label: 'Honey', icon: '🍯' },
  { id: 'croissant', label: 'Croissant', icon: '🥐' },
  { id: 'cake', label: 'Cake', icon: '🍰' },
  { id: 'berries', label: 'Berries', icon: '🍓' },
]

// Orders. "steps" is the exact order the ingredients must be added to the tray.
export const RECIPES = [
  { id: 'latte', name: 'Latte', icon: '☕', steps: ['espresso', 'milk'] },
  { id: 'mocha', name: 'Mocha', icon: '🍫', steps: ['espresso', 'chocolate', 'milk'] },
  { id: 'iced', name: 'Iced Coffee', icon: '🧊', steps: ['espresso', 'ice', 'milk'] },
  { id: 'matcha', name: 'Matcha Latte', icon: '🍵', steps: ['matcha', 'milk'] },
  { id: 'honeymatcha', name: 'Honey Matcha', icon: '🍯', steps: ['matcha', 'honey'] },
  { id: 'croissant', name: 'Croissant', icon: '🥐', steps: ['croissant'] },
  { id: 'cheesecake', name: 'Cheesecake', icon: '🍰', steps: ['cake', 'berries'] },
]

const byId = Object.fromEntries(INGREDIENTS.map((i) => [i.id, i]))

export function ingredientIcon(id) {
  return byId[id]?.icon ?? '❔'
}

export function ingredientLabel(id) {
  return byId[id]?.label ?? id
}
