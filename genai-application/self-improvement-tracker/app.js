/* ============================================
   MOMENTUM TRACKER — app.js
   Multi-template, localStorage-persisted daily tracker
   ============================================ */

// ─── Template Definitions ───────────────────────────────────────────────────

const BUILTIN_TEMPLATES = [
  /* ── FEATURED: Weekly Momentum Tracker ─────────────────────────── */
  {
    id: 'weekly-momentum',
    name: 'Weekly Momentum Tracker',
    emoji: '⚡',
    color1: '#7c6aff',
    color2: '#ec4899',
    description: 'Inputs over results. Consistency over perfection.',
    tagline: 'Do not judge empty boxes. Use them as feedback, not shame.',
    checks: [
      { key: 't0', label: '💼 Project' },
      { key: 't1', label: '📖 Read' },
      { key: 't2', label: '🏃 Move' },
      { key: 't3', label: '🥗 Food' },
      { key: 't4', label: '😴 Sleep' },
    ],
    hasMood: true,
    hasWinText: true,
    timers: [
      { key: 't0', label: 'Project Work', emoji: '💼', duration: 1200 },
      { key: 't1', label: 'Reading', emoji: '📖', duration: 900 },
      { key: 't2', label: 'Movement', emoji: '🏃', duration: 1800 },
    ],
    quotes: [
      "You are not behind. You are building.",
      "Every box ticked is evidence you showed up.",
      "Mood is data, not your identity.",
      "Small inputs, compounding quietly every day.",
      "You don't need a perfect week. You need a real one.",
      "The win that matters most is the one you almost skipped.",
      "Track inputs. Let the results take care of themselves.",
    ],
    focusPlan: [
      { day: 'Mon', emoji: '🔥', theme: 'Start Strong', desc: 'Set the week tone. Do your hardest task first.' },
      { day: 'Tue', emoji: '💼', theme: 'Deep Work', desc: 'Protect 2 hours of uninterrupted project time.' },
      { day: 'Wed', emoji: '📖', theme: 'Learn', desc: 'Read something that expands your thinking.' },
      { day: 'Thu', emoji: '🏃', theme: 'Energy', desc: 'Prioritise movement. Energy creates clarity.' },
      { day: 'Fri', emoji: '✅', theme: 'Finish', desc: 'Close open loops. Ship something this week.' },
      { day: 'Sat', emoji: '🌿', theme: 'Rest & Reflect', desc: 'Recharge. Rest is productive.' },
      { day: 'Sun', emoji: '📊', theme: 'Review', desc: 'Read the week. What pattern do you see?' },
    ],
    winMessages: [
      { emoji: '⚡', title: 'Momentum Built!', msg: "You did the work. That's the only thing that matters." },
      { emoji: '🌸', title: 'Rising!', msg: "Every day you show up is a vote for who you're becoming." },
      { emoji: '🔥', title: 'Full Day!', msg: "This is what building looks like. One day at a time." },
      { emoji: '💎', title: 'Consistent!', msg: "Quiet consistency beats loud motivation every time." },
      { emoji: '🌟', title: 'You Did It!', msg: "Don't underestimate what you just proved to yourself." },
    ],
    goal: 'Build momentum consistently — one real week at a time',
  },
  /* ── Built-in: AI Engineer Growth ──────────────────────────────── */
  {
    id: 'ai-engineer',
    name: 'AI Engineer Growth',
    emoji: '🤖',
    color1: '#7c6aff',
    color2: '#a855f7',
    description: 'Ship daily. Learn daily.',
    tagline: '45 mins a day. Every day. No excuses.',
    checks: [
      { key: 't0', label: '💻 Project 20m' },
      { key: 't1', label: '🧠 Claude 10m' },
      { key: 't2', label: '🧪 Try Feature 15m' },
      { key: 't3', label: '🚶 Walk' },
      { key: 't4', label: '🥗 Ate Well' },
      { key: 't5', label: '😴 Sleep OK' },
    ],
    timers: [
      { key: 't0', label: 'Project Work', emoji: '💻', duration: 1200 },
      { key: 't1', label: 'Claude Update', emoji: '🧠', duration: 600 },
      { key: 't2', label: 'Experiment', emoji: '🧪', duration: 900 },
    ],
    quotes: [
      "You don't need every Claude update. You need one that ships work.",
      "45 focused minutes beats 4 distracted hours. Every time.",
      "Learn → Apply same day. That's the only rule that matters.",
      "Stop collecting. Start building. The code doesn't write itself.",
      "One feature improved. That's enough for today.",
      "Compound daily. The AI engineer who ships wins.",
      "Tick boxes. Ship work. Build the streak. That's it.",
    ],
    focusPlan: [
      { day: 'Mon', emoji: '🔧', theme: 'Backend', desc: 'Claude update check + apply to backend' },
      { day: 'Tue', emoji: '🎨', theme: 'Frontend', desc: 'Use new feature for frontend or UI' },
      { day: 'Wed', emoji: '🧪', theme: 'Testing', desc: 'Use new feature for testing' },
      { day: 'Thu', emoji: '🐛', theme: 'Debugging', desc: 'Use new feature for debugging' },
      { day: 'Fri', emoji: '📝', theme: 'Docs', desc: 'Use new feature for documentation' },
      { day: 'Sat', emoji: '🤖', theme: 'Automation', desc: 'Use new feature for automation workflow' },
      { day: 'Sun', emoji: '📊', theme: 'Review', desc: 'Review what was actually useful this week' },
    ],
    winMessages: [
      { emoji: '🔥', title: 'Day Crushed!', msg: "You showed up when it counted. That's the habit." },
      { emoji: '⚡', title: 'Full Streak!', msg: "Every checkbox ticked. You're building something real." },
      { emoji: '🚀', title: 'Momentum!', msg: "This is how AI engineers are made. One day at a time." },
      { emoji: '💎', title: 'Consistency!', msg: "The people who ship are the people who check the boxes." },
      { emoji: '🎯', title: 'Locked In!', msg: "45 minutes. Done. This compounds. Trust the process." },
    ],
    goal: 'One AI feature improved per week',
  },
  {
    id: 'fitness-beast',
    name: 'Fitness Beast',
    emoji: '💪',
    color1: '#ef4444',
    color2: '#f97316',
    description: 'Train hard. Recover harder.',
    tagline: 'No rest days for the mindset.',
    checks: [
      { key: 't0', label: '🏋️ Workout 45m' },
      { key: 't1', label: '🥦 Nutrition Track' },
      { key: 't2', label: '👟 Steps 8k' },
      { key: 't3', label: '💧 Hydration 2L' },
      { key: 't4', label: '🧘 Stretch 10m' },
      { key: 't5', label: '😴 Sleep 7h' },
    ],
    timers: [
      { key: 't0', label: 'Workout', emoji: '🏋️', duration: 2700 },
      { key: 't1', label: 'Stretching', emoji: '🧘', duration: 600 },
      { key: 't2', label: 'Walk', emoji: '👟', duration: 1800 },
    ],
    quotes: [
      "The body achieves what the mind believes.",
      "Sore today. Strong tomorrow. Never skip.",
      "Discipline is choosing what you want most over what you want now.",
      "You don't have to be extreme. Just be consistent.",
      "Every rep is a vote for the person you want to become.",
      "Pain is temporary. Quitting lasts forever.",
      "Your only competition is who you were yesterday.",
    ],
    focusPlan: [
      { day: 'Mon', emoji: '🏋️', theme: 'Push Day', desc: 'Chest, shoulders, triceps — heavy compound lifts' },
      { day: 'Tue', emoji: '🦵', theme: 'Pull Day', desc: 'Back, biceps, rear delts — rows and pulls' },
      { day: 'Wed', emoji: '🚶', theme: 'Active Recovery', desc: 'Long walk + stretching + mobility work' },
      { day: 'Thu', emoji: '🦿', theme: 'Legs', desc: 'Squats, deadlifts, lunges — don\'t skip legs' },
      { day: 'Fri', emoji: '💪', theme: 'Full Body', desc: 'Functional movements, core, cardio intervals' },
      { day: 'Sat', emoji: '🤸', theme: 'Flexibility', desc: 'Yoga, deep stretching, foam rolling' },
      { day: 'Sun', emoji: '📊', theme: 'Review', desc: 'Weigh in, review week, plan next week\'s meals' },
    ],
    winMessages: [
      { emoji: '💪', title: 'Beast Mode!', msg: "Another day conquered. Your future self thanks you." },
      { emoji: '🔥', title: 'On Fire!', msg: "Consistency is the secret weapon. You have it." },
      { emoji: '🏆', title: 'Champion!', msg: "Champions train when they don't feel like it. That's you." },
      { emoji: '⚡', title: 'Unstoppable!', msg: "Every workout is progress. Keep stacking those wins." },
      { emoji: '🎯', title: 'Dialed In!', msg: "Body, mind, habit. You're building all three today." },
    ],
    goal: 'One personal record broken per week',
  },
  {
    id: 'deep-reader',
    name: 'Deep Reader',
    emoji: '📚',
    color1: '#3b82f6',
    color2: '#06b6d4',
    description: 'Read deep. Apply fast.',
    tagline: 'One book a month changes everything.',
    checks: [
      { key: 't0', label: '📖 Read 30m' },
      { key: 't1', label: '✍️ Take Notes' },
      { key: 't2', label: '💡 Apply One Idea' },
      { key: 't3', label: '📝 Vocab 5 Words' },
      { key: 't4', label: '📵 No Phone 1hr' },
      { key: 't5', label: '😴 Sleep' },
    ],
    timers: [
      { key: 't0', label: 'Deep Reading', emoji: '📖', duration: 1800 },
      { key: 't1', label: 'Note Taking', emoji: '✍️', duration: 900 },
      { key: 't2', label: 'Review & Apply', emoji: '💡', duration: 600 },
    ],
    quotes: [
      "Not all readers are leaders, but all leaders are readers.",
      "Read to lead. Apply to win. Repeat forever.",
      "A book a month beats a scroll a day. Always.",
      "The reader who applies always beats the reader who collects.",
      "One idea well-applied is worth a thousand ideas consumed.",
      "Deep work starts with deep reading. Build the habit.",
      "Your future self is shaped by what you read today.",
    ],
    focusPlan: [
      { day: 'Mon', emoji: '📖', theme: 'Read', desc: 'Uninterrupted 30+ min reading session, no phone' },
      { day: 'Tue', emoji: '✍️', theme: 'Notes', desc: 'Summarize yesterday\'s reading in your own words' },
      { day: 'Wed', emoji: '💡', theme: 'Apply', desc: 'Take one idea from reading and apply it today' },
      { day: 'Thu', emoji: '📝', theme: 'Vocab', desc: 'Learn 5 new words from your reading material' },
      { day: 'Fri', emoji: '🔗', theme: 'Connect', desc: 'Link concepts from book to your current situation' },
      { day: 'Sat', emoji: '📚', theme: 'Deep Dive', desc: 'Longer session — 60+ mins on a challenging chapter' },
      { day: 'Sun', emoji: '📊', theme: 'Review', desc: 'Review week\'s notes, write key takeaways, set next goal' },
    ],
    winMessages: [
      { emoji: '📚', title: 'Knowledge Gained!', msg: "Every page read is a step ahead of the person you were." },
      { emoji: '🧠', title: 'Mind Expanded!', msg: "Reading is the highest ROI habit. You just compounded." },
      { emoji: '✨', title: 'Deep Work!', msg: "A focused reader is a dangerous thinker. Keep going." },
      { emoji: '🎯', title: 'Applied!', msg: "Ideas without application are just entertainment. You applied." },
      { emoji: '🔥', title: 'On a Roll!', msg: "The streak continues. Your brain is getting sharper." },
    ],
    goal: 'One book summarized and applied per month',
  },
  {
    id: 'language-learner',
    name: 'Language Learner',
    emoji: '🗣️',
    color1: '#22c55e',
    color2: '#06b6d4',
    description: 'Daily input. Daily output.',
    tagline: 'Fluency is built one day at a time.',
    checks: [
      { key: 't0', label: '📝 Vocab 20m' },
      { key: 't1', label: '📖 Grammar 15m' },
      { key: 't2', label: '🗣️ Speaking Practice' },
      { key: 't3', label: '🎧 Listen Audio' },
      { key: 't4', label: '🔁 Review Yesterday' },
      { key: 't5', label: '😴 Sleep' },
    ],
    timers: [
      { key: 't0', label: 'Vocabulary', emoji: '📝', duration: 1200 },
      { key: 't1', label: 'Grammar', emoji: '📖', duration: 900 },
      { key: 't2', label: 'Speaking', emoji: '🗣️', duration: 600 },
    ],
    quotes: [
      "Every word learned is a door opened in a new world.",
      "Fluency comes from daily output, not weekend marathons.",
      "The best time to learn a language was yesterday. Second best: today.",
      "Speak badly first. Speak fluently later. Never stop speaking.",
      "Immerse. Repeat. Immerse again. That's the whole system.",
      "One conversation in a new language is worth 100 grammar exercises.",
      "Your accent is proof you're brave enough to try. Keep going.",
    ],
    focusPlan: [
      { day: 'Mon', emoji: '📝', theme: 'Vocabulary', desc: '20 new words with sentences and spaced repetition' },
      { day: 'Tue', emoji: '📖', theme: 'Grammar', desc: 'One grammar rule — understand, drill, apply it' },
      { day: 'Wed', emoji: '🗣️', theme: 'Speaking', desc: 'Record yourself speaking for 5 mins on any topic' },
      { day: 'Thu', emoji: '🎧', theme: 'Listening', desc: 'Podcast, show, or native speaker audio — no subtitles' },
      { day: 'Fri', emoji: '✍️', theme: 'Writing', desc: 'Write a short paragraph in target language' },
      { day: 'Sat', emoji: '💬', theme: 'Conversation', desc: 'Language exchange, italki, or any native interaction' },
      { day: 'Sun', emoji: '📊', theme: 'Review', desc: 'Review the week\'s vocabulary with flashcards' },
    ],
    winMessages: [
      { emoji: '🗣️', title: 'Speaking Up!', msg: "Every word you said today was a brick in your fluency wall." },
      { emoji: '🌍', title: 'Global Mind!', msg: "Learning a language is a superpower. You\'re building it daily." },
      { emoji: '🔥', title: 'Streak!', msg: "Consistency is the only way. You already know this." },
      { emoji: '✨', title: 'Breakthrough!', msg: "The plateau is just before the breakthrough. Keep pushing." },
      { emoji: '🎯', title: 'Daily Win!', msg: "100 days of this and you won\'t recognize your own progress." },
    ],
    goal: 'One full conversation in target language per week',
  },
  {
    id: 'freelancer-focus',
    name: 'Freelancer Focus',
    emoji: '💼',
    color1: '#f59e0b',
    color2: '#f97316',
    description: 'Bill hours. Build pipeline.',
    tagline: 'Freelancing is a business. Treat it like one.',
    checks: [
      { key: 't0', label: '⚙️ Client Work 3h' },
      { key: 't1', label: '📣 Prospect 30m' },
      { key: 't2', label: '🧠 Skill Upgrade 20m' },
      { key: 't3', label: '🧾 Invoice/Admin' },
      { key: 't4', label: '🚶 Break/Walk' },
      { key: 't5', label: '😴 Sleep' },
    ],
    timers: [
      { key: 't0', label: 'Client Work', emoji: '⚙️', duration: 5400 },
      { key: 't1', label: 'Prospecting', emoji: '📣', duration: 1800 },
      { key: 't2', label: 'Skill Learning', emoji: '🧠', duration: 1200 },
    ],
    quotes: [
      "Your rate reflects your skills. Upgrade skills, upgrade rate.",
      "One new client a week compounds to a full business in a year.",
      "Deliver great work first. Everything else follows from that.",
      "The freelancer who prospects daily never has a dry month.",
      "You are the product. Invest in yourself accordingly.",
      "Done is better than perfect when a client is waiting.",
      "Track your hours. Know your worth. Never undersell again.",
    ],
    focusPlan: [
      { day: 'Mon', emoji: '⚙️', theme: 'Deep Work', desc: 'Tackle hardest client task first — full focus mode' },
      { day: 'Tue', emoji: '📣', theme: 'Outreach', desc: 'Send 5 cold DMs or emails to potential clients' },
      { day: 'Wed', emoji: '🧠', theme: 'Skill Up', desc: 'Learn one thing that makes you more valuable' },
      { day: 'Thu', emoji: '💬', theme: 'Client Care', desc: 'Follow up, update clients, ask for testimonials' },
      { day: 'Fri', emoji: '🧾', theme: 'Admin', desc: 'Invoice, bookkeeping, proposal writing' },
      { day: 'Sat', emoji: '📢', theme: 'Marketing', desc: 'Post content, update portfolio, be visible online' },
      { day: 'Sun', emoji: '📊', theme: 'Review', desc: 'Hours logged, revenue, what to improve next week' },
    ],
    winMessages: [
      { emoji: '💼', title: 'Business Built!', msg: "Every day you show up is a day your business grows." },
      { emoji: '💰', title: 'Value Created!', msg: "Great work today means referrals tomorrow. Keep delivering." },
      { emoji: '🔥', title: 'In the Zone!', msg: "Freelancers who prospect daily never struggle for work." },
      { emoji: '🚀', title: 'Growing!', msg: "You treated today like a business. That\'s the mindset." },
      { emoji: '🎯', title: 'On Point!', msg: "Consistency is the competitive advantage no one can copy." },
    ],
    goal: 'One new client contact or skill certificate per week',
  },
  {
    id: 'dsa-prep',
    name: 'DSA / Coding Prep',
    emoji: '🧮',
    color1: '#06b6d4',
    color2: '#3b82f6',
    description: 'Solve daily. Get hired.',
    tagline: 'One problem a day keeps the rejection away.',
    checks: [
      { key: 't0', label: '🧩 LeetCode 1 Problem' },
      { key: 't1', label: '📖 Concept Study 30m' },
      { key: 't2', label: '🎯 Mock Test' },
      { key: 't3', label: '📝 Revision Notes' },
      { key: 't4', label: '🏃 Exercise' },
      { key: 't5', label: '😴 Sleep' },
    ],
    timers: [
      { key: 't0', label: 'LeetCode', emoji: '🧩', duration: 2700 },
      { key: 't1', label: 'Concept Study', emoji: '📖', duration: 1800 },
      { key: 't2', label: 'Mock Interview', emoji: '🎯', duration: 1800 },
    ],
    quotes: [
      "Every problem solved today is one less problem in the interview.",
      "Code every day. Think algorithmically. Get the offer.",
      "The interview rewards practice, not talent. Practice daily.",
      "One medium LeetCode problem a day = 365 problems a year.",
      "Pattern recognition over memorization. That\'s the secret.",
      "Dry run the code. Optimize it. Then submit. Every time.",
      "The best engineers aren\'t smarter — they practice more consistently.",
    ],
    focusPlan: [
      { day: 'Mon', emoji: '🌳', theme: 'Trees/Graphs', desc: 'BFS, DFS, tree traversals — the interview favorites' },
      { day: 'Tue', emoji: '📊', theme: 'Dynamic Programming', desc: 'One DP problem — understand the pattern, not just solution' },
      { day: 'Wed', emoji: '🔍', theme: 'Binary Search', desc: 'Binary search + two pointers problems' },
      { day: 'Thu', emoji: '🔗', theme: 'Linked Lists', desc: 'Linked list manipulation, reversal, cycles' },
      { day: 'Fri', emoji: '🧱', theme: 'Stack/Queue', desc: 'Stack, queue, monotonic stack problems' },
      { day: 'Sat', emoji: '⏱️', theme: 'Timed Mock', desc: '45-min interview simulation — no hints, pen + paper first' },
      { day: 'Sun', emoji: '📊', theme: 'Review', desc: 'Review all errors this week, rewrite solutions cleanly' },
    ],
    winMessages: [
      { emoji: '🧮', title: 'Problem Solved!', msg: "One more problem in the bank. The offer is getting closer." },
      { emoji: '🚀', title: 'Level Up!', msg: "Daily practice is the unfair advantage. You have it." },
      { emoji: '💡', title: 'Clicked!', msg: "Something clicked today. That\'s what the daily grind builds." },
      { emoji: '🏆', title: 'Consistent!', msg: "Interviewers hire people who show consistent effort. That\'s you." },
      { emoji: '🔥', title: 'On Fire!', msg: "100 problems from now you won\'t recognize your own ability." },
    ],
    goal: 'One LeetCode medium solved cleanly per day',
  },
  {
    id: 'creative-builder',
    name: 'Creative Builder',
    emoji: '🎨',
    color1: '#ec4899',
    color2: '#a855f7',
    description: 'Create daily. Share weekly.',
    tagline: 'The muse rewards those who show up.',
    checks: [
      { key: 't0', label: '🎨 Create 45m' },
      { key: 't1', label: '🎓 Learn Technique 20m' },
      { key: 't2', label: '📤 Share/Post' },
      { key: 't3', label: '📓 Journal 10m' },
      { key: 't4', label: '🚶 Walk/Rest' },
      { key: 't5', label: '😴 Sleep' },
    ],
    timers: [
      { key: 't0', label: 'Create', emoji: '🎨', duration: 2700 },
      { key: 't1', label: 'Learn Technique', emoji: '🎓', duration: 1200 },
      { key: 't2', label: 'Journaling', emoji: '📓', duration: 600 },
    ],
    quotes: [
      "Creativity is a muscle. Train it daily or watch it atrophy.",
      "Done is better than perfect when you\'re building an audience.",
      "The only way to do great creative work is to love doing it daily.",
      "Post imperfect work. Get feedback. Improve. Repeat.",
      "Every creator you admire created a lot of bad work first.",
      "Your taste exceeds your ability. Close that gap by making more.",
      "Ship something today. Waiting for perfect is waiting forever.",
    ],
    focusPlan: [
      { day: 'Mon', emoji: '🌱', theme: 'Ideate', desc: 'Brainstorm 10 ideas — pick one to develop this week' },
      { day: 'Tue', emoji: '🎨', theme: 'Create', desc: 'Deep creative session — phone off, flow state goal' },
      { day: 'Wed', emoji: '🎓', theme: 'Learn', desc: 'Study technique from someone better than you' },
      { day: 'Thu', emoji: '✍️', theme: 'Refine', desc: 'Improve what you created Tuesday, add polish' },
      { day: 'Fri', emoji: '📤', theme: 'Share', desc: 'Post your work — imperfect is fine, shipped is better' },
      { day: 'Sat', emoji: '💬', theme: 'Engage', desc: 'Respond to comments, connect with other creators' },
      { day: 'Sun', emoji: '📊', theme: 'Review', desc: 'What worked? What to try next week? Set the plan.' },
    ],
    winMessages: [
      { emoji: '🎨', title: 'Art Made!', msg: "You created something today. That\'s more than most people do." },
      { emoji: '✨', title: 'Magic!', msg: "The muse visits those who show up. You showed up." },
      { emoji: '🔥', title: 'Prolific!', msg: "Volume is how you find your voice. Keep making." },
      { emoji: '🚀', title: 'Shared!', msg: "Sharing your work takes courage. You have it." },
      { emoji: '💎', title: 'Craft!', msg: "Mastery is built in the daily practice. You\'re building it." },
    ],
    goal: 'One piece of work published per week',
  },
  {
    id: 'startup-founder',
    name: 'Startup Founder',
    emoji: '🚀',
    color1: '#f97316',
    color2: '#ef4444',
    description: 'Build fast. Learn faster.',
    tagline: 'Ship or die. There is no middle.',
    checks: [
      { key: 't0', label: '💻 Build/Code 2h' },
      { key: 't1', label: '🗣️ Talk to 1 User' },
      { key: 't2', label: '📣 Marketing 30m' },
      { key: 't3', label: '💰 Revenue Task' },
      { key: 't4', label: '🏃 Exercise' },
      { key: 't5', label: '😴 Sleep' },
    ],
    timers: [
      { key: 't0', label: 'Build/Code', emoji: '💻', duration: 7200 },
      { key: 't1', label: 'Marketing', emoji: '📣', duration: 1800 },
      { key: 't2', label: 'User Calls', emoji: '🗣️', duration: 1800 },
    ],
    quotes: [
      "Your idea is worth nothing. Your execution is everything.",
      "Talk to users before you write another line of code.",
      "The best pitch is traction. Build it daily.",
      "Revenue is the only metric that doesn\'t lie. Focus on it.",
      "Move fast. Break things. Fix them faster.",
      "Ship something that embarrasses you. Then improve.",
      "You don\'t need funding. You need your first paying customer.",
    ],
    focusPlan: [
      { day: 'Mon', emoji: '💻', theme: 'Build', desc: 'Deep work on the highest-impact feature this week' },
      { day: 'Tue', emoji: '🗣️', theme: 'Users', desc: 'Talk to 2-3 users, validate or kill your assumptions' },
      { day: 'Wed', emoji: '🔧', theme: 'Fix', desc: 'Fix the most painful user-reported bug or friction' },
      { day: 'Thu', emoji: '📣', theme: 'Market', desc: 'Post, email, outreach — be visible where users are' },
      { day: 'Fri', emoji: '💰', theme: 'Revenue', desc: 'Close one deal, send one invoice, improve one funnel step' },
      { day: 'Sat', emoji: '📊', theme: 'Metrics', desc: 'Review weekly numbers — DAU, revenue, churn, NPS' },
      { day: 'Sun', emoji: '🗺️', theme: 'Plan', desc: 'Set one goal for next week. One. Not ten.' },
    ],
    winMessages: [
      { emoji: '🚀', title: 'Shipped!', msg: "Another day of building. Your competition is still planning." },
      { emoji: '🔥', title: 'Founder Mode!', msg: "Talk to users. Build. Ship. Repeat. You did all three." },
      { emoji: '💰', title: 'Revenue First!', msg: "The market will tell you if you\'re right. You listened today." },
      { emoji: '⚡', title: 'Velocity!', msg: "Speed is your unfair advantage at this stage. Use it." },
      { emoji: '🏆', title: 'Real Builder!', msg: "Real founders build when it\'s hard. You just proved you\'re one." },
    ],
    goal: 'One new user acquired or one feature shipped per week',
  },
  {
    id: 'job-hunter',
    name: 'Job Hunter',
    emoji: '🎯',
    color1: '#22c55e',
    color2: '#eab308',
    description: 'Apply daily. Prep daily.',
    tagline: 'The job won\'t find you. You find it.',
    checks: [
      { key: 't0', label: '📋 Apply 5 Jobs' },
      { key: 't1', label: '🎤 Interview Prep 30m' },
      { key: 't2', label: '📚 Learn Skill 20m' },
      { key: 't3', label: '🤝 Network 1 Message' },
      { key: 't4', label: '💆 Self-Care' },
      { key: 't5', label: '😴 Sleep' },
    ],
    timers: [
      { key: 't0', label: 'Job Applications', emoji: '📋', duration: 3600 },
      { key: 't1', label: 'Interview Prep', emoji: '🎤', duration: 1800 },
      { key: 't2', label: 'Skill Learning', emoji: '📚', duration: 1200 },
    ],
    quotes: [
      "The job search is a numbers game. Play it daily.",
      "Your resume doesn\'t get the job. Your preparation does.",
      "Network before you need to. Connect today.",
      "Every rejection is one closer to the yes that changes everything.",
      "Apply imperfect. Prepare relentlessly. Land the role.",
      "Job searching is a skill. You\'re getting better at it daily.",
      "The candidate who prepares most, wins most. Be that person.",
    ],
    focusPlan: [
      { day: 'Mon', emoji: '📋', theme: 'Applications', desc: 'Find and apply to 5+ quality positions — tailor each resume' },
      { day: 'Tue', emoji: '🎤', theme: 'Interview Prep', desc: 'Practice STAR stories, behavioral questions, mock interviews' },
      { day: 'Wed', emoji: '📚', theme: 'Skill Build', desc: 'Learn one skill that\'s appearing in job descriptions' },
      { day: 'Thu', emoji: '🤝', theme: 'Network', desc: 'Reach out to 3 people — LinkedIn, email, referral ask' },
      { day: 'Fri', emoji: '🔍', theme: 'Research', desc: 'Research companies you\'ve applied to — know their culture' },
      { day: 'Sat', emoji: '💬', theme: 'Follow Up', desc: 'Follow up on pending applications, thank interviewers' },
      { day: 'Sun', emoji: '📊', theme: 'Review', desc: 'Track applications, response rates, what to improve' },
    ],
    winMessages: [
      { emoji: '🎯', title: 'Targeted!', msg: "Every application is a swing. Keep swinging." },
      { emoji: '🔥', title: 'Relentless!', msg: "The people who get hired are the ones who don\'t stop applying." },
      { emoji: '💪', title: 'Prepared!', msg: "Preparation is the only advantage you can control. Use it." },
      { emoji: '🚀', title: 'On the Move!', msg: "Your future employer hasn\'t met you yet. Keep putting yourself out there." },
      { emoji: '✨', title: 'One Step Closer!', msg: "The yes is out there. Today you got closer to it." },
    ],
    goal: 'One interview booked per week',
  },
  {
    id: 'mindful-productivity',
    name: 'Mindful Productivity',
    emoji: '🧘',
    color1: '#06b6d4',
    color2: '#22c55e',
    description: 'Calm mind. Sharp output.',
    tagline: 'Flow state is a skill. Build it daily.',
    checks: [
      { key: 't0', label: '🧘 Meditation 10m' },
      { key: 't1', label: '🎯 Deep Work 90m' },
      { key: 't2', label: '📵 Digital Detox 2h' },
      { key: 't3', label: '🏃 Exercise 30m' },
      { key: 't4', label: '📓 Gratitude Journal' },
      { key: 't5', label: '😴 Sleep' },
    ],
    timers: [
      { key: 't0', label: 'Meditation', emoji: '🧘', duration: 600 },
      { key: 't1', label: 'Deep Work', emoji: '🎯', duration: 5400 },
      { key: 't2', label: 'Exercise', emoji: '🏃', duration: 1800 },
    ],
    quotes: [
      "Clarity of mind multiplies the value of every hour you work.",
      "Deep work is the superpower of the digital age. Guard it.",
      "A calm mind is the foundation of everything productive.",
      "Less input. More output. That\'s the mindful formula.",
      "The person who can focus for 90 minutes rules the distracted world.",
      "Gratitude isn\'t soft — it\'s a performance enhancer.",
      "Presence is the most rare and valuable thing you can offer your work.",
    ],
    focusPlan: [
      { day: 'Mon', emoji: '🧘', theme: 'Stillness', desc: 'Morning meditation, intention setting, no phone first hour' },
      { day: 'Tue', emoji: '🎯', theme: 'Deep Work', desc: '90-min focused block — phone in another room, one task' },
      { day: 'Wed', emoji: '📵', theme: 'Detox', desc: 'Digital detox afternoon — walk, read, be bored on purpose' },
      { day: 'Thu', emoji: '🏃', theme: 'Movement', desc: 'Exercise as meditation — full presence, no podcasts' },
      { day: 'Fri', emoji: '📓', theme: 'Reflection', desc: 'Journal what went well, what drained energy, what to change' },
      { day: 'Sat', emoji: '🌿', theme: 'Rest', desc: 'Active rest — nature walk, creative hobby, social connection' },
      { day: 'Sun', emoji: '📊', theme: 'Plan', desc: 'Weekly review — priorities, energy levels, commitments' },
    ],
    winMessages: [
      { emoji: '🧘', title: 'Centered!', msg: "A focused mind today built something real. Feel that." },
      { emoji: '🌊', title: 'Flow State!', msg: "You protected your attention today. That\'s rare. That\'s power." },
      { emoji: '✨', title: 'Presence!', msg: "Being fully present is the greatest gift you can give your work." },
      { emoji: '🌿', title: 'Balanced!', msg: "Productivity without presence is just busyness. You chose presence." },
      { emoji: '🎯', title: 'Focused!', msg: "One more day of protecting your deep work. The compound is building." },
    ],
    goal: 'One 90-minute deep work session completed per day',
  },
];

