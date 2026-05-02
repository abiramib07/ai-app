# Momentum Tracker — Architecture Guide

## What This App Is

A dark-themed, single-page self-improvement tracker. No build tools. No npm. No backend.
Open `index.html` in a browser and it works. That's the entire stack.

**Files:**

| File | Role |
|------|------|
| `index.html` | Shell — layout, panel structure, modal, tabs, orb backgrounds |
| `style.css` | All styling — CSS variables, panel, responsive, animations |
| `app.js` | All logic — templates, state, rendering, timers, localStorage, confetti |
| `ARCHITECTURE.md` | This file |

---

## How Data Works (localStorage)

Everything persists in the browser's `localStorage`. No server needed.

```
localStorage keys:
  momentum-active                   → "ai-engineer" (active template id)
  momentum-{templateId}             → { "2026-04-19": { t0: true, t1: false, ..., win: true, claude_track: {...} } }
  momentum-custom-templates         → [ { id, name, emoji, color1, color2, checks, timers, ... } ]
  momentum-goals                    → { goal1: true, goal2: false, goal3: false, goal4: true }
  momentum-panel-open               → "true" | "false"
  momentum-api-key                  → "sk-ant-..." (Claude API key, if provided)
```

**Date key format:** `YYYY-MM-DD` (ISO, from `date.toISOString().slice(0,10)`). Never change this — it's the primary data index.

**Check keys:** Always `t0`–`t5` + `win`. These are generic indices, not names. The template defines what they mean.

**Storage math:** Each day's entry is ~200 bytes of JSON. 5MB localStorage limit = ~25,000 days = 68 years of daily entries. You'll never hit the limit.

---

## Template System

Templates are plain JS objects. 10 built-in, unlimited custom (via builder or Claude API).

```js
{
  id: 'ai-engineer',        // storage key (unique)
  name: 'AI Engineer Growth',
  emoji: '🤖',
  color1: '#7c6aff',        // gradient start
  color2: '#a855f7',        // gradient end
  description: 'Short tagline',
  tagline: 'Subtitle shown under app title',
  checks: [                 // exactly 6 items; win is auto-added as 7th
    { key: 't0', label: '💻 Project 20m' },
    // ...
  ],
  timers: [                 // up to 3 countdown timers
    { key: 't0', label: 'Project Work', emoji: '💻', duration: 1200 },
  ],
  quotes: [ /* 7 strings, rotated by day of week */ ],
  focusPlan: [              // 7 items, Mon–Sun
    { day: 'Mon', emoji: '🔧', theme: 'Backend', desc: 'description' },
  ],
  winMessages: [            // 5 celebration messages
    { emoji: '🔥', title: 'Day Crushed!', msg: 'You showed up.' },
  ],
  goal: 'One AI feature improved per week',
}
```

Switching templates:
1. Sets `localStorage['momentum-active']` to the new template id
2. Loads `localStorage['momentum-{id}']` as the data object
3. Re-renders everything: header, stat labels, scoreboard, timers, focus plan, quotes

---

## Render Flow

```
DOMContentLoaded
  ├── loadAllTemplates()        load builtin + custom from localStorage
  ├── initActiveTemplate()      read momentum-active, load that template's data
  ├── setDate()
  ├── renderPanel()             build the side panel (template list + custom builder)
  └── render()
        ├── updateHeaderForTemplate()   update logo emoji, subtitle, stat labels, quote
        ├── updateWeekLabel()
        ├── renderScoreboard()          build .score-row per day × 7
        ├── renderClaudeTracker()       build .claude-row per day × 7
        ├── renderTimerBlocks()         build .timer-block per timer (from template)
        ├── renderFocusPlan()           build .focus-card per day (from template.focusPlan)
        ├── updateStats()               fill stat card values + progress bars
        └── applyGoals()                sync goal checkmarks from localStorage
```

Key interactive functions:

```js
toggle(dateStr, checkKey)           // flip a scoreboard checkbox; auto-win when all t0-t5 done
toggleClaudeCheck(dateStr, field)   // flip tried/useful/again in Claude tracker
saveClaudeNote(dateStr, value)      // persist free-text note
changeWeek(dir)                     // -1 prev, +1 next
startTimer(key, duration)           // toggle timer start/stop; marks check on completion
togglePanel() / openPanel() / closePanel()
applyTemplate(id)                   // switch active template, reload data, re-render all
generateCustomTemplate()            // run Claude API or keyword parser; save + apply
```

---

## Local Development (Now)

No backend needed. No install step.

**Option A — Open directly:**
```
double-click index.html
```

**Option B — VS Code Live Server (recommended):**
1. Install "Live Server" extension in VS Code
2. Right-click `index.html` → "Open with Live Server"
3. Auto-reloads on save at `http://localhost:5500`

**Option C — Python one-liner:**
```bash
cd self-improvement-tracker
python -m http.server 8080
# Open http://localhost:8080
```

**How to back up data:**
```js
// Run in browser console:
const backup = {};
for (let i = 0; i < localStorage.length; i++) {
  const k = localStorage.key(i);
  if (k.startsWith('momentum')) backup[k] = localStorage.getItem(k);
}
console.log(JSON.stringify(backup, null, 2));
// Copy the output and save to a .json file
```

**How to restore:**
```js
// Paste backup JSON into a variable, then:
Object.entries(backup).forEach(([k, v]) => localStorage.setItem(k, v));
location.reload();
```

