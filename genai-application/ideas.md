# 💡 Ideas & Projects — genai-application

> Dump ideas here. No filtering. No overthinking.
> Good ideas survive. Bad ideas teach you something.

---

## 📁 Current Projects

### 1. 🚛 Transport Management System
**Path:** `transport-management-system/`
**Stack:** Python (Flask), SQLite, PWA, HTML/CSS/JS
**Status:** Active

Bilingual (English + Tamil) fleet management system for Indian tempo/truck operators — **Dhanalakshmi Tempo Service**. Tracks vehicles, drivers, trips, fuel, maintenance, expenses, and client invoicing with pending/partial/paid status. Runs as a PWA accessible from any browser on the local network including mobile.

**Next planned:** AI Fleet Copilot — voice-based assistant (Tamil/English) for operations. User says "Lorry 10 yesterday Chennai trip ₹8000" and it logs everything automatically.

---

### 2. 🔍 mParivahan Tax Checker
**Path:** `mparivahan-tax-checker/`
**Stack:** Python, Playwright/Selenium, CSV
**Status:** Working prototype

Automated tool that reads a list of vehicle registration numbers, opens the VAHAN portal (`vahan.parivahan.gov.in`), auto-fills registration, selects State + RTO from dropdowns, ticks the privacy checkbox, clicks Proceed, and exports tax status + vehicle details to a CSV report. Built for batch checking many vehicles at once.

**Potential extension:** Schedule it to run daily and alert when any vehicle's tax is about to expire.

---

### 3. 🛍️ Online Clothing Store Platform
**Path:** `online-websites/`
**Stack:** TBD
**Status:** Concept / Early stage

E-commerce platform for clothing. Two login roles:
- **Customer** — browse, buy, track orders
- **Shop Owner (Client)** — manage inventory, track orders, dispatch, make entries

Think Shopify-lite but custom-built for a specific shop.

---

### 4. ⚡ Self-Improvement Tracker (Momentum Tracker)
**Path:** `self-improvement-tracker/`
**Stack:** Vanilla HTML + CSS + JS, localStorage, Claude API
**Status:** Active — feature complete

Personal daily habit tracker with a 45-min daily discipline system. Features: 10 built-in templates (AI Engineer, Fitness, DSA Prep, Startup Founder, etc.), AI-powered custom template builder via Claude API, countdown timers, weekly scoreboard, streak tracking, confetti wins, and a side panel for switching templates.

**Potential extension:** Backend sync via PocketBase → share progress with an accountability partner.

---

---

## 🧠 Ideas Backlog

> Drop any idea here — feature, new project, tool, automation, anything.
> Format: `**Idea title** — brief description`

---

### 🆕 New Project Ideas

- **Tamil Invoice Generator** — Simple web app where transport owners type trip details and get a printable PDF invoice in Tamil + English. No English required to operate it.

- **Vehicle Expense Tracker App (Mobile PWA)** — Drivers self-log fuel, maintenance, trips from their phone. Owner sees the dashboard. Offline-first.

- **WhatsApp Bot for Transport Ops** — Driver sends a WhatsApp message like "Lorry TN01 fuel 800 Chennai" → bot parses it and logs to the transport management DB.

- **AI Resume Builder for Indian Job Seekers** — Paste your work experience in plain English or Tamil → AI generates a formatted ATS-friendly resume with relevant keywords for the job role.

- **Daily Standup AI** — You speak/type your standup ("yesterday I did X, today I'll do Y, blocker is Z") → AI formats it, logs it, and optionally posts to Slack/email.

---

### 🔧 Feature Ideas for Existing Projects

#### Transport Management System
- [ ] Voice input for trip logging (Tamil speech → structured data)
- [ ] SMS alert when invoice is overdue (via Twilio or MSG91)
- [ ] Monthly P&L auto-report as PDF
- [ ] Driver attendance tracking
- [ ] Fuel efficiency graph per vehicle
- [ ] WhatsApp integration for dispatch notifications

#### mParivahan Tax Checker
- [ ] Daily scheduled run + email/WhatsApp alert for expiring tax
- [ ] Add insurance expiry check
- [ ] Add fitness certificate expiry check
- [ ] Google Sheets output option (instead of CSV)
- [ ] GUI wrapper (Tkinter or web UI)

#### Online Clothing Store
- [ ] Size guide with measurements in cm/inches
- [ ] WhatsApp order confirmation automation
- [ ] Bulk upload from Excel (for shop owner inventory)
- [ ] COD + UPI payment support

#### Momentum Tracker
- [ ] Accountability partner — share weekly score via link
- [ ] Google Calendar integration for blocking 45-min slots
- [ ] Weekly review email/PDF export
- [ ] Pomodoro mode within timers
- [ ] Dark/light theme toggle

---

### 🤖 AI / GenAI Ideas

- **Claude Code Agent for Indian Tax Filing** — Agent that reads Form 16, bank statements, and fills ITR automatically.

- **AI-Powered Fleet Route Optimizer** — Given pickup + delivery locations, suggest optimal route + cost estimate for Indian roads.

- **Tamil-English Code Comments Generator** — VSCode extension that auto-generates code comments in both English and Tamil.

- **Automated Social Media Posts for Small Businesses** — Type what you did today → AI generates Instagram/Facebook post in Tamil/English with hashtags.

- **AI Mock Interview** — Paste a job description → AI interviews you, gives feedback, scores you. Focused on Indian tech companies (TCS, Infosys, startups).

---

### 📌 Quick Experiments to Try

- [ ] Try Claude `computer_use` tool on the mParivahan scraper instead of Playwright
- [ ] Test PocketBase as drop-in backend for Transport Management System
- [ ] Build a 1-day MVP of the WhatsApp Bot for transport ops using Twilio sandbox
- [ ] Try Claude API with Tamil language input — how good is it?
- [ ] Test Supabase free tier for Momentum Tracker cross-device sync

---

## 📝 Notes & Context

- Main focus: **AI for Indian small businesses / transport sector**
- Target user: Non-English-first users (Tamil-speaking transport operators)
- Constraint: Apps must work on low-end Android phones on slow connections
- Goal: Build portfolio → 20–35 LPA AI Engineer roles
- Avoid: Over-engineering. Ship fast. Fix later.

---

*Last updated: April 2026*
*Add ideas below this line — don't edit above ↑*

---