// ─── Globals ────────────────────────────────────────────────────────────────

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

let weekOffset = 0;
let activeTemplate = null;
let allTemplates = [];   // builtin + custom
let timerState = {};
let data = {};

// ─── Init ────────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  loadAllTemplates();
  initActiveTemplate();
  setDate();
  renderPanel();
  render();

  // restore panel state on desktop
  const panelOpen = localStorage.getItem('momentum-panel-open') === 'true';
  if (panelOpen && window.innerWidth >= 900) {
    openPanel(false);
  }

  // restore API key masked display
  const savedKey = localStorage.getItem('momentum-api-key');
  if (savedKey) {
    document.getElementById('apiKeyInput').placeholder = '••••••••••••••• (saved)';
  }
});

// ─── Template Management ─────────────────────────────────────────────────────

function loadAllTemplates() {
  const custom = JSON.parse(localStorage.getItem('momentum-custom-templates') || '[]');
  allTemplates = [...BUILTIN_TEMPLATES, ...custom];
}

function initActiveTemplate() {
  const savedId = localStorage.getItem('momentum-active') || 'weekly-momentum';
  const found = allTemplates.find(t => t.id === savedId);
  activeTemplate = found || BUILTIN_TEMPLATES[0];
  loadTemplateData();
}

function loadTemplateData() {
  const key = `momentum-${activeTemplate.id}`;
  try { data = JSON.parse(localStorage.getItem(key) || '{}'); }
  catch { data = {}; }
}