---

## Going Live (When Ready)

It's a static app — just HTML, CSS, JS files. Hosting is dead simple.

### Option A: Vercel (Recommended — Free)

```bash
npm install -g vercel
cd self-improvement-tracker
vercel
# Done. App is live at https://your-app.vercel.app
```

Vercel auto-detects static sites. Pushes to GitHub trigger automatic redeploys.

### Option B: Netlify (Free)

- Drag and drop the `self-improvement-tracker/` folder at [netlify.com/drop](https://netlify.com/drop)
- Or connect your GitHub repo for auto-deploy on every push

### Option C: DigitalOcean App Platform ($3/mo)

```
1. Push folder to a GitHub repo
2. DigitalOcean → App Platform → New App
3. Connect repo → select "Static Site" type
4. Deploy (serves from DO CDN, ~$3/mo)
```

### Option D: DigitalOcean Droplet + Nginx ($4/mo)

```bash
# On a fresh Ubuntu droplet:
apt install nginx -y

# From your local machine:
scp -r ./self-improvement-tracker/* root@<YOUR_DROPLET_IP>:/var/www/html/

# App is live at http://<your-ip>
# Add domain + SSL with Certbot for HTTPS
```

---

## When You Need a Real Database

You only need a backend if you want:
- Sync across multiple devices/browsers
- Multiple user accounts
- Data export / analytics / backup automation

**Recommended: PocketBase**

Single binary, SQLite-backed, REST API, admin UI at `/_/`.

```bash
# Local:
./pocketbase serve
# Admin at http://localhost:8090/_/
# REST API at http://localhost:8090/api/

# DigitalOcean Droplet ($4/mo):
scp pocketbase root@<ip>:/opt/pocketbase
ssh root@<ip> "chmod +x /opt/pocketbase && /opt/pocketbase serve --http=0.0.0.0:80"
```

Create a `tracker_entries` collection with fields: `user_id`, `date` (text), `template_id` (text), `data` (json).

Migration path from localStorage:

```js
// 1. Export current data (run in browser console):
const backup = {};
for (let i = 0; i < localStorage.length; i++) {
  const k = localStorage.key(i);
  if (k.startsWith('momentum')) backup[k] = localStorage.getItem(k);
}
console.log(JSON.stringify(backup));

// 2. Import to PocketBase via admin UI at http://localhost:8090/_/
// 3. Replace localStorage calls in app.js with fetch() calls to PocketBase REST API:

// Before:
localStorage.setItem('momentum-data', JSON.stringify(data));

// After:
await fetch('http://localhost:8090/api/collections/tracker_entries/records', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ date: '2026-04-19', template_id: 'ai-engineer', data: data })
});
```

**Alternative: Supabase (Free tier)**

PostgreSQL, REST + realtime WebSockets. 500MB free, no server to manage.

```js
import { createClient } from '@supabase/supabase-js'
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY)

// Save day data:
await supabase.from('entries').upsert({ date: '2026-04-19', template_id: 'ai-engineer', data })

// Load week data:
const { data: rows } = await supabase.from('entries').select('*').gte('date', weekStart)
```

---

## Data Migration Plan (localStorage → PocketBase)

```js
// Step 1: Export everything from browser
function exportMomentumData() {
  const backup = {
    active: localStorage.getItem('momentum-active'),
    goals: localStorage.getItem('momentum-goals'),
    customTemplates: localStorage.getItem('momentum-custom-templates'),
    templateData: {},
  };

  // Export all template-specific data
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key.startsWith('momentum-') && key !== 'momentum-active'
        && key !== 'momentum-goals' && key !== 'momentum-custom-templates'
        && key !== 'momentum-panel-open' && key !== 'momentum-api-key') {
      backup.templateData[key] = JSON.parse(localStorage.getItem(key));
    }
  }

  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `momentum-backup-${new Date().toISOString().slice(0,10)}.json`;
  a.click();
}

// Step 2: Import into PocketBase via admin UI, or via script:
// POST /api/collections/tracker_entries/records
// for each date key in each template's data object

// Step 3: Replace localStorage read/write in app.js with fetch() calls
// The date-keyed data structure maps cleanly to database rows
```

---

## CSS Variable Reference

```css
--bg        #0a0a12    /* page background */
--bg2       #0f0f1e    /* modal/card background */
--surface   rgba(255,255,255,0.04)   /* card backgrounds */
--surface2  rgba(255,255,255,0.07)   /* elevated surfaces */
--border    rgba(255,255,255,0.08)
--border2   rgba(255,255,255,0.14)
--text      #f0f0ff    /* primary text */
--text2     #9090b0    /* muted text */
--text3     #5a5a7a    /* very muted */
--accent    #7c6aff    /* primary purple */
--accent2   #a855f7    /* secondary purple */
--accent3   #06b6d4    /* cyan */
--green     #22c55e
--yellow    #eab308
--red       #ef4444
--orange    #f97316
--pink      #ec4899
```

---

## Known Limitations

- Data lives in one browser on one device (by design — no sync)
- Timer state is ephemeral — resets on page refresh
- Week navigation only goes backward (future weeks are blocked)
- Claude API calls are made directly from the browser — requires `anthropic-dangerous-direct-browser-access: true` header (Anthropic allows this for development/personal tools)
- No auth — anyone with access to the browser can see all data
