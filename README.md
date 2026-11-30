# ☕ Café Rush

Café Rush is a café simulator in the browser. You run a small café: customers arrive with orders, and you prepare them by tapping ingredients in the right order before their patience runs out.

## Idea

- Customers come with orders (latte, mocha, iced coffee, matcha, croissant, cheesecake, and more).
- Each customer has a patience bar that drains over time. It changes color from green to yellow to red.
- Tap ingredients in the exact order shown on the order, then press **Serve**.
- Correct order = points, coins and stars. The faster you serve, the more you earn.
- Wrong order or an angry customer = lose 1 of 3 lives.
- Every 10 served customers is a new level: patience drains faster and customers arrive more often.
- The game ends when all lives are gone. The top 5 scores are saved in the browser (localStorage).

## Features

- Start screen with instructions and high scores
- Game screen with queue, counter, tray, score, coins, stars, level and lives
- Pause and "Play again" on game over
- Animations and sound feedback for served, wrong and angry events
- Responsive layout from 320px phones to desktop, portrait and landscape, touch-friendly buttons (44px+)

## Tech

- React 18 + Vite
- Plain CSS (no UI library)
- No external images or APIs
- Deployable to Vercel as a static site

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Project structure

```
src/
├── App.jsx                 # screens: start, game, game over
├── main.jsx
├── index.css
├── components/
│   ├── StartScreen.jsx
│   ├── Game.jsx            # game loop and layout
│   ├── Customer.jsx
│   ├── Counter.jsx         # ingredient buttons
│   ├── Tray.jsx            # tray, Serve and Clear
│   ├── HighScores.jsx
│   └── GameOver.jsx
└── game/
    ├── recipes.js          # ingredients and recipes
    ├── gameReducer.js      # all game logic
    ├── storage.js          # high scores in localStorage
    └── sound.js            # sound effects (Web Audio)
```

## How this project was made (AI prompt)

This project was generated with an AI assistant using the prompt below.

```
Create a complete, fully functional React single-page application (Vite + React) called "Café Rush".

Idea: the player runs a small café. Customers arrive with random orders (coffee, tea, croissant, cheesecake, etc.) and show a patience bar that slowly empties. The player clicks the ingredients/items to prepare each order and serves it before the patience runs out. Correct and fast orders earn coins and stars; wrong or late orders lose a life. The game ends when all lives are gone, and the final score is saved to a local high-score table.

Requirements:
- Start screen with "Play" button, short instructions, and the current high score.
- Game screen: customers queue at the top, the counter with ingredient buttons at the bottom, a live score, coins, lives (hearts), and a level that increases every 10 served customers (faster patience drain).
- Each customer has an order shown as icons and text, and a patience bar that changes color (green → yellow → red).
- Orders must be prepared in the right order: clicking ingredients adds them to a tray; a "Serve" button checks the tray against the order.
- Sound and visual feedback: a short animation when an order is served correctly, a shake when it is wrong.
- Pause button and a game-over screen with score, served customers count, and "Play again".
- High-score table stored in localStorage (top 5, with name input for new records).
- Fully responsive: works from 320px phones to desktop, with touch-friendly buttons (at least 44px) and no horizontal scrolling. Support portrait and landscape.
- Visually appealing: warm café theme, rounded cards, smooth CSS transitions, emoji or simple SVG icons, no external images required.
- Use only React and plain CSS (no UI library). Keep the code organized into components (Game, Customer, Counter, Tray, HighScores, StartScreen, GameOver).
- The app must work with `npm run build` and be deployable to Vercel as a static site.

Output: the complete project file structure and the full code of every file.
```

## Deploy

Vercel: import the GitHub repository, Framework Preset **Vite**, Build Command `npm run build`, Output Directory `dist`.