function saveData() {
  const key = `momentum-${activeTemplate.id}`;
  localStorage.setItem(key, JSON.stringify(data));
}

function getDay(dateStr) {
  if (!data[dateStr]) data[dateStr] = {};
  return data[dateStr];
}

function applyTemplate(templateId) {
  const tmpl = allTemplates.find(t => t.id === templateId);
  if (!tmpl) return;
  activeTemplate = tmpl;
  localStorage.setItem('momentum-active', templateId);
  loadTemplateData();
  updateHeaderForTemplate();
  renderTimerBlocks();
  renderPanel();
  render();
  if (window.innerWidth < 900) closePanel();
}

function updateHeaderForTemplate() {
  const t = activeTemplate;
  // Update logo badge
  document.getElementById('logoBadge').textContent = t.emoji;
  document.getElementById('logoBadge').style.background = `linear-gradient(135deg, ${t.color1}, ${t.color2})`;
  // Update subtitle
  document.getElementById('appSubtitle').textContent = t.tagline;
  // Update template indicator
  document.getElementById('templateIndicator').textContent = `${t.emoji} ${t.name}`;
  // Update quote
  setQuote();
  // Update stat card labels
  updateStatLabels();
}

function updateStatLabels() {
  const checks = activeTemplate.checks;
  // statIcon0-3 and statLabel0-3 correspond to checks[0]-[3]
  for (let i = 0; i < 4; i++) {
    const check = checks[i];
    if (!check) continue;
    // Extract emoji from label (first char cluster before space)
    const parts = check.label.split(' ');
    const emoji = parts[0];
    const labelText = parts.slice(1).join(' ');
    const iconEl = document.getElementById(`statIcon${i}`);
    const labelEl = document.getElementById(`statLabel${i}`);
    if (iconEl) iconEl.textContent = emoji;
    if (labelEl) labelEl.textContent = labelText;
  }
}

