(function () {
  const STUDY_TOOLS = [
    { id: 'srs_fsrs', name: 'Spaced Repetition (FSRS)', evidence: 'strong', desc: 'Schedule flashcards with an FSRS-4.5 stability/difficulty algorithm for optimal long-term retention.', interactive: 'flashcards' },
    { id: 'leitner', name: 'Leitner Flashcard System', evidence: 'strong', desc: 'Sort cards across 6 confidence boxes (1, 2, 4, 7, 14, 30 days) based on recall accuracy.', interactive: 'leitner' },
    { id: 'active_recall', name: 'Active Recall Tester', evidence: 'strong', desc: 'Hide your study notes and test yourself with auto-generated cloze and Q&A prompts.', interactive: 'recall' },
    { id: 'blurting', name: 'Blurting Method', evidence: 'strong', desc: 'Write everything you remember on a blank sheet under a timer, then compare against your notes to highlight gaps.', interactive: 'blurting' },
    { id: 'feynman', name: 'Feynman Technique', evidence: 'moderate', desc: 'Explain a concept in plain 12-year-old language, flag jargon/gaps, and refine until crystal clear.', interactive: 'feynman' },
    { id: 'sq3r', name: 'SQ3R Reading Workflow', evidence: 'moderate', desc: 'Survey, Question, Read, Recite, Review — structured active textbook reading.', interactive: 'guided', steps: ['Survey headings, figures & summary', 'Turn headings into Questions', 'Read actively to answer questions', 'Recite main ideas from memory', 'Review key gaps after 24h'] },
    { id: 'pq4r', name: 'PQ4R Deep Study', evidence: 'moderate', desc: 'Preview, Question, Read, Reflect, Recite, Review — adds deep reflection to SQ3R.', interactive: 'guided', steps: ['Preview chapter structure', 'Formulate Questions', 'Read carefully', 'Reflect with examples & analogies', 'Recite without looking', 'Review over spaced intervals'] },
    { id: 'successive_relearning', name: 'Successive Relearning', evidence: 'strong', desc: 'Combine active recall to a criterion (3 correct recalls) with spaced relearning sessions.', interactive: 'flashcards' },
    { id: 'interleaving', name: 'Interleaving Mixer', evidence: 'moderate', desc: 'Shuffle questions across multiple decks/topics to strengthen discrimination (best for math & visual categories; Brunmair & Richter, 2019).', interactive: 'interleaving' },
    { id: 'dual_coding', name: 'Dual Coding Studio', evidence: 'strong', desc: 'Pair concise verbal notes with a quick visual sketch on an integrated drawing pad.', interactive: 'drawing' },
    { id: 'concept_mapping', name: 'Concept Mapping', evidence: 'moderate', desc: 'Build linked node-and-relationship maps to visualize how ideas connect hierarchically.', interactive: 'concept_map' },
    { id: 'self_explanation', name: 'Self-Explanation Prompts', evidence: 'moderate', desc: 'Explain each step of a worked example or concept in your own words as you study.', interactive: 'guided', steps: ['Paste or pick a concept/problem step', 'Ask: What rule or principle justifies this step?', 'Ask: How does this connect to earlier knowledge?', 'Log your self-explanation'] },
    { id: 'elaborative_interrogation', name: 'Elaborative Interrogation', evidence: 'moderate', desc: 'Generate "Why is this fact true?" explanations to deepen semantic integration.', interactive: 'guided', steps: ['State the target fact clearly', 'Ask: Why would this be true rather than the opposite?', 'Write a causal mechanism', 'Verify against your source notes'] },
    { id: 'generation_effect', name: 'Generation Effect Drills', evidence: 'strong', desc: 'Auto-mask key letters/words from your notes so your brain actively generates answers (Bertsch et al., 2007).', interactive: 'generation' },
    { id: 'drawing_effect', name: 'Drawing Effect Sketchpad', evidence: 'strong', desc: 'Sketch concepts in 30 seconds to engage visual, semantic, and motor traces (Wammes et al., 2016).', interactive: 'drawing' },
    { id: 'practice_testing', name: 'Practice Testing Generator', evidence: 'strong', desc: 'Turn your notes and decks into timed low-stakes practice quizzes with instant feedback.', interactive: 'quiz' },
    { id: 'cumulative_revision', name: 'Cumulative Revision Planner', evidence: 'strong', desc: 'Mix newly learned items with older mastered decks so earlier chapters never decay.', interactive: 'interleaving' },
    { id: 'error_analysis', name: 'Error Analysis Log', evidence: 'moderate', desc: 'Categorize mistakes (conceptual gap, careless slip, retrieval lapse, misread) to fix root causes.', interactive: 'error_log' },
    { id: 'delayed_recall', name: 'Delayed Recall Timer', evidence: 'strong', desc: 'Memorize a target set, take a 5–10 min wakeful rest or distractor break, then test true retention.', interactive: 'delayed' }
  ];

  const TRAINING_PROGRAMMES = [
    { id: 'mem_7', name: '7-Day Memory Challenge', days: 7, focus: 'Memory foundations & mnemonics', categories: ['Working Memory', 'Verbal and Auditory Memory', 'Visual Memory and Observation'], gameIds: [4, 15, 29, 30, 32, 13, 39] },
    { id: 'conc_21', name: '21-Day Concentration Challenge', days: 21, focus: 'Sustained focus & distraction resistance', categories: ['Attention and Concentration', 'Processing Speed'], gameIds: [41, 42, 43, 44, 46, 47, 48, 49, 52] },
    { id: 'brain_30', name: '30-Day Brain Training', days: 30, focus: 'Balanced all-domain cognitive routine', categories: ['Working Memory', 'Visual Memory and Observation', 'Attention and Concentration', 'Processing Speed', 'Logical Reasoning and Executive Function'], gameIds: [1, 15, 29, 41, 53, 61, 66, 94] },
    { id: 'mem_90', name: '90-Day Memory Development', days: 90, focus: 'Deep mnemonic mastery & spaced recall', categories: ['Working Memory', 'Visual Memory and Observation', 'Verbal and Auditory Memory', 'Competitive Memory Training'], gameIds: [2, 13, 16, 30, 36, 39, 80, 83, 85, 89] },
    { id: 'athlete', name: 'Memory Athlete Programme', days: 60, focus: 'Speed Cards, Numbers, Binary, PAO & Palaces', categories: ['Competitive Memory Training'], gameIds: [79, 80, 81, 82, 83, 84, 85, 86, 87, 89, 90] },
    { id: 'exam_prep', name: 'Exam Preparation Programme', days: 30, focus: 'Active recall, verbal retention & reasoning', categories: ['Verbal and Auditory Memory', 'Logical Reasoning and Executive Function', 'Attention and Concentration'], gameIds: [30, 34, 35, 39, 40, 46, 67, 77, 98] },
    { id: 'observation', name: 'Observation Mastery Programme', days: 21, focus: 'Visual detail, scene recall & change detection', categories: ['Visual Memory and Observation', 'Attention and Concentration'], gameIds: [13, 14, 20, 21, 22, 24, 26, 27, 45, 51] },
    { id: 'wm_prog', name: 'Working Memory Programme', days: 28, focus: 'Updating, complex spans & mental manipulation', categories: ['Working Memory'], gameIds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] },
    { id: 'learning_eff', name: 'Learning Efficiency Programme', days: 30, focus: 'Real-world study tools + associative recall', categories: ['Verbal and Auditory Memory', 'Creativity and Language'], gameIds: [30, 31, 35, 39, 94, 98, 99, 100] },
    { id: 'healthy_ageing', name: 'Healthy Cognitive Ageing Programme', days: 90, focus: 'ACTIVE-inspired reasoning, speed & daily engagement', categories: ['Processing Speed', 'Logical Reasoning and Executive Function', 'Visual Memory and Observation'], gameIds: [53, 55, 56, 57, 61, 66, 67, 68, 15, 20] }
  ];

  const PREBUILT_PALACES = [
    {
      id: 'palace_home', title: 'Modern Family House', subject: 'Everyday / Starter', env: 'house',
      stations: [
        { id: 's1', name: 'Front Porch', x: 14, y: 78, item: 'Mitochondria', cue: 'Glowing power generator on welcome mat', note: 'Produces ATP cellular energy' },
        { id: 's2', name: 'Living Room Sofa', x: 35, y: 65, item: 'Ribosome', cue: 'Tiny 3D printer knitting protein chains on cushions', note: 'Synthesizes proteins from mRNA' },
        { id: 's3', name: 'Kitchen Island', x: 58, y: 55, item: 'Golgi Apparatus', cue: 'Post office sorting & shipping parcels', note: 'Packages and modifies proteins' },
        { id: 's4', name: 'Dining Table', x: 75, y: 72, item: 'Lysosome', cue: 'Mini recycling shredder breaking down waste', note: 'Digestive enzymes recycle cellular debris' },
        { id: 's5', name: 'Master Bedroom', x: 45, y: 24, item: 'Nucleus', cue: 'Locked vault holding glowing DNA blueprints', note: 'Stores genetic material and directs activity' }
      ]
    },
    {
      id: 'palace_library', title: 'Grand University Library', subject: 'History & Literature', env: 'library',
      stations: [
        { id: 'l1', name: 'Stone Steps', x: 15, y: 80, item: '1440 Printing Press', cue: 'Heavy iron Gutenberg press stamping sparks', note: 'Movable type revolution in Europe' },
        { id: 'l2', name: 'Check-In Desk', x: 38, y: 68, item: '1687 Principia', cue: 'Apple dropping onto an open ledger', note: 'Newton publishes laws of motion & gravity' },
        { id: 'l3', name: 'Reading Rotunda', x: 55, y: 40, item: '1859 Origin of Species', cue: 'Finches perched around the dome chandelier', note: 'Darwin publishes natural selection' },
        { id: 'l4', name: 'Rare Books Vault', x: 82, y: 30, item: '1953 DNA Double Helix', cue: 'Twisted spiral staircase made of glowing rungs', note: 'Structure of DNA elucidated' }
      ]
    },
    { id: 'palace_school', title: 'Campus School Hallway', subject: 'Science & Exams', env: 'school',
      stations: [
        { id: 'sc1', name: 'Main Gate', x: 12, y: 75, item: 'Hydrogen (1)', cue: 'Floating blimp tethered to the gate', note: 'Lightest element, atomic number 1' },
        { id: 'sc2', name: 'Locker Row', x: 36, y: 55, item: 'Helium (2)', cue: 'Squeaky balloon bursting out of locker #2', note: 'Inert noble gas' },
        { id: 'sc3', name: 'Science Lab', x: 64, y: 42, item: 'Lithium (3)', cue: 'Glowing rechargeable battery fizzing in water', note: 'Alkali metal used in batteries' },
        { id: 'sc4', name: 'Auditorium Stage', x: 84, y: 70, item: 'Carbon (6)', cue: 'Giant sparkling diamond & pencil on stage', note: 'Backbone of organic chemistry' }
      ]
    },
    {
      id: 'palace_office', title: 'Creative Studio Office', subject: 'Work & Presentations', env: 'office',
      stations: [
        { id: 'o1', name: 'Reception Desk', x: 18, y: 76, item: 'Opening Hook', cue: 'Golden fishing hook catching a headline', note: 'Start talk with a concrete question' },
        { id: 'o2', name: 'Whiteboard Wall', x: 46, y: 35, item: 'Core Problem', cue: 'Red tangle of cables untangling cleanly', note: 'Define the user pain point' },
        { id: 'o3', name: 'Conference Table', x: 74, y: 58, item: 'Key Evidence', cue: 'Rising 3D bar chart built from glass blocks', note: 'Present verified outcomes' }
      ]
    },
    {
      id: 'palace_garden', title: 'Botanical Courtyard Garden', subject: 'Languages & Biology', env: 'garden',
      stations: [
        { id: 'g1', name: 'Stone Fountain', x: 25, y: 65, item: 'Aqua / Water', cue: 'Sparkling fountain spelling AQUA in spray', note: 'Latin root for water' },
        { id: 'g2', name: 'Rose Pergola', x: 52, y: 30, item: 'Photosynthesis', cue: 'Solar panels growing like green petals', note: 'CO2 + H2O + light → glucose + O2' },
        { id: 'g3', name: 'Koi Pond Bridge', x: 80, y: 68, item: 'Osmosis', cue: 'Water gliding across a bamboo screen', note: 'Solvent movement across semipermeable membrane' }
      ]
    },
    {
      id: 'palace_street', title: 'Downtown City Street', subject: 'Competitive Numbers & Cards', env: 'street',
      stations: [
        { id: 'st1', name: 'Corner Bakery', x: 15, y: 72, item: 'Station 01', cue: 'Warm croissants in display window', note: 'Ready for your first PAO scene' },
        { id: 'st2', name: 'Clock Tower', x: 42, y: 28, item: 'Station 02', cue: 'Giant bronze clock hands chiming', note: 'Ready for second PAO scene' },
        { id: 'st3', name: 'Bookshop Awning', x: 68, y: 54, item: 'Station 03', cue: 'Striped canopy over sidewalk crates', note: 'Ready for third PAO scene' },
        { id: 'st4', name: 'Subway Entrance', x: 86, y: 78, item: 'Station 04', cue: 'Glowing green globe lamp by stairs', note: 'Ready for fourth PAO scene' }
      ]
    }
  ];

  const REAL_WORLD_EXERCISES = [
    { id: 'rw_reverse_day', name: 'Reverse Day Recall', duration: 5, domain: 'Episodic Memory', instructions: 'Before bed, mentally replay your entire day in reverse chronological order—from now back to waking up—noting 3 sensory details per anchor.' },
    { id: 'rw_room_obs', name: 'Room Observation (Live Kim’s Game)', duration: 5, domain: 'Visual Observation', instructions: 'Study a café, desk, or room for 60 seconds. Close your eyes and list 15 objects, their colors, and their exact relative positions, then verify.' },
    { id: 'rw_conversation', name: 'Conversation Recall', duration: 5, domain: 'Verbal Memory', instructions: 'After a meaningful conversation, jot down 3 key ideas, 1 name or detail, and 1 open question from memory before checking messages.' },
    { id: 'rw_route', name: 'Route Reconstruction', duration: 10, domain: 'Spatial Memory', instructions: 'Navigate a familiar neighborhood without GPS (safely) or sketch a map of a route you walked today from memory, marking landmarks and turns.' },
    { id: 'rw_mental_map', name: 'Mental Mapping', duration: 10, domain: 'Spatial Navigation', instructions: 'Mentally trace the layout of a building or city district you know, estimating compass directions between 5 landmarks, then check on a map.' },
    { id: 'rw_poetry', name: 'Poetry Memorisation', duration: 10, domain: 'Verbal & Rhythm', instructions: 'Memorize one 4-line stanza using vivid imagery and rhythmic recitation aloud, then recall it again 24 hours later.' },
    { id: 'rw_book', name: 'Book Chapter Recall', duration: 10, domain: 'Active Recall', instructions: 'After reading a chapter or article, close the book and write a 5-bullet summary from memory before checking back for missed ideas.' },
    { id: 'rw_calc', name: 'Mental Calculation in Daily Life', duration: 5, domain: 'Working Memory', instructions: 'Compute grocery totals, tip percentages, or time intervals mentally before confirming on your phone calculator.' },
    { id: 'rw_language', name: 'Learning a New Language', duration: 15, domain: 'Neuroplasticity & Verbal', instructions: 'Learn 5 new words in context using Keyword Mnemonics + spoken sentences, and schedule them into AirBrain’s FSRS flashcards.' },
    { id: 'rw_music', name: 'Learning Musical Patterns', duration: 15, domain: 'Auditory & Motor', instructions: 'Clap, hum, or play a new 4-bar rhythmic or melodic phrase by ear, breaking it into chunks before linking it smoothly.' },
    { id: 'rw_mindfulness', name: 'Mindfulness Breath Anchor', duration: 10, domain: 'Attention Regulation', instructions: 'Sit comfortably, focus gently on the sensation of breathing, and whenever the mind wanders, notice it without judgment and return (Tang et al., 2015).' },
    { id: 'rw_wakeful_rest', name: 'Wakeful Rest Consolidation', duration: 10, domain: 'Memory Consolidation', instructions: 'Immediately after learning new material, sit quietly with eyes closed for 10 minutes—no phone, no music—to aid trace consolidation (Dewar et al., 2012).' },
    { id: 'rw_focused_reading', name: 'Focused Deep Reading', duration: 20, domain: 'Sustained Attention', instructions: 'Read one long-form article or book section with notifications off for 20 uninterrupted minutes, followed by a 2-minute recall blurt.' }
  ];

  const BASELINE_DOMAINS = [
    { id: 'working_memory', label: 'Working Memory', gameIdA: 4, gameIdB: 5, desc: 'Digit span manipulation' },
    { id: 'visual_memory', label: 'Visual Memory', gameIdA: 15, gameIdB: 23, desc: 'Matrix & pattern recall' },
    { id: 'verbal_memory', label: 'Verbal Memory', gameIdA: 29, gameIdB: 32, desc: 'Word list recall' },
    { id: 'spatial_memory', label: 'Spatial Memory', gameIdA: 16, gameIdB: 20, desc: 'Corsi / spatial locations' },
    { id: 'attention', label: 'Attention', gameIdA: 41, gameIdB: 42, desc: 'Stroop / Flanker control' },
    { id: 'processing_speed', label: 'Processing Speed', gameIdA: 53, gameIdB: 55, desc: 'Reaction & rapid matching' },
    { id: 'reasoning', label: 'Reasoning', gameIdA: 68, gameIdB: 66, desc: 'Series & matrix inference' },
    { id: 'cognitive_flexibility', label: 'Cognitive Flexibility', gameIdA: 52, gameIdB: 70, desc: 'Task & rule switching' }
  ];

  const ACHIEVEMENTS = [
    { id: 'first_session', title: 'First Spark', desc: 'Complete your first cognitive training session', xp: 50, icon: '⚡' },
    { id: 'five_domains', title: 'Well-Rounded Mind', desc: 'Practise games across 5 different cognitive categories', xp: 150, icon: '🧭' },
    { id: 'palace_architect', title: 'Palace Architect', desc: 'Create or customize a Memory Palace and complete a recall test', xp: 120, icon: '🏛️' },
    { id: 'fsrs_scholar', title: 'Spaced Scholar', desc: 'Review 5 flashcards using the FSRS scheduler', xp: 100, icon: '🗂️' },
    { id: 'academy_initiate', title: 'Mnemonic Initiate', desc: 'Complete 3 Memory Academy technique exercises', xp: 120, icon: '🎓' },
    { id: 'real_world_hero', title: 'Beyond the Screen', desc: 'Log a Real-World Brain Exercise reflection', xp: 80, icon: '🌿' },
    { id: 'baseline_done', title: 'Know Your Baseline', desc: 'Complete the 8-domain informal cognitive baseline', xp: 150, icon: '📊' },
    { id: 'streak_3', title: 'Steady Rhythm', desc: 'Maintain a 3-day mindful practice streak', xp: 100, icon: '🔥' }
  ];

  const UNLOCKABLE_THEMES = [
    { id: 'light', name: 'Daylight Clean', minLevel: 1, accent: '#2563eb' },
    { id: 'dark', name: 'Obsidian Focus', minLevel: 1, accent: '#38bdf8' },
    { id: 'ocean', name: 'Deep Ocean', minLevel: 2, accent: '#0ea5e9' },
    { id: 'forest', name: 'Botanical Calm', minLevel: 3, accent: '#10b981' },
    { id: 'amber', name: 'Warm Parchment', minLevel: 4, accent: '#d97706' }
  ];

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { STUDY_TOOLS, TRAINING_PROGRAMMES, PREBUILT_PALACES, REAL_WORLD_EXERCISES, BASELINE_DOMAINS, ACHIEVEMENTS, UNLOCKABLE_THEMES };
  }
  if (typeof window !== 'undefined') {
    window.AirBrain = window.AirBrain || {};
    Object.assign(window.AirBrain, { STUDY_TOOLS, TRAINING_PROGRAMMES, PREBUILT_PALACES, REAL_WORLD_EXERCISES, BASELINE_DOMAINS, ACHIEVEMENTS, UNLOCKABLE_THEMES });
  }
})();
