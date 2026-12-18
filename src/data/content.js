export const NAV_LINKS = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#for-schools", label: "For schools" },
  { href: "#safety", label: "Safety" },
  { href: "#about", label: "About" },
  { href: "#faq", label: "FAQ" }
];

export const CONCERN_MOMENTS = [
  {
    title: "In the classroom",
    quote: "“Excuse me, I’m stuck on question three — could you show me again?”",
    note: "Putting a hand up when everyone else seems to understand."
  },
  {
    title: "At break time",
    quote: "“Mind if I sit here? What are you working on?”",
    note: "Joining a group conversation without knowing when to jump in."
  },
  {
    title: "With friends",
    quote: "“Thanks for asking, but I need a quiet break right now.”",
    note: "Saying no kindly and clearly without feeling under pressure."
  }
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Practise",
    meta: "About 5 minutes",
    actor: "Student",
    summary:
      "The student chooses voice or typing and has a calm, short conversation with a patient practice partner.",
    detail:
      "They can take their time, or press “Say that again” or “I need a moment” whenever they like."
  },
  {
    step: "02",
    title: "Evidence-based review",
    meta: "Observable moments only",
    actor: "Tyne Desk",
    summary:
      "Tyne Desk maps what was said onto a clear timeline with timestamps, exact quotes and a suggested goal level.",
    detail:
      "We measure conversation flow and wording — never faces, eye contact or guessed emotions."
  },
  {
    step: "03",
    title: "Teacher decides",
    meta: "Human approval always",
    actor: "Teacher",
    summary:
      "The teacher reviews the evidence, accepts or changes the Goal Attainment level in one click, and edits the feedback.",
    detail:
      "Nothing reaches a student without a teacher’s review and approval."
  },
  {
    step: "04",
    title: "Student grows",
    meta: "Strengths-based progress",
    actor: "Student & team",
    summary:
      "The student receives three short lines: a strength, how close they were to the goal, and one phrase to try next.",
    detail:
      "Progress is tracked only against the student’s own earlier sessions — ready for review meetings."
  }
];

export const SCENARIOS = [
  {
    category: "In the classroom",
    items: [
      "Asking a teacher for help",
      "Saying you don’t understand",
      "Explaining missing homework",
      "Asking for a break"
    ]
  },
  {
    category: "With other students",
    items: [
      "Starting a conversation at break",
      "Sharing an idea in group work",
      "Disagreeing politely",
      "Saying no to a friend"
    ]
  },
  {
    category: "Out in the community",
    items: [
      "Ordering food at a café",
      "Making a phone call",
      "Asking for directions",
      "Sorting out something wrong with an order"
    ]
  }
];

export const DIFFERENTIATORS = [
  {
    id: "support",
    title: "Support, not correction",
    body: "We help students reach their own goals in their own way. We never train them to hide who they are."
  },
  {
    id: "teachers",
    title: "Teachers stay in charge",
    body: "The AI drafts; the teacher decides. Every goal level and piece of feedback requires a teacher’s approval."
  },
  {
    id: "progress",
    title: "Progress against themselves",
    body: "Each student is compared only with their own earlier sessions — never ranked against classmates or norms."
  },
  {
    id: "reallife",
    title: "Real life, not just the screen",
    body: "Teachers can note when a student uses a skill in a real lesson, capturing the progress that matters most."
  }
];

export const SAFETY_DO = [
  {
    title: "Measure conversation, not people",
    body: "We look only at what was said and how the conversation flowed: answering questions, asking questions back, staying on topic and timing."
  },
  {
    title: "Keep teachers in charge",
    body: "Every score and every line of feedback is checked and approved by a teacher. No decision about a student is made by AI alone."
  },
  {
    title: "Compare students only with themselves",
    body: "Progress tracks each student’s own goals and confidence over time — never compared against other students."
  },
  {
    title: "Collect as little as possible",
    body: "We ask only for what a session needs. Recordings are deleted automatically after the teacher’s review."
  },
  {
    title: "Get consent first",
    body: "Parents or carers give consent, and students agree to take part. Either can withdraw at any time, and data is deleted on request."
  },
  {
    title: "Safeguarding built in",
    body: "If a student says something that may need follow-up, the session is flagged to the teacher straight away so school procedures take over."
  }
];

