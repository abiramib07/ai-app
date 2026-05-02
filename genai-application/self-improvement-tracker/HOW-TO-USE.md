# How to Start & Use — Momentum Tracker

No installs. No setup. Just open and go.

---

## Starting the App

### Option 1 — Double-click (simplest)
```
Open:  self-improvement-tracker/index.html
       → double-click it in File Explorer
       → opens in your default browser
```

### Option 2 — VS Code Live Server (recommended for development)
```
1. Install extension: "Live Server" by Ritwick Dey
2. Right-click index.html in VS Code sidebar
3. Click "Open with Live Server"
4. Opens at: http://127.0.0.1:5500/self-improvement-tracker/index.html
```

### Option 3 — Python quick server
```bash
cd e:/genai-application/self-improvement-tracker
python -m http.server 3000
# Open: http://localhost:3000
```

### Option 4 — Node quick server
```bash
cd e:/genai-application/self-improvement-tracker
npx serve .
# Follow the URL shown in terminal
```

> **All options work.** The app uses zero server features — it's 100% static.

---

## Daily Workflow (45 mins)

```
Morning → Open the tracker
         → Find today's row (highlighted with "TODAY" tag)
```

### Step 1 — Project Work (20 mins)
1. Click **"Start"** on the **Project Work** timer (bottom of Scoreboard tab)
2. Work on your transport AI project for 20 minutes
3. Timer auto-checks the ✅ box and fires confetti when done
4. Or manually click **💻 Project 20m** checkbox on your row

### Step 2 — Claude Update (10 mins)
1. Start the **Claude Update** timer
2. Go to: [Claude changelog / What's New](https://docs.anthropic.com/en/release-notes/overview)
3. Read one thing. Ask: *"Can this improve my transport project today?"*
4. Switch to the **Claude Tracker tab** → type what you found in the note field
5. Tick ✅ **Tried** if you tried it, **💡 Useful** if it helped, **🔁 Use Again** if worth keeping

### Step 3 — Experiment (15 mins)
1. Start the **Experiment** timer
2. Apply what you learned to your actual project code
3. Tick the **🧪 Try Feature 15m** checkbox when done

### Step 4 — Tick the rest
- **🚶 Walk** — did you move/walk today?
- **🥗 Ate Well** — decent food?
- **😴 Sleep OK** — slept reasonably?

### Step 5 — Win automatically fires
Once all 6 boxes are ticked → **⭐ Win!** auto-checks → confetti explodes → modal appears.
You're done for the day.

---

## Tab Guide

| Tab | What to do there |
|-----|-----------------|
| 📅 **Scoreboard** | Tick daily habit boxes. Use timers. Track each day of the week. |
| 🤖 **Claude Tracker** | Log what Claude feature you explored. Mark tried/useful/reusable. |
| 🗓️ **Weekly Focus** | Remind yourself what today's theme is (Mon=Backend, Tue=Frontend, etc.) |
| 💡 **Rules** | Read when you're about to waste time or overthink. |

---

## Week Navigation

- Click **← Prev** to review past weeks (read-only, you can still edit)
- **Next →** is disabled — no future week planning allowed
- Current week always highlighted with "TODAY" tag on the correct row

---

## Stats Bar (top of page)

| Card | Tracks |
|------|--------|
| 🎯 Win Days | How many full-win days this week |
| 💻 Project Work | Days you did project work |
| 🧠 Claude Updates | Days you did the 10-min Claude check |
| 🚶 Walk / Move | Days you moved |
| ✨ Experiments | Days you tried a new feature |
| 📊 Weekly Score | Your total % across all habits all week |

The **🔥 streak** in the top-right counts consecutive "Win" days.

---

## Data & Privacy

- All data is stored in **your browser's localStorage**
- Nothing is sent anywhere — no server, no cloud
- Data survives page refresh and browser restarts
- Data is **per browser** — does not sync to other devices or browsers

### To back up your data:
Open browser console (F12 → Console) and run:
```js
copy(localStorage.getItem('momentum-data'))
```
Paste into a `.json` file and save it.

### To restore data:
```js
localStorage.setItem('momentum-data', '<paste your json here>')
location.reload()
```

### To reset everything:
```js
localStorage.clear()
location.reload()
```

---

## Quick Reference Card

```
Every day — 45 mins total
├── 💻 20m  Project work on transport AI
├── 🧠 10m  Claude changelog → apply one thing
└── 🧪 15m  Experiment → ship even 1 small thing

Then tick: Walk · Ate Well · Sleep OK
Win fires automatically when all 6 are done.

Goal by Sunday:
✓ 1 AI feature improved
✓ 3-5 Claude updates tested
✓ Execution habit building
✓ Less overthinking
```

---

## Keyboard / UX tips

- Clicking a checked box **unchecks** it (toggles)
- Clicking the timer **Start** button again **stops** it mid-way
- Clicking anywhere on the modal backdrop **closes** it
- The quote at the top rotates by day of the week
