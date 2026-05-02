# Testing Checklist — Momentum Tracker

Manual test plan. Run this after any change to `app.js`, `style.css`, or `index.html`.
No test framework needed — all tests are done in the browser.

---

## How to Run Tests

1. Open `index.html` in a browser
2. Open DevTools: `F12`
3. Go to **Console** tab
4. Paste and run the **Quick Smoke Test** first (Section 0)
5. Then work through each section manually

---

## Section 0 — Quick Smoke Test (paste into Console)

```js
// ── SMOKE TEST ──────────────────────────────
(function runSmokeTests() {
  const results = [];
  const pass = (name) => results.push(`✅ PASS: ${name}`);
  const fail = (name, reason) => results.push(`❌ FAIL: ${name} — ${reason}`);

  // 1. localStorage keys exist after load
  const raw = localStorage.getItem('momentum-data');
  raw !== null ? pass('localStorage initialized') : fail('localStorage', 'momentum-data key missing');

  // 2. dateKey format
  const dk = new Date().toISOString().slice(0, 10);
  /^\d{4}-\d{2}-\d{2}$/.test(dk) ? pass('dateKey format YYYY-MM-DD') : fail('dateKey', `got: ${dk}`);

  // 3. CHECKS array has 7 entries
  typeof CHECKS !== 'undefined' && CHECKS.length === 7
    ? pass('CHECKS array has 7 entries')
    : fail('CHECKS', `length is ${typeof CHECKS !== 'undefined' ? CHECKS.length : 'undefined'}`);

  // 4. DAYS array has 7 entries
  typeof DAYS !== 'undefined' && DAYS.length === 7
    ? pass('DAYS array has 7 entries')
    : fail('DAYS', `length is ${typeof DAYS !== 'undefined' ? DAYS.length : 'undefined'}`);

  // 5. getWeekDates returns 7 dates
  const dates = getWeekDates(0);
  dates.length === 7 ? pass('getWeekDates(0) returns 7 dates') : fail('getWeekDates', `returned ${dates.length}`);

  // 6. All dates are valid Date objects
  const allValid = dates.every(d => d instanceof Date && !isNaN(d));
  allValid ? pass('All week dates are valid Date objects') : fail('week dates', 'some are invalid');

  // 7. getWeekStart returns a Monday
  const mon = getWeekStart(0);
  mon.getDay() === 1 ? pass('getWeekStart returns Monday') : fail('getWeekStart', `day is ${mon.getDay()} (expected 1)`);

  // 8. toggle persists to localStorage
  const testKey = '1990-01-01';
  toggle(testKey, 'project');
  const after = JSON.parse(localStorage.getItem('momentum-data'));
  after[testKey]?.project === true ? pass('toggle() persists to localStorage') : fail('toggle()', 'value not saved');
  // cleanup
  delete after[testKey];
  localStorage.setItem('momentum-data', JSON.stringify(after));

  // 9. formatTime works
  const t = formatTime(125);
  t === '02:05' ? pass('formatTime(125) = "02:05"') : fail('formatTime', `got: ${t}`);

  // 10. DOM elements exist
  const ids = ['scoreboardGrid', 'claudeTrackerGrid', 'streakCount', 'statTotal', 'winModal'];
  ids.forEach(id => {
    document.getElementById(id)
      ? pass(`DOM element #${id} exists`)
      : fail(`DOM element #${id}`, 'not found');
  });

  console.log('\n── SMOKE TEST RESULTS ──');
  results.forEach(r => console.log(r));
  const fails = results.filter(r => r.startsWith('❌'));
  console.log(`\n${results.length - fails.length}/${results.length} passed`);
  if (fails.length) console.warn('Fix failing tests before shipping.');
  else console.log('✅ All smoke tests passed!');
})();
```

---

## Section 1 — Scoreboard Functionality

### 1.1 Checkbox toggle
- [ ] Click any unchecked habit → box shows ✓, turns green
- [ ] Click the same box again → unchecks (toggles back)
- [ ] Refresh the page → checkboxes remember their state

### 1.2 Auto-win trigger
- [ ] Tick all 6 main habits for today (Project, Claude, Experiment, Walk, Ate, Sleep)
- [ ] Confirm: ⭐ Win checkbox auto-checks itself
- [ ] Confirm: confetti fires
- [ ] Confirm: modal appears with a win message
- [ ] Click modal backdrop → modal closes

### 1.3 Manual win checkbox
- [ ] Manually click ⭐ Win without other boxes checked → confetti + modal fires
- [ ] Uncheck win → it unchecks cleanly

### 1.4 TODAY highlight
- [ ] Today's row has a purple "TODAY" label visible
- [ ] Today's row has a purple left border / glow

### 1.5 Past days
- [ ] Click a past day checkbox → saves correctly (no errors in console)
- [ ] Refresh → past day state persists

---

## Section 2 — Week Navigation

### 2.1 Prev week
- [ ] Click **← Prev** → week label changes to last week's date range
- [ ] Scoreboard re-renders with 7 different dates
- [ ] Click ← Prev again → goes back another week

### 2.2 Next week lock
- [ ] On current week, **Next →** button is visually disabled / does nothing
- [ ] On a past week, **Next →** is enabled and navigates forward

### 2.3 Data isolation
- [ ] Check a box on last week → come back to this week → last week box is not visible
- [ ] Go back to last week → box is still checked

---

## Section 3 — Timers

### 3.1 Start
- [ ] Click **Start** on Project Work timer → countdown begins from 20:00
- [ ] Progress bar fills left to right as time counts down
- [ ] Block gets purple glow while running

### 3.2 Stop (mid-timer)
- [ ] Click **Stop** while timer is running → stops immediately
- [ ] Timer resets to original duration
- [ ] Progress bar resets to 0%

### 3.3 Timer completion
- [ ] Let a timer run to 0 (or run in console: `startTimer('project', 3)` for a 3-second test)
- [ ] Confirm: time shows 00:00
- [ ] Confirm: corresponding scoreboard checkbox is auto-checked
- [ ] Confirm: confetti fires

### 3.4 Timer independence
- [ ] Start Claude timer, then start Experiment timer → both run independently (no interference)

```js
// Quick timer test — fires in 3 seconds
startTimer('experiment', 3);
```

---

## Section 4 — Stats Cards

### 4.1 Live update
- [ ] Check/uncheck boxes → stat cards update immediately (no refresh needed)
- [ ] Check all boxes for 3 days → "Win Days" shows 3/7

### 4.2 Progress bars
- [ ] With 0 checks: all bars at 0%
- [ ] With 7/7 wins: Win Days bar at 100%
- [ ] Weekly Score % matches (total checked / 49) × 100

### 4.3 Streak counter
- [ ] Complete today's win → streak increments by 1
- [ ] Manually set yesterday's data in console, check win today → streak shows 2
  ```js
  const yesterday = new Date(); yesterday.setDate(yesterday.getDate()-1);
  const dk = yesterday.toISOString().slice(0,10);
  const d = JSON.parse(localStorage.getItem('momentum-data') || '{}');
  d[dk] = { win: true };
  localStorage.setItem('momentum-data', JSON.stringify(d));
  updateStreak();
  ```

---

## Section 5 — Claude Tracker Tab

### 5.1 Note input
- [ ] Click **Claude Tracker** tab
- [ ] Type in the note field for today → switches tab, note persists
- [ ] Refresh page → note still there

### 5.2 Mini-check toggles
- [ ] Click **✅ Tried** → turns green
- [ ] Click again → unchecks
- [ ] Click **💡 Useful** → turns green independently
- [ ] Status icon on the right updates (🌟 = all 3 checked, ✅ = tried+useful, 🔶 = tried only)

### 5.3 Weekly goals
- [ ] Click any ☐ goal → turns to ☑ and goes green
- [ ] Refresh → goal state persists

---

## Section 6 — Tabs

### 6.1 Tab switching
- [ ] Click each tab → correct section shows, others hide
- [ ] Active tab has purple gradient background
- [ ] No content flash or overlap

### 6.2 Focus Plan tab
- [ ] All 7 day cards visible
- [ ] Hover → card lifts with shadow
- [ ] Learning loop steps visible

### 6.3 Rules tab
- [ ] All 6 rule cards render with their color variants
- [ ] Hover → card lifts

---

## Section 7 — Responsive / Cross-browser

### 7.1 Mobile viewport (resize browser to 375px wide)
- [ ] All tabs still visible (may wrap)
- [ ] Scoreboard rows readable without horizontal scroll
- [ ] Checkboxes tap-friendly (not too small)
- [ ] Timer buttons accessible

### 7.2 Browser compatibility
- [ ] Chrome — all features work
- [ ] Firefox — all features work
- [ ] Edge — all features work

### 7.3 Console errors
- [ ] Open DevTools → Console
- [ ] Reload page → no red errors
- [ ] Click through all tabs → no errors
- [ ] Run all timer and checkbox interactions → no errors

---

## Section 8 — Data Integrity

### 8.1 Large data set
```js
// Seed 90 days of random data
const d = {};
for (let i = 0; i < 90; i++) {
  const date = new Date(); date.setDate(date.getDate() - i);
  const dk = date.toISOString().slice(0,10);
  d[dk] = { project: Math.random()>0.3, claude: Math.random()>0.4,
            experiment: Math.random()>0.5, walk: Math.random()>0.3,
            ate: Math.random()>0.2, sleep: Math.random()>0.4, win: Math.random()>0.5 };
}
localStorage.setItem('momentum-data', JSON.stringify(d));
location.reload();
```
- [ ] App loads without crash
- [ ] Week navigation works
- [ ] Streak calculates correctly

### 8.2 Corrupted data resilience
```js
localStorage.setItem('momentum-data', 'not valid json {{{{');
location.reload();
```
- [ ] App loads without crash (falls back to `{}`)
- [ ] No error shown to user

### 8.3 Reset
```js
localStorage.clear(); location.reload();
```
- [ ] App starts fresh with all zeros
- [ ] No ghost data visible

---

## Pass Criteria

| Section | Min passing |
|---------|------------|
| 0 Smoke Test | 15/15 |
| 1 Scoreboard | All checkboxes |
| 2 Week Nav | Prev/Next/lock |
| 3 Timers | Start/Stop/Complete |
| 4 Stats | Live updates + streak |
| 5 Claude Tracker | Note + mini-checks |
| 6 Tabs | All 4 tabs switch |
| 7 Responsive | No horizontal scroll on mobile |
| 8 Data Integrity | No crash on bad data |

If all pass → **ship it**.