// ─── Panel ───────────────────────────────────────────────────────────────────

function togglePanel() {
  const panel = document.getElementById('templatePanel');
  if (panel.classList.contains('open')) {
    closePanel();
  } else {
    openPanel(true);
  }
}

function openPanel(saveState = true) {
  document.getElementById('templatePanel').classList.add('open');
  document.getElementById('appContainer').classList.add('panel-open');
  document.getElementById('panelOverlay').classList.add('show');
  document.getElementById('hamburger').classList.add('active');
  if (saveState) localStorage.setItem('momentum-panel-open', 'true');
}

function closePanel() {
  document.getElementById('templatePanel').classList.remove('open');
  document.getElementById('appContainer').classList.remove('panel-open');
  document.getElementById('panelOverlay').classList.remove('show');
  document.getElementById('hamburger').classList.remove('active');
  localStorage.setItem('momentum-panel-open', 'false');
}

function renderPanel() {
  renderCustomTemplateList();
  renderBuiltinTemplateList();
}

function renderBuiltinTemplateList() {
  const container = document.getElementById('templateList');
  container.innerHTML = '';
  BUILTIN_TEMPLATES.forEach(t => {
    container.appendChild(buildTemplateCard(t, false));
  });
}

function renderCustomTemplateList() {
  const custom = JSON.parse(localStorage.getItem('momentum-custom-templates') || '[]');
  const container = document.getElementById('customTemplateList');
  container.innerHTML = '';
  if (custom.length === 0) return;

  const label = document.createElement('div');
  label.className = 'panel-section-label';
  label.textContent = 'Custom';
  container.appendChild(label);

  custom.forEach(t => {
    container.appendChild(buildTemplateCard(t, true));
  });
}

function buildTemplateCard(t, isDeletable) {
  const isActive = t.id === activeTemplate.id;
  const card = document.createElement('div');
  card.className = `tmpl-card${isActive ? ' active' : ''}`;
  card.onclick = () => applyTemplate(t.id);

  const swatch = document.createElement('div');
  swatch.className = 'tmpl-swatch';
  swatch.style.background = `linear-gradient(135deg, ${t.color1}, ${t.color2})`;

  const info = document.createElement('div');
  info.className = 'tmpl-info';
  info.innerHTML = `<div class="tmpl-name">${t.emoji} ${t.name}</div><div class="tmpl-desc">${t.description}</div>`;

  card.appendChild(swatch);
  card.appendChild(info);

  if (isActive) {
    const check = document.createElement('div');
    check.className = 'tmpl-check';
    check.textContent = '✓';
    card.appendChild(check);
  }

  if (isDeletable) {
    const del = document.createElement('button');
    del.className = 'tmpl-delete';
    del.textContent = '🗑';
    del.title = 'Delete custom template';
    del.onclick = (e) => {
      e.stopPropagation();
      deleteCustomTemplate(t.id);
    };
    card.appendChild(del);
  }

  // Built-in vs. custom badge
  const badge = document.createElement('span');
  badge.className = isDeletable ? 'tmpl-badge tmpl-badge-custom' : 'tmpl-badge tmpl-badge-builtin';
  badge.textContent = isDeletable ? 'Yours' : 'Built-in';
  card.appendChild(badge);

  return card;
}

// ─── Custom Template Builder ──────────────────────────────────────────────────

async function generateCustomTemplate() {
  const prompt = document.getElementById('customPrompt').value.trim();
  if (!prompt) {
    setGenStatus('Please describe your goal first.', 'error');
    return;
  }

  const apiKeyInput = document.getElementById('apiKeyInput');
  let apiKey = apiKeyInput.value.trim() || localStorage.getItem('momentum-api-key') || '';

  const btn = document.getElementById('generateBtn');
  btn.disabled = true;
  setGenStatus('<span class="spinner"></span>Generating...', '');

  let template;
  if (apiKey) {
    try {
      template = await generateWithClaude(prompt, apiKey);
      // Save key for future use
      localStorage.setItem('momentum-api-key', apiKey);
    } catch (err) {
      setGenStatus(`Error: ${err.message}`, 'error');
      btn.disabled = false;
      return;
    }
  } else {
    // Smart keyword parser fallback
    template = parsePromptToTemplate(prompt);
    await sleep(400); // brief delay for UX feel
  }

  template.id = 'custom-' + Date.now();

  // Save to custom list
  const existing = JSON.parse(localStorage.getItem('momentum-custom-templates') || '[]');
  existing.push(template);
  localStorage.setItem('momentum-custom-templates', JSON.stringify(existing));

  // Add to runtime list
  allTemplates = [...BUILTIN_TEMPLATES, ...existing];

  setGenStatus('✓ Template created!', 'success');
  document.getElementById('customPrompt').value = '';
  apiKeyInput.value = '';

  // Apply new template and render panel
  applyTemplate(template.id);

  btn.disabled = false;
}

function setGenStatus(html, type) {
  const el = document.getElementById('genStatus');
  el.innerHTML = html;
  el.className = 'gen-status' + (type ? ` ${type}` : '');
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function generateWithClaude(prompt, apiKey) {
  const systemPrompt = `You are a productivity template generator. Given a user goal description, return a JSON object (no markdown, just raw JSON) for a self-improvement tracker template with this exact structure:
{ "name": string, "emoji": single emoji, "color1": hex color, "color2": hex color, "description": short tagline, "tagline": motivating subtitle, "checks": [ { "key": "t0", "label": "emoji label" }, ... up to 6 ], "timers": [ { "key": "t0", "label": string, "emoji": emoji, "duration": seconds }, ... up to 3 ], "quotes": [ 7 motivational strings ], "focusPlan": [ { "day": "Mon"|"Tue"|"Wed"|"Thu"|"Fri"|"Sat"|"Sun", "emoji": emoji, "theme": string, "desc": string } for all 7 days ], "winMessages": [ { "emoji": emoji, "title": string, "msg": string } x5 ], "goal": string }
Make it specific, motivating, and relevant to the user's goal.`;

  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 2000,
      system: systemPrompt,
      messages: [{ role: 'user', content: prompt }],
    }),
  });

  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData.error?.message || `HTTP ${res.status}`);
  }

  const body = await res.json();
  const text = body.content?.[0]?.text || '';
  try {
    return JSON.parse(text);
  } catch {
    // Try to extract JSON from text
    const match = text.match(/\{[\s\S]*\}/);
    if (match) return JSON.parse(match[0]);
    throw new Error('Could not parse template JSON from Claude response');
  }
}

