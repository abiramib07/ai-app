# CLAUDE.md — AI Assistance Guide for Self-Improvement Tracker

> This file tells Claude Code exactly how this project works, what each file does,
> and how to help you extend or debug it effectively.

---

## Project Overview

**What it is:** A dark-themed, browser-based self-improvement tracker for an AI engineer
building a transport management system. Runs entirely in the browser — no server, no build step.

**Stack:** Vanilla HTML + CSS + JavaScript. Zero dependencies. Zero npm.

**Data:** Everything is stored in `localStorage` under the key `momentum-data`.

---

## File Map

| File | Role |
|------|------|
| `index.html` | Shell — all sections, modals, tab structure, orb backgrounds |
| `style.css` | All styling — CSS variables, layout, animations, responsive |
| `app.js` | All logic — state, rendering, timers, localStorage, confetti |
| `readme.md` | Original spec — the weekly tracker rules and philosophy |
| `CLAUDE.md` | This file — AI context and guidance |
| `HOW-TO-USE.md` | User-facing start guide |
| `TESTING.md` | Manual + automated test checklist |

---

## Architecture — app.js in 60 seconds

```
localStorage
    └── momentum-data  →  { "2026-04-19": { project: true, claude: false, ... }, ... }
    └── momentum-goals →  { goal1: true, goal2: false, ... }

State
    ├── weekOffset (int)   — 0 = current week, -1 = last week
    ├── data (object)      — full localStorage mirror
    └── timerState (obj)   — { project: { interval }, claude: null, ... }

Render cycle (called on every interaction)
    render()
      ├── updateWeekLabel()
      ├── renderScoreboard()      — builds .score-row per day
      ├── renderClaudeTracker()   — builds .claude-row per day
      ├── updateStats()           — fills stat-card values + bars
      └── applyGoals()            — syncs goal checkmarks
```

**Key functions to know:**

```js
toggle(dateStr, checkKey)           // flip a scoreboard checkbox
toggleClaudeCheck(dateStr, field)   // flip tried/useful/again
saveClaudeNote(dateStr, value)      // persist free-text note
changeWeek(dir)                     // -1 prev, +1 next
startTimer(name, duration)          // also acts as stop toggle
showModal(emoji, title, msg)        // win celebration popup
confetti()                          // burst of colored particles
```

**Date key format:** `"YYYY-MM-DD"` (ISO, from `date.toISOString().slice(0,10)`)

---

## CSS Variable Reference

```css
--bg        #0a0a12    /* page background */
--surface   rgba(255,255,255,0.04)   /* card backgrounds */
--accent    #7c6aff    /* primary purple */
--accent2   #a855f7    /* secondary purple */
--accent3   #06b6d4    /* cyan highlight */
--green     #22c55e
--yellow    #eab308
--red       #ef4444
--text      #f0f0ff    /* primary text */
--text2     #9090b0    /* secondary/muted */
--text3     #5a5a7a    /* very muted */
```

---

## Common Claude Tasks

### Add a new daily habit checkbox
1. Add an entry to the `CHECKS` array in `app.js`:
   ```js
   { key: 'meditate', label: '🧘 Meditate 10m' }
   ```
2. The scoreboard re-renders automatically. No other changes needed.

### Change timer durations
Edit the `data-duration` and `startTimer` call in `index.html`:
```html
<button class="timer-btn" onclick="startTimer('project', 1200)">Start</button>
<!-- 1200 = 20 mins in seconds -->
```

### Add a new tab
1. Add a `<button class="tab">` in the tabs div in `index.html`
2. Add a `<section class="tab-content" id="tab-yourname">` in `index.html`
3. No JS changes needed — `showTab()` handles it generically.

### Change the color theme
All colors are CSS variables in `:root` in `style.css`. Change `--accent` for a full theme shift.

### Export data
Add this snippet anywhere in `app.js` and call it:
```js
function exportData() {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'momentum-backup.json';
  a.click();
}
```

### Clear all data (reset)
```js
localStorage.removeItem('momentum-data');
localStorage.removeItem('momentum-goals');
location.reload();
```

---

## What NOT to change (without good reason)

- `dateKey()` format — changing this breaks all stored data
- `data[dk]` structure — keys like `project`, `claude`, `win` are hardcoded in several places
- CSS variables names — used throughout; rename with find-replace only

---

## Known Limitations

- No backend — data lives only in this browser on this device
- No sync across devices (by design — keep it simple)
- Week navigation only goes backward (future weeks blocked at `weekOffset >= 0`)
- Timer does not persist across page refresh (ephemeral by design)

---

## Project Context (for Claude)

The user is building an **AI Fleet Copilot for Indian Transport Owners** (`transport-management-system/`).
This tracker exists to keep them disciplined — 20m project work, 10m Claude learning, 15m experiments daily.
Suggestions should be minimal, practical, and shipping-oriented. No over-engineering.