export const SAFETY_NEVER = [
  "We never analyse faces, expressions or eye contact.",
  "We never try to guess how a student feels.",
  "We never diagnose, label or score traits.",
  "We never rank or compare students.",
  "We never use students’ recordings or data to train AI — ours or anyone else’s.",
  "We never sell or share student data for advertising."
];

export const PILOT_STEPS = [
  {
    num: "1",
    title: "Short introductory call",
    body: "We listen to understand your students, your inclusion team and what you would like to achieve."
  },
  {
    num: "2",
    title: "Setup together",
    body: "We agree scenarios, student goals, consent steps and safeguarding procedures with your inclusion and safeguarding leads."
  },
  {
    num: "3",
    title: "One term of practice",
    body: "A small group of students uses Tyne Desk across one school term, with hands-on support from us throughout."
  },
  {
    num: "4",
    title: "End-of-term review",
    body: "We write up goal progress, student confidence and staff feedback clearly for your school leadership."
  }
];

export const PRINCIPLES = [
  {
    title: "Nothing about us without us",
    body: "Neurodivergent young people and adults help design and test what we build."
  },
  {
    title: "Support, not masking",
    body: "Success means reaching a meaningful goal, not appearing typical."
  },
  {
    title: "People decide, AI assists",
    body: "Teachers make every decision about a student’s goals, scores and feedback."
  },
  {
    title: "Privacy by default",
    body: "We collect the least data we can and keep recordings for the shortest time."
  }
];

export const TEAM = [
  {
    initials: "AS",
    name: "Dr Anam Sajid",
    role: "Founder · Practising GP, UK",
    bio: "A practising GP in the UK, Anam’s clinical background shapes how Tyne Desk is built: careful about evidence, honest about what technology can and can’t do, and always putting the young person first."
  },
  {
    initials: "AR",
    name: "Aun Raza",
    role: "Technical Co-Founder",
    bio: "AI Solution Architect and engineering leader building calm, privacy-first conversational tools with transparent evidence trails and teachers firmly in control."
  }
];

export const FAQS = [
  {
    q: "Is Tyne Desk a diagnosis or assessment tool?",
    a: "No. Tyne Desk does not diagnose, label or test students. It gives students a calm place to practise everyday conversations and shows teachers how practice is going against agreed goals."
  },
  {
    q: "Does a student need a diagnosis to use it?",
    a: "No. Any student who finds everyday conversation hard or stressful can take part, including autistic students, students with ADHD, and students of determination. No diagnosis is needed or required to be shared."
  },
  {
    q: "Does Tyne Desk use AI?",
    a: "Yes. AI plays the patient practice partner and drafts an evidence-based summary of each session. A teacher always checks, edits and approves the summary and feedback before the student sees anything."
  },
  {
    q: "Does it watch students’ faces or read emotions?",
    a: "No. We never analyse faces, expressions or eye contact, and we never try to guess how a student feels. We look only at what was said and how the conversation flowed."
  },
  {
    q: "Do students have to use a camera?",
    a: "No. Students can take part by voice or by typing. Camera use is completely optional and only available if a school specifically chooses it."
  },
  {
    q: "How long is a practice session?",
    a: "About five minutes. Students see who they will talk to and what the goal is before starting, and they can repeat a scenario as often as they like at their own pace."
  },
  {
    q: "Who sees the results, and how long are recordings kept?",
    a: "The student’s teacher and the school’s inclusion team see the session review. Students see their own teacher-approved feedback, and parents can ask to see their child’s records. Recordings are deleted automatically after teacher review, and written progress summaries are removed whenever the school requests or a student leaves."
  },
  {
    q: "Can our school try Tyne Desk before committing?",
    a: "Yes. We offer a supported one-term pilot for a small group of students. Pilot pricing is agreed with each school — book a 20-minute demo to talk through what fits your setting."
  }
];