function parsePromptToTemplate(prompt) {
  const p = prompt.toLowerCase();

  // Detect category by keywords
  const categoryMap = [
    { keys: ['photo', 'camera', 'shoot', 'edit', 'lightroom'], emoji: '📷', color1: '#ec4899', color2: '#f97316', name: 'Photography Practice' },
    { keys: ['music', 'guitar', 'piano', 'song', 'instrument', 'drum'], emoji: '🎵', color1: '#a855f7', color2: '#ec4899', name: 'Music Practice' },
    { keys: ['write', 'writing', 'blog', 'book', 'novel', 'story', 'content'], emoji: '✍️', color1: '#3b82f6', color2: '#06b6d4', name: 'Writing Practice' },
    { keys: ['design', 'figma', 'ui', 'ux', 'graphic', 'illustrat'], emoji: '🎨', color1: '#ec4899', color2: '#a855f7', name: 'Design Practice' },
    { keys: ['gym', 'fitness', 'workout', 'run', 'weight', 'muscle', 'exercise'], emoji: '💪', color1: '#ef4444', color2: '#f97316', name: 'Fitness Goal' },
    { keys: ['study', 'exam', 'learn', 'course', 'certif', 'degree'], emoji: '📚', color1: '#3b82f6', color2: '#22c55e', name: 'Study Goal' },
    { keys: ['business', 'startup', 'entrepreneur', 'product', 'revenue'], emoji: '🚀', color1: '#f97316', color2: '#ef4444', name: 'Business Goal' },
    { keys: ['code', 'program', 'develop', 'software', 'app', 'hack'], emoji: '💻', color1: '#7c6aff', color2: '#a855f7', name: 'Coding Goal' },
    { keys: ['meditat', 'mindful', 'mental', 'anxiety', 'calm', 'stress'], emoji: '🧘', color1: '#06b6d4', color2: '#22c55e', name: 'Mindfulness Goal' },
    { keys: ['invest', 'finance', 'money', 'saving', 'budget', 'trading'], emoji: '💰', color1: '#22c55e', color2: '#eab308', name: 'Finance Goal' },
  ];

  let match = categoryMap.find(c => c.keys.some(k => p.includes(k)));
  if (!match) match = { emoji: '⭐', color1: '#7c6aff', color2: '#06b6d4', name: 'Personal Goal' };

  const words = prompt.split(/\s+/).filter(w => w.length > 3);
  const titleWords = words.slice(0, 4).join(' ');

  return {
    name: match.name,
    emoji: match.emoji,
    color1: match.color1,
    color2: match.color2,
    description: `Track your progress: ${titleWords}`,
    tagline: 'One step every day. That\'s all it takes.',
    checks: [
      { key: 't0', label: `${match.emoji} Main Practice 30m` },
      { key: 't1', label: '📚 Study/Learn 20m' },
      { key: 't2', label: '✍️ Review & Reflect' },
      { key: 't3', label: '🚶 Movement Break' },
      { key: 't4', label: '🥗 Eat Well' },
      { key: 't5', label: '😴 Sleep 7h' },
    ],
    timers: [
      { key: 't0', label: 'Main Practice', emoji: match.emoji, duration: 1800 },
      { key: 't1', label: 'Study', emoji: '📚', duration: 1200 },
      { key: 't2', label: 'Review', emoji: '✍️', duration: 600 },
    ],
    quotes: [
      'Daily practice beats weekend marathons. Show up every day.',
      'You don\'t rise to the level of your goals — you fall to your systems.',
      'Consistency is more important than intensity. Go steady.',
      'Progress is built in the boring repetition of good habits.',
      'The professional shows up. The amateur waits for motivation.',
      'One small improvement per day = 37x better in a year.',
      'Your future self is watching. Make them proud.',
    ],
    focusPlan: [
      { day: 'Mon', emoji: '🔥', theme: 'Start Strong', desc: 'Full session — set the tone for the week' },
      { day: 'Tue', emoji: '📚', theme: 'Learn', desc: 'Study technique, watch tutorial, read a resource' },
      { day: 'Wed', emoji: '🔧', theme: 'Practice', desc: 'Apply what you learned — focused execution' },
      { day: 'Thu', emoji: '🔁', theme: 'Repeat', desc: 'Drill the fundamentals, build muscle memory' },
      { day: 'Fri', emoji: '🚀', theme: 'Push', desc: 'Try something harder — growth edge work' },
      { day: 'Sat', emoji: '✨', theme: 'Create', desc: 'Make something shareable or reviewable' },
      { day: 'Sun', emoji: '📊', theme: 'Review', desc: 'What worked? What to improve? Plan next week.' },
    ],
    winMessages: [
      { emoji: '🔥', title: 'Day Done!', msg: 'You showed up. Most people didn\'t. That matters.' },
      { emoji: '⚡', title: 'Consistent!', msg: 'Consistency is the secret weapon no one wants to use.' },
      { emoji: '🚀', title: 'Growing!', msg: 'Every day you practice is a day you improve. Trust that.' },
      { emoji: '💎', title: 'Diamond!', msg: 'Diamonds are made under pressure. You\'re applying it daily.' },
      { emoji: '🎯', title: 'On Track!', msg: 'The compound interest of daily effort is unstoppable.' },
    ],
    goal: `Daily progress on: ${prompt.slice(0, 60)}`,
  };
}

function deleteCustomTemplate(id) {
  const existing = JSON.parse(localStorage.getItem('momentum-custom-templates') || '[]');
  const updated = existing.filter(t => t.id !== id);
  localStorage.setItem('momentum-custom-templates', JSON.stringify(updated));
  allTemplates = [...BUILTIN_TEMPLATES, ...updated];

  // If deleting the active template, switch to default
  if (activeTemplate.id === id) {
    applyTemplate('ai-engineer');
  } else {
    renderPanel();
  }
}

// ─── Date Helpers ─────────────────────────────────────────────────────────────

function getWeekStart(offset = 0) {
  const now = new Date();
  const day = now.getDay(); // 0=Sun
  const diff = day === 0 ? -6 : 1 - day;
  const mon = new Date(now);
  mon.setDate(now.getDate() + diff + offset * 7);
  mon.setHours(0, 0, 0, 0);
  return mon;
}

function getWeekDates(offset = 0) {
  const mon = getWeekStart(offset);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(mon);
    d.setDate(mon.getDate() + i);
    return d;
  });
}

function dateKey(date) {
  return date.toISOString().slice(0, 10);
}

function isToday(date) {
  return dateKey(date) === dateKey(new Date());
}

function fmtDate(date) {
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}

function setDate() {
  const now = new Date();
  document.getElementById('currentDate').textContent =
    now.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });
}

function setQuote() {
  const day = new Date().getDay();
  const quotes = activeTemplate.quotes || [];
  document.getElementById('quoteText').textContent = quotes[day % quotes.length] || '';
}

// ─── Rendering ───────────────────────────────────────────────────────────────

function render() {
  updateHeaderForTemplate();
  updateWeekLabel();
  renderScoreboard();
  renderClaudeTracker();
  renderTimerBlocks();
  renderFocusPlan();
  updateStats();
  applyGoals();
}

function updateWeekLabel() {
  const dates = getWeekDates(weekOffset);
  const start = fmtDate(dates[0]);
  const end = fmtDate(dates[6]);
  document.getElementById('weekLabel').textContent = `${start} – ${end}`;
  document.getElementById('prevWeek').disabled = false;
  document.getElementById('nextWeek').disabled = weekOffset >= 0;
}

function changeWeek(dir) {
  weekOffset += dir;
  if (weekOffset > 0) weekOffset = 0;
  render();
}

// ─── Scoreboard ───────────────────────────────────────────────────────────────

function renderScoreboard() {
  const dates = getWeekDates(weekOffset);
  const grid = document.getElementById('scoreboardGrid');
  grid.innerHTML = '';

  // If template uses win-text field, don't append the ⭐Win checkbox
  const usesWinText = activeTemplate.hasWinText;
  const allChecks = usesWinText
    ? [...activeTemplate.checks]
    : [...activeTemplate.checks, { key: 'win', label: '⭐ Win!' }];

  // Render weekly theme banner if template supports it
  renderWeekThemeBanner();

  dates.forEach((date, i) => {
    const dk = dateKey(date);
    const dayData = getDay(dk);
    const today = isToday(date);
    const checkedCount = allChecks.filter(c => dayData[c.key]).length;
    const isWin = dayData.win;

    const row = document.createElement('div');
    row.className = `score-row${today ? ' today' : ''}${isWin ? ' completed' : ''}`;

    // Day label
    const dayInfo = `
      <div class="day-info">
        <div class="day-name">${DAYS[i]}</div>
        <div class="day-date">${fmtDate(date)}</div>
        ${today ? '<div class="day-tag">TODAY</div>' : ''}
      </div>
    `;

    // Habit checkboxes
    const checks = allChecks.map(c => `
      <div class="check-item${dayData[c.key] ? ' checked' : ''}${c.key === 'win' ? ' win-item' : ''}"
           onclick="toggle('${dk}','${c.key}')">
        <div class="check-box">${dayData[c.key] ? '✓' : ''}</div>
        ${c.label}
      </div>
    `).join('');

    // Mood/10 dots (if template enables it)
    const moodHtml = activeTemplate.hasMood ? `
      <div class="mood-field">
        <span class="mood-field-label">Mood</span>
        <div class="mood-dots">
          ${Array.from({ length: 10 }, (_, j) => `
            <span class="mood-dot${(dayData.mood || 0) >= (j + 1) ? ' filled' : ''}"
                  onclick="setMood('${dk}', ${j + 1})"
                  title="${j + 1}/10"></span>
          `).join('')}
        </div>
        <span class="mood-val">${dayData.mood ? dayData.mood + '/10' : '—'}</span>
      </div>
    ` : '';

    // Win text input (if template enables it)
    const winTextHtml = activeTemplate.hasWinText ? `
      <div class="win-field">
        <span class="win-field-label">✨ Win</span>
        <input class="win-input" type="text"
               placeholder="Best thing I did today…"
               value="${(dayData.win_text || '').replace(/"/g, '&quot;')}"
               onchange="saveWinText('${dk}', this.value)"
               onclick="event.stopPropagation()"/>
      </div>
    ` : '';

    const total = allChecks.length;
    const scoreClass = checkedCount >= total ? 'great' : checkedCount >= Math.ceil(total / 2) ? 'good' : '';

    row.innerHTML = `
      ${dayInfo}
      <div class="row-body">
        <div class="checkboxes">${checks}</div>
        ${moodHtml}
        ${winTextHtml}
        <div class="day-score ${scoreClass}">${checkedCount}/${total}</div>
      </div>
    `;
    grid.appendChild(row);
  });
}

// ─── Mood & Win-Text fields ───────────────────────────────────────────────────

function setMood(dateStr, value) {
  const d = getDay(dateStr);
  // Clicking the same value again resets it
  d.mood = d.mood === value ? 0 : value;
  saveData();
  renderScoreboard();
  if (d.mood >= 8) showToast(`Mood ${d.mood}/10 🌟 High energy day!`, 'success');
  else if (d.mood <= 3) showToast(`Mood ${d.mood}/10 — acknowledged. Tomorrow is a new day.`, 'info');
}

function saveWinText(dateStr, value) {
  const d = getDay(dateStr);
  d.win_text = value.trim();
  // Auto-set the win flag when a win is recorded
  if (value.trim() && !d.win) {
    d.win = true;
    updateStreak();
  }
  saveData();
}

// ─── Weekly Theme Banner ───────────────────────────────────────────────────

function getWeekThemeKey() {
  const mon = getWeekStart(weekOffset);
  return `momentum-theme-${dateKey(mon)}`;
}

function renderWeekThemeBanner() {
  const existing = document.getElementById('weekThemeBanner');
  if (existing) existing.remove();

  // Only show for templates that support it (or always show for WMT)
  if (!activeTemplate.hasMood && !activeTemplate.hasWinText) return;

  const saved = localStorage.getItem(getWeekThemeKey()) || '';
  const mon = getWeekStart(weekOffset);
  const sun = new Date(mon); sun.setDate(mon.getDate() + 6);
  const weekLabel = `${fmtDate(mon)} – ${fmtDate(sun)}`;

  const banner = document.createElement('div');
  banner.id = 'weekThemeBanner';
  banner.className = 'week-theme-banner';
  banner.innerHTML = `
    <div class="wtb-left">
      <div class="wtb-week">${weekLabel}</div>
      <input class="wtb-input" type="text"
             placeholder="This week's theme… e.g. I build myself quietly every day."
             value="${saved.replace(/"/g, '&quot;')}"
             onchange="saveWeekTheme(this.value)"/>
    </div>
    <div class="wtb-icon">🌱</div>
  `;

  const grid = document.getElementById('scoreboardGrid');
  grid.parentNode.insertBefore(banner, grid);
}

function saveWeekTheme(value) {
  localStorage.setItem(getWeekThemeKey(), value.trim());
}

// ─── Toggle Checkbox ──────────────────────────────────────────────────────────

function toggle(dateStr, checkKey) {
  const d = getDay(dateStr);
  d[checkKey] = !d[checkKey];
  saveData();
  renderScoreboard();
  updateStats();
  updateStreak();

  if (checkKey === 'win' && d[checkKey]) {
    const msgs = activeTemplate.winMessages || [];
    const msg = msgs[Math.floor(Math.random() * msgs.length)] || { emoji: '🎉', title: 'Win!', msg: 'You did it!' };
    showModal(msg.emoji, msg.title, msg.msg);
    confetti();
    return;
  }

  // Auto-check win if all main checks are done
  if (checkKey !== 'win') {
    const mainKeys = activeTemplate.checks.map(c => c.key);
    const allDone = mainKeys.every(k => d[k]);
    // For win-text templates, also require a win text entry
    const winTextOk = !activeTemplate.hasWinText || (d.win_text && d.win_text.trim().length > 0);
    if (allDone && winTextOk && !d.win) {
      d.win = true;
      saveData();
      renderScoreboard();
      updateStats();
      const msgs = activeTemplate.winMessages || [];
      const msg = msgs[1] || msgs[0] || { emoji: '⚡', title: 'Full Streak!', msg: "Every box ticked. You're building something real." };
      showModal(msg.emoji, msg.title, msg.msg);
      confetti();
    }
  }
}

