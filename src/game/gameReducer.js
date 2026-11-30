import { RECIPES } from './recipes'

export const TICK_MS = 100
export const MAX_LIVES = 3
export const MAX_CUSTOMERS = 4
export const MAX_TRAY = 4
const PATIENCE = 20000 // ms each customer waits at the start
const AVATARS = ['🧑', '👩', '👨', '🧔', '👵', '👧']

let idCounter = 0
const nextId = () => {
  idCounter += 1
  return idCounter
}

// Every 10 served customers = next level
export function levelFor(served) {
  return 1 + Math.floor(served / 10)
}

// Higher level = patience drains faster
function drainFor(level) {
  return 1 + (level - 1) * 0.15
}

// Higher level = new customers arrive faster
function spawnDelayFor(level) {
  return Math.max(1500, 3000 - (level - 1) * 150)
}

function newCustomer() {
  const recipe = RECIPES[Math.floor(Math.random() * RECIPES.length)]
  const avatar = AVATARS[Math.floor(Math.random() * AVATARS.length)]
  return { id: nextId(), recipe, avatar, remaining: PATIENCE, max: PATIENCE }
}

function makeEvent(type, text) {
  return { type, text, id: nextId() }
}

export function createInitialState() {
  return {
    status: 'playing', // 'playing' | 'over'
    paused: false,
    customers: [],
    tray: [],
    score: 0,
    coins: 0,
    stars: 0,
    served: 0,
    lives: MAX_LIVES,
    spawnTimer: 800,
    event: null, // { type: 'served' | 'wrong' | 'angry', text, id }
  }
}

export function gameReducer(state, action) {
  switch (action.type) {
    case 'tick':
      return tick(state, action.dt)
    case 'add':
      return addItem(state, action.id)
    case 'clear':
      return state.status === 'playing' ? { ...state, tray: [] } : state
    case 'serve':
      return serve(state)
    case 'togglePause':
      return state.status === 'playing' ? { ...state, paused: !state.paused } : state
    default:
      return state
  }
}

function tick(state, dt) {
  if (state.status !== 'playing' || state.paused) return state

  const level = levelFor(state.served)
  const drain = drainFor(level)

  let customers = state.customers.map((c) => ({ ...c, remaining: c.remaining - dt * drain }))
  let lives = state.lives
  let event = state.event

  // Customers whose patience ran out leave angry
  const left = customers.filter((c) => c.remaining <= 0)
  if (left.length > 0) {
    customers = customers.filter((c) => c.remaining > 0)
    lives -= left.length
    event = makeEvent('angry', '😠 A customer left angry! -1 life')
  }

  // New customers arrive
  let spawnTimer = state.spawnTimer - dt
  if (spawnTimer <= 0) {
    if (customers.length < MAX_CUSTOMERS) {
      customers = [...customers, newCustomer()]
      spawnTimer = spawnDelayFor(level)
    } else {
      spawnTimer = 0
    }
  }

  const status = lives <= 0 ? 'over' : 'playing'
  return { ...state, customers, lives, spawnTimer, event, status }
}

function addItem(state, id) {
  if (state.status !== 'playing' || state.paused || state.tray.length >= MAX_TRAY) return state
  return { ...state, tray: [...state.tray, id] }
}

function serve(state) {
  if (state.status !== 'playing' || state.paused || state.tray.length === 0) return state

  const trayKey = state.tray.join('|')
  const index = state.customers.findIndex((c) => c.recipe.steps.join('|') === trayKey)

  // Wrong order: lose a life
  if (index === -1) {
    const lives = state.lives - 1
    return {
      ...state,
      tray: [],
      lives,
      status: lives <= 0 ? 'over' : 'playing',
      event: makeEvent('wrong', '❌ Wrong order! -1 life'),
    }
  }

  // Correct order: faster service = more points, coins and stars
  const customer = state.customers[index]
  const ratio = Math.max(0, Math.min(1, customer.remaining / customer.max))
  const points = 10 + Math.round(ratio * 10)
  const coins = 5 + Math.round(ratio * 5)
  const stars = ratio > 0.6 ? 3 : ratio > 0.3 ? 2 : 1

  const served = state.served + 1
  const levelUp = levelFor(served) > levelFor(state.served)
  const text =
    `✅ +${points} pts · +${coins} 🪙` + (levelUp ? ` · 🎉 Level ${levelFor(served)}!` : '')

  return {
    ...state,
    customers: state.customers.filter((_, i) => i !== index),
    tray: [],
    score: state.score + points,
    coins: state.coins + coins,
    stars: state.stars + stars,
    served,
    event: makeEvent('served', text),
  }
}