// ─── Timers ────────────────────────────────────────────────────────────────────

function renderTimerBlocks() {
  const container = document.getElementById('timerBlocks');
  container.innerHTML = '';
  const timers = activeTemplate.timers || [];

  // Clear all active timer intervals when re-rendering
  Object.keys(timerState).forEach(k => {
    if (timerState[k]?.interval) clearInterval(timerState[k].interval);
  });
  timerState = {};

  timers.forEach(t => {
    const block = document.createElement('div');
    block.className = 'timer-block';
    block.id = `timerBlock-${t.key}`;
    block.innerHTML = `
      <div class="timer-block-icon">${t.emoji}</div>
      <div class="timer-block-label">${t.label}</div>
      <div class="timer-block-time" id="timerTime-${t.key}">${formatTime(t.duration)}</div>
      <div class="timer-progress"><div class="timer-bar" id="timerBar-${t.key}"></div></div>
      <button class="timer-btn" id="timerBtn-${t.key}" onclick="startTimer('${t.key}', ${t.duration})">Start</button>
    `;
    container.appendChild(block);
  });
}

function startTimer(key, duration) {
  const block = document.getElementById(`timerBlock-${key}`);
  const btn = document.getElementById(`timerBtn-${key}`);
  const timeEl = document.getElementById(`timerTime-${key}`);
  const barEl = document.getElementById(`timerBar-${key}`);

  if (!block) return;

  if (timerState[key]?.interval) {
    clearInterval(timerState[key].interval);
    block.classList.remove('running');
    btn.textContent = 'Start';
    btn.className = 'timer-btn';
    timeEl.textContent = formatTime(duration);
    barEl.style.width = '0%';
    timerState[key] = null;
    return;
  }

  block.classList.add('running');
  btn.textContent = 'Stop';
  btn.className = 'timer-btn stop';

  let remaining = duration;
  timerState[key] = {
    interval: setInterval(() => {
      remaining--;
      timeEl.textContent = formatTime(remaining);
      barEl.style.width = ((duration - remaining) / duration * 100) + '%';
      if (remaining <= 0) {
        clearInterval(timerState[key].interval);
        timerState[key] = null;
        block.classList.remove('running');
        btn.textContent = 'Done ✓';
        btn.className = 'timer-btn done';
        timeEl.textContent = '00:00';
        timerDone(key);
      }
    }, 1000)
  };
}

function timerDone(key) {
  const today = dateKey(new Date());
  const d = getDay(today);
  d[key] = true;
  saveData();
  renderScoreboard();
  updateStats();
  updateStreak();
  confetti();
}

function formatTime(secs) {
  const m = String(Math.floor(secs / 60)).padStart(2, '0');
  const s = String(secs % 60).padStart(2, '0');
  return `${m}:${s}`;
}

// ─── Claude Tracker ────────────────────────────────────────────────────────────

function renderClaudeTracker() {
  const dates = getWeekDates(weekOffset);
  const grid = document.getElementById('claudeTrackerGrid');
  grid.innerHTML = '';

  const claudeFields = [
    { key: 'tried', label: '✅ Tried' },
    { key: 'useful', label: '💡 Useful' },
    { key: 'again', label: '🔁 Use Again' },
  ];

  dates.forEach((date, i) => {
    const dk = dateKey(date);
    const dayData = getDay(dk);
    if (!dayData.claude_track) dayData.claude_track = {};
    const ct = dayData.claude_track;
    const today = isToday(date);

    const row = document.createElement('div');
    row.className = `claude-row${today ? ' today' : ''}`;

    const miniChecks = claudeFields.map(f => `
      <div class="mini-check${ct[f.key] ? ' checked' : ''}"
           onclick="toggleClaudeCheck('${dk}','${f.key}')">
        ${f.label}
      </div>
    `).join('');

    row.innerHTML = `
      <div class="claude-day">${DAYS[i]}${today ? '<br><span style="font-size:10px;color:var(--accent);font-weight:600;">TODAY</span>' : ''}</div>
      <div class="claude-fields">
        <input class="claude-input" type="text" placeholder="What's new today?"
               value="${(ct.note || '').replace(/"/g, '&quot;')}"
               oninput="saveClaudeNote('${dk}', this.value)">
        <div style="display:flex;gap:6px;flex-wrap:wrap;">${miniChecks}</div>
      </div>
      <div style="font-size:11px;color:var(--text3);text-align:right;min-width:40px;">
        ${ct.tried ? (ct.useful ? (ct.again ? '🌟' : '✅') : '🔶') : '—'}
      </div>
    `;
    grid.appendChild(row);
  });
}

function toggleClaudeCheck(dateStr, field) {
  const d = getDay(dateStr);
  if (!d.claude_track) d.claude_track = {};
  d.claude_track[field] = !d.claude_track[field];
  saveData();
  renderClaudeTracker();
}

function saveClaudeNote(dateStr, value) {
  const d = getDay(dateStr);
  if (!d.claude_track) d.claude_track = {};
  d.claude_track.note = value;
  saveData();
}

// ─── Focus Plan ───────────────────────────────────────────────────────────────

function renderFocusPlan() {
  const container = document.getElementById('focusGrid');
  if (!container) return;
  container.innerHTML = '';

  const plan = activeTemplate.focusPlan || [];
  plan.forEach((item, idx) => {
    const isLast = idx === plan.length - 1;
    const card = document.createElement('div');
    card.className = `focus-card${isLast ? ' highlight-focus' : ''}`;
    card.innerHTML = `
      <div class="focus-day">${item.day}</div>
      <div class="focus-emoji">${item.emoji}</div>
      <div class="focus-theme">${item.theme}</div>
      <p>${item.desc}</p>
    `;
    container.appendChild(card);
  });
}

// ─── Stats ────────────────────────────────────────────────────────────────────

function updateStats() {
  const dates = getWeekDates(weekOffset);
  const checks = activeTemplate.checks;
  const allChecks = [...checks, { key: 'win' }];

  let wins = 0, c0 = 0, c1 = 0, c2 = 0, c3 = 0, total = 0;
  const maxTotal = dates.length * allChecks.length;

  dates.forEach(date => {
    const d = getDay(dateKey(date));
    if (d.win) wins++;
    if (checks[0] && d[checks[0].key]) c0++;
    if (checks[1] && d[checks[1].key]) c1++;
    if (checks[2] && d[checks[2].key]) c2++;
    if (checks[3] && d[checks[3].key]) c3++;
    total += allChecks.filter(c => d[c.key]).length;
  });

  const pct = Math.round((total / maxTotal) * 100);

  setText('statWins', `${wins}/7`);
  setText('statProject', `${c0}/7`);
  setText('statClaude', `${c1}/7`);
  setText('statWalk', `${c2}/7`);
  setText('statExperiment', `${c3}/7`);
  setText('statTotal', `${pct}%`);

  setWidth('fillWins', (wins / 7) * 100);
  setWidth('fillProject', (c0 / 7) * 100);
  setWidth('fillClaude', (c1 / 7) * 100);
  setWidth('fillWalk', (c2 / 7) * 100);
  setWidth('fillExperiment', (c3 / 7) * 100);
  setWidth('fillTotal', pct);
}

function setText(id, val) { const el = document.getElementById(id); if (el) el.textContent = val; }
function setWidth(id, pct) { const el = document.getElementById(id); if (el) el.style.width = pct + '%'; }

// ─── Streak ───────────────────────────────────────────────────────────────────

function updateStreak() {
  let streak = 0;
  const today = new Date();
  for (let i = 0; i < 365; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const dk = dateKey(d);
    const dayData = data[dk];
    if (dayData && dayData.win) {
      streak++;
    } else if (i > 0) {
      break;
    }
  }
  document.getElementById('streakCount').textContent = streak;
}

// ─── Goals ────────────────────────────────────────────────────────────────────

function toggleGoal(id) {
  const goals = JSON.parse(localStorage.getItem('momentum-goals') || '{}');
  goals[id] = !goals[id];
  localStorage.setItem('momentum-goals', JSON.stringify(goals));
  applyGoals();
}

function applyGoals() {
  const goals = JSON.parse(localStorage.getItem('momentum-goals') || '{}');
  ['goal1', 'goal2', 'goal3', 'goal4'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = goals[id] ? '☑' : '☐';
    el.className = 'goal-check' + (goals[id] ? ' done' : '');
  });
}

// ─── Tabs ─────────────────────────────────────────────────────────────────────

function showTab(name, btn) {
  document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.tab').forEach(el => el.classList.remove('active'));
  document.getElementById(`tab-${name}`).classList.add('active');
  btn.classList.add('active');
  if (name === 'claude-tracker') applyGoals();
  if (name === 'goals') renderGoalsTab();
  if (name === 'dashboard') renderDashboard();
}

// ─── Modal ────────────────────────────────────────────────────────────────────

function showModal(emoji, title, msg) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalMessage').textContent = msg;
  const modal = document.getElementById('winModal');
  modal.querySelector('.modal-emoji').textContent = emoji;
  modal.classList.add('show');
}

function closeModal() {
  document.getElementById('winModal').classList.remove('show');
}

// ─── Confetti ─────────────────────────────────────────────────────────────────

function confetti() {
  const container = document.getElementById('confettiContainer');
  const colors = ['#7c6aff', '#a855f7', '#06b6d4', '#22c55e', '#eab308', '#ec4899', '#f97316'];
  for (let i = 0; i < 80; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.cssText = `
      left: ${Math.random() * 100}%;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      animation-duration: ${1.5 + Math.random() * 2}s;
      animation-delay: ${Math.random() * 0.5}s;
      transform: rotate(${Math.random() * 360}deg);
      width: ${6 + Math.random() * 8}px;
      height: ${6 + Math.random() * 8}px;
      border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
    `;
    container.appendChild(piece);
    piece.addEventListener('animationend', () => piece.remove());
  }
}

/* ════════════════════════════════════════════════════════════════
   TRACKER LIST — distinguish built-in vs. custom
   ════════════════════════════════════════════════════════════════ */

// Panel badge labels (built-in vs. custom) are injected inside renderPanel() directly.

/* ════════════════════════════════════════════════════════════════
   GOALS MODULE
   ════════════════════════════════════════════════════════════════ */

const GOAL_CATEGORIES = [
  { key: 'career', label: 'Career', emoji: '💼', color: '#7c6aff' },
  { key: 'health', label: 'Health', emoji: '💪', color: '#ef4444' },
  { key: 'finance', label: 'Finance', emoji: '💰', color: '#22c55e' },
  { key: 'learning', label: 'Learning', emoji: '📚', color: '#06b6d4' },
  { key: 'project', label: 'Project', emoji: '🚀', color: '#f97316' },
  { key: 'personal', label: 'Personal', emoji: '🌱', color: '#a855f7' },
];

function loadGoals() {
  try { return JSON.parse(localStorage.getItem('momentum-goals-v2') || '{"long":[],"short":[]}'); }
  catch { return { long: [], short: [] }; }
}

function persistGoals(goals) {
  localStorage.setItem('momentum-goals-v2', JSON.stringify(goals));
}

function uid() {
  return 'g_' + Math.random().toString(36).slice(2, 10);
}

function openGoalModal(type, existingId) {
  const goals = loadGoals();
  const existing = existingId ? goals[type].find(g => g.id === existingId) : null;

  document.getElementById('goalModalTitle').textContent = existing ? 'Edit Goal' : (type === 'long' ? 'Add Long Term Goal' : 'Add Short Term Goal');
  document.getElementById('goalEditId').value = existingId || '';
  document.getElementById('goalEditType').value = type;
  document.getElementById('goalEmoji').value = existing?.emoji || (type === 'long' ? '🏔️' : '🎯');
  document.getElementById('goalTitle').value = existing?.title || '';
  document.getElementById('goalCategory').value = existing?.category || 'career';
  document.getElementById('goalDeadline').value = existing?.deadline || '';
  const prog = existing?.progress || 0;
  document.getElementById('goalProgress').value = prog;
  document.getElementById('goalProgressVal').textContent = prog + '%';
  document.getElementById('goalNotes').value = existing?.notes || '';

  document.getElementById('goalModal').classList.add('show');
}

function closeGoalModal() {
  document.getElementById('goalModal').classList.remove('show');
}

function saveGoal() {
  const type = document.getElementById('goalEditType').value;
  const editId = document.getElementById('goalEditId').value;
  const title = document.getElementById('goalTitle').value.trim();
  if (!title) { showToast('Please enter a goal title.', 'error'); return; }

  const goal = {
    id: editId || uid(),
    emoji: document.getElementById('goalEmoji').value || '🎯',
    title,
    category: document.getElementById('goalCategory').value,
    deadline: document.getElementById('goalDeadline').value,
    progress: parseInt(document.getElementById('goalProgress').value) || 0,
    notes: document.getElementById('goalNotes').value.trim(),
    createdAt: editId ? undefined : new Date().toISOString(),
    status: 'in-progress',
  };

  const goals = loadGoals();
  if (editId) {
    goals[type] = goals[type].map(g => g.id === editId ? { ...g, ...goal } : g);
  } else {
    goals[type].push(goal);
  }
  persistGoals(goals);
  closeGoalModal();
  renderGoalsTab();
  showToast(`Goal "${title}" saved!`, 'success');
}

function deleteGoal(type, id) {
  if (!confirm('Delete this goal?')) return;
  const goals = loadGoals();
  goals[type] = goals[type].filter(g => g.id !== id);
  persistGoals(goals);
  renderGoalsTab();
  showToast('Goal deleted.', 'info');
}

function editGoal(type, id) {
  openGoalModal(type, id);
}

function updateGoalProgress(type, id, value) {
  const goals = loadGoals();
  const goal = goals[type].find(g => g.id === id);
  if (goal) {
    goal.progress = parseInt(value);
    persistGoals(goals);
    // Update the displayed pct without full re-render
    const card = document.querySelector(`[data-goal-id="${id}"]`);
    if (card) {
      const fill = card.querySelector('.goal-progress-fill');
      const pct = card.querySelector('.goal-pct');
      if (fill) fill.style.width = value + '%';
      if (pct) pct.textContent = value + '%';
    }
  }
}

function renderGoalsTab() {
  const goals = loadGoals();
  renderGoalList('long', goals.long, 'longTermGoals');
  renderGoalList('short', goals.short, 'shortTermGoals');
  renderGoalTimeline(goals);
}

function renderGoalList(type, items, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  if (!items.length) {
    container.innerHTML = `<div class="goals-empty">No ${type === 'long' ? 'long term' : 'short term'} goals yet. Add one above.</div>`;
    return;
  }

  const now = new Date();
  container.innerHTML = items.map(goal => {
    const deadline = goal.deadline ? new Date(goal.deadline) : null;
    const daysLeft = deadline ? Math.ceil((deadline - now) / 86400000) : null;
    const isOverdue = daysLeft !== null && daysLeft < 0;
    const urgency = daysLeft === null ? 'ok' : daysLeft < 0 ? 'urgent' : daysLeft < 14 ? 'soon' : 'ok';
    const cat = GOAL_CATEGORIES.find(c => c.key === goal.category);

    return `
      <div class="goal-card goal-${urgency}" data-goal-id="${goal.id}">
        <div class="goal-card-header">
          <div class="goal-emoji">${goal.emoji}</div>
          <div class="goal-info">
            <div class="goal-title">${goal.title}</div>
            <div class="goal-meta">
              <span class="goal-cat">${cat?.emoji || ''} ${cat?.label || goal.category}</span>
              ${deadline ? `<span class="goal-deadline ${isOverdue ? 'overdue' : ''}">${isOverdue ? '⚠️ ' + Math.abs(daysLeft) + 'd overdue' : daysLeft + 'd left'}</span>` : ''}
            </div>
          </div>
          <div class="goal-actions">
            <button class="goal-action-btn" onclick="editGoal('${type}','${goal.id}')">✏️</button>
            <button class="goal-action-btn" onclick="deleteGoal('${type}','${goal.id}')">🗑</button>
          </div>
        </div>
        <div class="goal-progress-row">
          <div class="goal-progress-bar">
            <div class="goal-progress-fill" style="width:${goal.progress||0}%;background:linear-gradient(90deg,${activeTemplate.color1},${activeTemplate.color2})"></div>
          </div>
          <span class="goal-pct">${goal.progress||0}%</span>
          <input type="range" class="goal-slider" min="0" max="100" value="${goal.progress||0}"
                 oninput="updateGoalProgress('${type}','${goal.id}',this.value)">
        </div>
        ${goal.notes ? `<div class="goal-notes">${goal.notes}</div>` : ''}
      </div>`;
  }).join('');
}

function renderGoalTimeline(goals) {
  const container = document.getElementById('goalTimeline');
  if (!container) return;

  const all = [
    ...goals.long.map(g => ({ ...g, type: 'long' })),
    ...goals.short.map(g => ({ ...g, type: 'short' })),
  ].filter(g => g.deadline).sort((a, b) => new Date(a.deadline) - new Date(b.deadline));

  if (!all.length) {
    container.innerHTML = '<div style="color:var(--text3);font-size:13px;font-style:italic;padding:16px 0;">No goals with deadlines yet.</div>';
    return;
  }

  const today = dateKey(new Date());
  container.innerHTML = all.map((goal, i) => {
    const cat = GOAL_CATEGORIES.find(c => c.key === goal.category);
    const color = cat?.color || activeTemplate.color1;
    const isPast = goal.deadline < today;
    const isAbove = i % 2 === 0;
    return `
      <div class="tl-item">
        ${isAbove ? `<div class="tl-label tl-above">${goal.emoji} ${goal.title.slice(0, 20)}${goal.title.length > 20 ? '…' : ''}<div class="tl-date">${goal.deadline}</div></div>` : '<div style="height:48px"></div>'}
        <div class="tl-dot" style="background:${isPast ? 'var(--text3)' : color}"></div>
        ${!isAbove ? `<div class="tl-label tl-below">${goal.emoji} ${goal.title.slice(0, 20)}${goal.title.length > 20 ? '…' : ''}<div class="tl-date">${goal.deadline}</div></div>` : '<div style="height:48px"></div>'}
      </div>
    `;
  }).join('');
}

/* ════════════════════════════════════════════════════════════════
   HABIT MANAGER — custom habits per template
   ════════════════════════════════════════════════════════════════ */

function getExtraHabits() {
  const key = `momentum-extra-habits-${activeTemplate.id}`;
  try { return JSON.parse(localStorage.getItem(key) || '[]'); }
  catch { return []; }
}

function saveExtraHabits(list) {
  localStorage.setItem(`momentum-extra-habits-${activeTemplate.id}`, JSON.stringify(list));
}

function getActiveChecks() {
  const extras = getExtraHabits();
  return [...activeTemplate.checks, ...extras];
}

function openHabitManager() {
  renderHabitManagerList();
  document.getElementById('newHabitEmoji').value = '';
  document.getElementById('newHabitLabel').value = '';
  document.getElementById('habitModal').classList.add('show');
}

function closeHabitManager() {
  document.getElementById('habitModal').classList.remove('show');
  render(); // re-render scoreboard with any changes
}

function renderHabitManagerList() {
  const container = document.getElementById('habitManagerList');
  const extras = getExtraHabits();
  const allChecks = activeTemplate.checks;

  const builtinHtml = allChecks.map(c => `
    <div class="habit-manager-item">
      <span class="habit-emoji">${c.label.match(/\p{Emoji}/u)?.[0] || '•'}</span>
      <span class="habit-manager-label">${c.label.replace(/\p{Emoji}/gu, '').trim()}</span>
      <span class="habit-manager-badge">Template</span>
    </div>`).join('');

  const extraHtml = extras.map((e, i) => `
    <div class="habit-manager-item">
      <span class="habit-emoji">${e.emoji || '📌'}</span>
      <span class="habit-manager-label">${e.name}</span>
      <span class="habit-manager-badge custom-habit-badge">Custom</span>
      <button class="habit-delete-btn" onclick="deleteExtraHabit(${i})">🗑</button>
    </div>`).join('');

  container.innerHTML = builtinHtml + extraHtml;

  const count = allChecks.length + extras.length;
  if (count >= 7) {
    container.innerHTML += `<div style="font-size:12px;color:var(--yellow);margin-top:8px;">⚠️ ${count} habits active. Recommended: ≤7 for consistency.</div>`;
  }
}

function addCustomHabit() {
  const emoji = document.getElementById('newHabitEmoji').value.trim() || '📌';
  const name = document.getElementById('newHabitLabel').value.trim();
  if (!name) { showToast('Enter a habit name.', 'error'); return; }

  const extras = getExtraHabits();
  const key = 'extra_' + extras.length + '_' + Date.now();
  extras.push({ key, emoji, name, label: `${emoji} ${name}` });
  saveExtraHabits(extras);
  renderHabitManagerList();
  document.getElementById('newHabitEmoji').value = '';
  document.getElementById('newHabitLabel').value = '';
  showToast(`"${emoji} ${name}" added!`, 'success');
}

function deleteExtraHabit(index) {
  const extras = getExtraHabits();
  extras.splice(index, 1);
  saveExtraHabits(extras);
  renderHabitManagerList();
}

/* ════════════════════════════════════════════════════════════════
   DASHBOARD — Charts (Chart.js)
   ════════════════════════════════════════════════════════════════ */

const charts = {};

function destroyChart(id) {
  if (charts[id]) { charts[id].destroy(); delete charts[id]; }
}

const CHART_DEFAULTS = {
  responsive: true,
  maintainAspectRatio: false,
  animation: { duration: 600 },
  plugins: { legend: { display: false } },
};

function renderDashboard() {
  const period = localStorage.getItem('momentum-dash-period') || 'today';
  document.querySelectorAll('.dash-view').forEach(el => el.classList.add('hidden'));
  const view = document.getElementById('dashView' + period.charAt(0).toUpperCase() + period.slice(1));
  if (view) view.classList.remove('hidden');

  if (period === 'today') renderTodayDash();
  else if (period === 'week') renderWeekDash();
  else if (period === 'month') renderMonthDash();
}

function setDashPeriod(period, btn) {
  localStorage.setItem('momentum-dash-period', period);
  document.querySelectorAll('.period-pill').forEach(p => p.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderDashboard();
}

function getCompletion(dk) {
  const dayData = data[dk] || {};
  const checks = getActiveChecks();
  const done = checks.filter(c => dayData[c.key]).length;
  return checks.length > 0 ? Math.round((done / checks.length) * 100) : 0;
}

function renderTodayDash() {
  const today = dateKey(new Date());
  const dayData = getDay(today);
  const checks = getActiveChecks();
  const done = checks.filter(c => dayData[c.key]).length;
  const pct = checks.length > 0 ? Math.round((done / checks.length) * 100) : 0;

  // Ring chart
  destroyChart('chartToday');
  const ctx = document.getElementById('chartToday');
  if (ctx) {
    charts.chartToday = new Chart(ctx, {
      type: 'doughnut',
      data: {
        datasets: [{ data: [done, checks.length - done], backgroundColor: [activeTemplate.color1, 'rgba(255,255,255,0.07)'], borderWidth: 0, hoverOffset: 4 }]
      },
      options: { ...CHART_DEFAULTS, cutout: '78%', plugins: { legend: { display: false }, tooltip: { enabled: false } } }
    });
  }
  const ringEl = document.getElementById('ringPct');
  if (ringEl) ringEl.textContent = pct + '%';

  // Quick check list
  const qcl = document.getElementById('quickCheckList');
  if (qcl) {
    qcl.innerHTML = checks.map(c => `
      <div class="quick-check-item ${dayData[c.key] ? 'qc-done' : ''}" onclick="quickToggle('${today}','${c.key}')">
        <span class="qc-box">${dayData[c.key] ? '✓' : ''}</span>
        <span class="qc-label">${c.label}</span>
      </div>`).join('');
  }

  // Stat cards
  const streak = calcStreak();
  const weekPct = calcWeekScore();
  const monthPct = calcMonthScore();
  const bestStreak = calcBestStreak();
  setText('dashStreak', streak);
  setText('dashWeekScore', weekPct + '%');
  setText('dashMonthScore', monthPct + '%');
  setText('dashBestStreak', bestStreak);
}

function quickToggle(dateStr, key) {
  const d = getDay(dateStr);
  d[key] = !d[key];
  saveData();
  renderScoreboard();
  updateStats();
  updateStreak();
  renderTodayDash(); // refresh dashboard too
}

function renderWeekDash() {
  const dates = getWeekDates(weekOffset);
  const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const values = dates.map(d => getCompletion(dateKey(d)));

  destroyChart('chartWeek');
  const canvas = document.getElementById('chartWeek');
  if (canvas) {
    charts.chartWeek = new Chart(canvas, {
      type: 'bar',
      data: {
        labels,
        datasets: [{
          data: values,
          backgroundColor: dates.map(d => isToday(d) ? activeTemplate.color1 : activeTemplate.color1 + '44'),
          borderColor: dates.map(d => isToday(d) ? activeTemplate.color1 : 'transparent'),
          borderWidth: 2,
          borderRadius: 8,
          borderSkipped: false,
        }]
      },
      options: {
        ...CHART_DEFAULTS,
        scales: {
          y: { min: 0, max: 100, grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#9090b0', callback: v => v + '%' } },
          x: { grid: { display: false }, ticks: { color: '#9090b0' } }
        }
      }
    });
  }

  // Best day + on-track
  const maxVal = Math.max(...values);
  const maxIdx = values.indexOf(maxVal);
  const onTrack = values.filter(v => v >= 60).length;
  setText('bestDayLabel', maxVal > 0 ? `${labels[maxIdx]} (${maxVal}%)` : '—');
  setText('onTrackDays', `${onTrack}/7`);
}

function renderMonthDash() {
  // Heatmap — last 30 days
  const heatmap = document.getElementById('heatmapGrid');
  if (heatmap) {
    const cells = Array.from({ length: 30 }, (_, i) => {
      const d = new Date(); d.setDate(d.getDate() - 29 + i);
      const pct = getCompletion(dateKey(d));
      const intensity = pct === 0 ? 0 : pct < 25 ? 1 : pct < 50 ? 2 : pct < 80 ? 3 : 4;
      return `<div class="heat-cell heat-${intensity}" title="${dateKey(d)}: ${pct}%"></div>`;
    });
    heatmap.innerHTML = cells.join('');
  }

  // Trend line for top 3 habits
  const dates30 = Array.from({ length: 30 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - 29 + i); return d;
  });
  const labels = dates30.map(d => `${d.getDate()}/${d.getMonth() + 1}`);
  const topChecks = getActiveChecks().slice(0, 3);
  const palette = [activeTemplate.color1, activeTemplate.color2 || '#06b6d4', '#22c55e'];

  const datasets = topChecks.map((check, idx) => ({
    label: check.label.replace(/\p{Emoji}/gu, '').trim().slice(0, 12),
    data: dates30.map(d => (data[dateKey(d)] || {})[check.key] ? 100 : 0),
    borderColor: palette[idx],
    backgroundColor: palette[idx] + '18',
    fill: true, tension: 0.4, pointRadius: 2, borderWidth: 2,
  }));

  destroyChart('chartTrend');
  const canvas = document.getElementById('chartTrend');
  if (canvas) {
    charts.chartTrend = new Chart(canvas, {
      type: 'line',
      data: { labels, datasets },
      options: {
        ...CHART_DEFAULTS,
        plugins: { legend: { display: true, labels: { color: '#9090b0', font: { size: 11 }, boxWidth: 12 } } },
        scales: {
          y: { min: 0, max: 100, display: false },
          x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#9090b0', maxTicksLimit: 10 } }
        }
      }
    });
  }
}

function calcStreak() {
  let s = 0;
  const today = new Date();
  for (let i = 0; i < 365; i++) {
    const d = new Date(today); d.setDate(today.getDate() - i);
    const dk = dateKey(d);
    if (data[dk]?.win) s++;
    else if (i > 0) break;
  }
  return s;
}

function calcBestStreak() {
  let best = 0, cur = 0;
  const sortedKeys = Object.keys(data).sort();
  sortedKeys.forEach(dk => {
    if (data[dk]?.win) { cur++; best = Math.max(best, cur); }
    else cur = 0;
  });
  return best;
}

function calcWeekScore() {
  const dates = getWeekDates(0);
  const total = dates.reduce((acc, d) => acc + getCompletion(dateKey(d)), 0);
  return Math.round(total / dates.length);
}

function calcMonthScore() {
  let total = 0, count = 0;
  for (let i = 0; i < 30; i++) {
    const d = new Date(); d.setDate(d.getDate() - i);
    const pct = getCompletion(dateKey(d));
    if (pct > 0) { total += pct; count++; }
  }
  return count > 0 ? Math.round(total / count) : 0;
}

/* ════════════════════════════════════════════════════════════════
   VOICE AGENT — Web Speech API
   ════════════════════════════════════════════════════════════════ */

let voiceRec = null;
let isListening = false;

function initVoice() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    const btn = document.getElementById('voiceBtn');
    if (btn) { btn.title = 'Voice not supported in this browser (use Chrome)'; btn.style.opacity = '0.4'; }
    return;
  }
  voiceRec = new SR();
  voiceRec.continuous = false;
  voiceRec.interimResults = false;
  voiceRec.lang = 'en-IN';

  voiceRec.onresult = (e) => {
    const transcript = e.results[0][0].transcript;
    setVoiceStatus(`Heard: "${transcript}"`);
    handleVoiceCommand(transcript.toLowerCase());
    setTimeout(stopVoice, 1500);
  };

  voiceRec.onerror = (e) => {
    showToast('Voice error: ' + e.error, 'error');
    stopVoice();
  };

  voiceRec.onend = () => { if (isListening) stopVoice(); };
}

function toggleVoice() {
  isListening ? stopVoice() : startVoice();
}

function startVoice() {
  if (!voiceRec) { showToast('Voice not supported. Use Chrome or Edge.', 'warning'); return; }
  voiceRec.start();
  isListening = true;
  document.getElementById('voiceBtn').classList.add('listening');
  setVoiceStatus('Listening…');
}

function stopVoice() {
  try { voiceRec?.stop(); } catch {}
  isListening = false;
  document.getElementById('voiceBtn')?.classList.remove('listening');
  setTimeout(() => setVoiceStatus(''), 2000);
}

function setVoiceStatus(msg) {
  const el = document.getElementById('voiceStatus');
  if (el) el.textContent = msg;
}

function handleVoiceCommand(text) {
  const today = dateKey(new Date());
  const dayData = getDay(today);
  const checks = getActiveChecks();

  // Extract meaningful words (ignore filler)
  const stopWords = new Set(['i', 'done', 'mark', 'did', 'have', 'the', 'my', 'a', 'is', 'it', 'and', 'for', 'me', 'yes', 'no', 'complete', 'completed', 'finish', 'finished']);
  const words = text.split(/\s+/).filter(w => w.length > 1 && !stopWords.has(w));

  let bestMatch = null, bestScore = 0;

  for (const check of checks) {
    const habitWords = check.label.toLowerCase().replace(/\p{Emoji}/gu, '').replace(/[^a-z0-9 ]/g, '').trim().split(/\s+/).filter(w => w.length > 1);
    let score = 0;
    for (const word of words) {
      for (const hw of habitWords) {
        if (hw.startsWith(word) || word.startsWith(hw) || (word.length > 3 && hw.includes(word))) score++;
      }
    }
    if (score > bestScore) { bestScore = score; bestMatch = check; }
  }

  if (bestMatch && bestScore > 0) {
    const wasChecked = dayData[bestMatch.key];
    dayData[bestMatch.key] = !wasChecked;
    saveData();
    renderScoreboard();
    updateStats();
    updateStreak();
    const action = wasChecked ? 'unmarked' : 'marked done';
    const label = bestMatch.label.replace(/\p{Emoji}/gu, '').trim();
    showToast(`${wasChecked ? '↩️' : '✅'} "${label}" ${action}!`, wasChecked ? 'info' : 'success');
    if (!wasChecked) confetti();
  } else {
    showToast(`🤔 Didn't catch a habit. Try: "workout done" or "mark sleep"`, 'warning');
  }
}

/* ════════════════════════════════════════════════════════════════
   TOAST NOTIFICATIONS
   ════════════════════════════════════════════════════════════════ */

function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.transition = 'opacity 0.4s';
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}

/* ════════════════════════════════════════════════════════════════
   INIT EXTENSIONS — hook into existing DOMContentLoaded
   ════════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  initVoice();
  // Sync period pill state
  const saved = localStorage.getItem('momentum-dash-period') || 'today';
  document.querySelectorAll('.period-pill').forEach(p => {
    if (p.textContent.toLowerCase() === saved) p.classList.add('active');
    else p.classList.remove('active');
  });
});
