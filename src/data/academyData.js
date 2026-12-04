(function () {
  const ACADEMY_TECHNIQUES = [
    {
      id: 'method_of_loci', name: 'Method of Loci (Memory Palace)', category: 'Spatial Mnemonics', evidence: 'strong',
      history: 'Attributed to the ancient Greek poet Simonides of Ceos (~500 BCE) and documented by Cicero and Quintilian for memorizing long speeches.',
      science: 'Exploits the brain’s evolutionarily conserved hippocampal place cells and spatial navigation circuitry to bind arbitrary items to vivid, ordered landmarks (Dresler et al., 2017).',
      steps: ['Choose a familiar space (your home or daily commute).', 'Define 10–20 ordered stations (loci) along a fixed path.', 'Convert each target item into a vivid, exaggerated, interactive image.', 'Place one image at each station so it physically interacts with the landmark.', 'Walk the path mentally to retrieve items in exact order.'],
      demo: { prompt: 'Place "Mitochondria = Powerhouse" at your Front Door', cue: 'Front Door', image: 'A glowing miniature nuclear power plant humming right on your welcome mat, shaking the door handle.' },
      beginnerEx: { q: 'You want to remember 5 grocery items (Milk, Apples, Bread, Eggs, Coffee) using 5 rooms. What makes the encoding strongest?', options: ['Writing the list twice in plain text', 'Imagining a giant milk waterfall pouring over your sofa', 'Repeating the words silently 3 times', 'Choosing an unfamiliar building you barely know'], answer: 1 },
      advancedEx: { q: 'When storing 30 ordered history dates in one palace, how do you prevent station interference?', options: ['Put all 30 dates at the front door', 'Use distinct, non-overlapping loci with active sensory interactions and unique spatial rooms per era', 'Avoid mental walkthroughs until exam day', 'Use monochrome text-only labels'], answer: 1 },
      applications: 'Presentations without notes, anatomy/medical lists, law statutes, competitive memory events.',
      refs: ['dresler_2017']
    },
    {
      id: 'roman_room', name: 'Roman Room Method', category: 'Spatial Mnemonics', evidence: 'strong',
      history: 'Used by Roman orators (described in Rhetorica ad Herennium) to store structured arguments inside distinct corners and objects of a single room.',
      science: 'Uses spatial chunking within a bounded mental room, allowing rapid random-access retrieval by scanning clockwise around furniture anchors.',
      steps: ['Visualize a single well-known room.', 'Select 8–12 fixed anchors clockwise (door, desk, lamp, window, bed, rug...).', 'Attach one concept or sub-topic to each anchor.', 'Scan clockwise or jump directly to any anchor to retrieve its concept.'],
      demo: { prompt: 'Store 4 stages of mitosis in your bedroom', cue: 'Bed → Desk → Window → Closet', image: 'Prophase pillows packing tight, Metaphase books lined down the desk center, Anaphase curtains pulled apart, Telophase closet doors pinching into two.' },
      beginnerEx: { q: 'How does the Roman Room differ most from a long Journey Method?', options: ['It uses a single room with clockwise furniture anchors for compact topic clusters', 'It cannot use visual imagery', 'It only works for numbers', 'It requires drawing on paper'], answer: 0 },
      advancedEx: { q: 'How can you scale the Roman Room method for an entire textbook?', options: ['Assign one themed room per chapter inside a multi-room building', 'Erase previous items every hour', 'Only memorize chapter titles', 'Avoid using corners'], answer: 0 },
      applications: 'Organizing speech sections, memorizing chapter summaries, quick-access study clusters.',
      refs: ['dresler_2017']
    },
    {
      id: 'journey_method', name: 'Journey Method', category: 'Spatial Mnemonics', evidence: 'strong',
      history: 'An outdoor expansion of the Method of Loci popularized by modern memory coaches and world champions for massive ordered sequences.',
      science: 'Combines episodic route memory with sequential forward chaining, reducing order confusion over 50–100+ items.',
      steps: ['Pick a real outdoor route (walk to school, park loop, commute).', 'Mark distinct, unmistakable stops every 10–20 meters.', 'Ensure the route never crosses back over itself confusingly.', 'Drop vivid action scenes at each stop as you mentally travel forward.'],
      demo: { prompt: 'Commute route encoding 3 planets', cue: 'Bus Stop → Coffee Shop → Bridge', image: 'Mercury thermometer melting at the bus stop, Venus glowing in a latte cup, Earth spinning like a bridge arch.' },
      beginnerEx: { q: 'Why should a Journey route avoid repeating identical-looking stops?', options: ['Similar stops cause interference and skipped items', 'Identical stops make the route too short', 'Outdoor routes cannot hold words', 'It slows down walking'], answer: 0 },
      advancedEx: { q: 'How can you retrieve item #15 quickly on a 25-stop journey?', options: ['Tag every 5th stop as a distinct milestone landmark (5, 10, 15, 20, 25)', 'Restart from stop 1 every time', 'Memorize without order', 'Skip imagery'], answer: 0 },
      applications: 'Long ordered timelines, 52-card decks, multi-step technical procedures.',
      refs: ['dresler_2017']
    },
    {
      id: 'major_system', name: 'Major System', category: 'Number Systems', evidence: 'moderate',
      history: 'Developed in the 17th century (Pierre Hérigone, Stanislaus Mink von Wennsshein) and refined into the phonetic digit-to-consonant code used globally today.',
      science: 'Translates low-meaning digits into phonetically constrained concrete nouns, leveraging concreteness and dual-coding effects.',
      steps: ['Learn the 10 digit-sound mappings: 0=S/Z, 1=T/D, 2=N, 3=M, 4=R, 5=L, 6=J/SH/CH, 7=K/G, 8=F/V, 9=P/B.', 'Vowels (A,E,I,O,U) and W,H,Y are free fillers.', 'Convert digit pairs into concrete words (e.g., 14 = TiRe, 32 = MooN, 95 = BaLL).', 'Link or place those images in a Memory Palace.'],
      demo: { prompt: 'Encode 32-14 using the Major System', cue: '3=M, 2=N → MooN | 1=T, 4=R → TiRe', image: 'A giant rubber TiRe rolling across the cratered surface of the MooN.' },
      beginnerEx: { q: 'In the standard Major System, what number does the word "MaN" (M + N) represent?', options: ['12', '32', '42', '35'], answer: 1 },
      advancedEx: { q: 'What 2-digit number is encoded by the word "CaKe" (hard C = K, K)?', options: ['77', '67', '71', '27'], answer: 0 },
      applications: 'Historical dates, phone numbers, constants (Pi), PINs, competitive number memory.',
      refs: ['dresler_2017']
    },
    {
      id: 'dominic_system', name: 'Dominic System', category: 'Number Systems', evidence: 'moderate',
      history: 'Created by 8-time World Memory Champion Dominic O’Brien in the 1990s.',
      science: 'Uses familiar people and signature actions (rich semantic and social memory networks) to compress 4-digit chunks into single memorable scenes.',
      steps: ['Map digits 0–9 to letters: 0=O, 1=A, 2=B, 3=C, 4=D, 5=E, 6=S, 7=G, 8=H, 9=N.', 'Convert each 2-digit pair into initials of a known person (e.g., 15 = AE = Albert Einstein).', 'Assign each person a signature action (e.g., writing on a chalkboard).', 'Combine two pairs into Person A doing Person B’s action to encode 4 digits.'],
      demo: { prompt: 'Encode 15-07 (AE + OG)', cue: '15=AE (Albert Einstein), 07=OG (action)', image: 'Albert Einstein performing your 07 signature action at station 1.' },
      beginnerEx: { q: 'In the Dominic System, which letter maps to the digit 6?', options: ['F', 'S', 'G', 'J'], answer: 1 },
      advancedEx: { q: 'How many digits does a single Person + Action scene encode in the Dominic System?', options: ['2 digits', '4 digits', '6 digits', '8 digits'], answer: 1 },
      applications: 'Rapid number memorization, dates, 4-digit codes, memory championships.',
      refs: ['dresler_2017']
    },
    {
      id: 'pao_system', name: 'Person–Action–Object (PAO) System', category: 'Number Systems', evidence: 'moderate',
      history: 'Evolved from the Dominic and Major systems into the staple 6-digit / 3-card compression system of modern memory athletes.',
      science: 'Exploits event-schema binding in episodic memory: the brain effortlessly remembers "Who did What to Whom" as one unified chunk.',
      steps: ['Create a list of 100 entries (00–99), each with a unique Person, Action, and Object.', 'Split a 6-digit number into three 2-digit chunks: XX-YY-ZZ.', 'Take Person(XX), Action(YY), and Object(ZZ) to form one bizarre scene.', 'Place the scene in a single Memory Palace locus.'],
      demo: { prompt: 'Encode 07-23-45', cue: '07=Chef, 23=Juggling, 45=Telescope', image: 'A Chef furiously juggling a brass Telescope on your kitchen island.' },
      beginnerEx: { q: 'How many digits are compressed into one PAO image (using 00–99)?', options: ['2 digits', '4 digits', '6 digits', '10 digits'], answer: 2 },
      advancedEx: { q: 'Why does PAO avoid repeating the same order confusion as raw item linking?', options: ['Each grammatical role (Person, Action, Object) unambiguously signals position 1, 2, and 3', 'It eliminates imagery', 'It only stores even numbers', 'It uses alphabetical sorting'], answer: 0 },
      applications: 'Speed Cards (3 cards per locus), 6-digit number blocks, credit/ID study drills.',
      refs: ['dresler_2017']
    },
    {
      id: 'ben_system', name: 'Ben System', category: 'Competitive Systems', evidence: 'preliminary',
      history: 'Designed by 3-time World Memory Champion Ben Pridmore to encode 3 digits (000–999) or 2 playing cards into a single image.',
      science: 'Maximizes chunking bandwidth by mapping phonetic Consonant-Vowel-Consonant triplets directly to a 1,000-image mental lexicon.',
      steps: ['Map first digit to initial consonant, second digit to vowel sound, third digit to final consonant.', 'Build a fixed dictionary of 1,000 concrete images (000–999).', 'For cards, map suit pairs + values to the same phonetic CVC framework.', 'Place 2–3 images per Memory Palace station for high-speed recall.'],
      demo: { prompt: 'CVC encoding example: 1-0-2', cue: '1=T, 0=oo, 2=N → TuNe / TooN', image: 'A cartoon character (TooN) blasting music on a locus.' },
      beginnerEx: { q: 'How many distinct base images make up the full 3-digit Ben System?', options: ['100', '500', '1,000', '52'], answer: 2 },
      advancedEx: { q: 'What is the primary trade-off of the Ben System compared to a 2-digit PAO?', options: ['Higher upfront creation/mastery effort in exchange for faster compression per locus', 'It cannot encode numbers', 'It uses no phonetic rules', 'It requires fewer images'], answer: 0 },
      applications: 'Elite competitive memory (Speed Numbers, Speed Cards, Binary).',
      refs: ['dresler_2017']
    },
    {
      id: 'shadow_system', name: 'Shadow System', category: 'Competitive Systems', evidence: 'preliminary',
      history: 'Pioneered by memory athlete Lance Tschirhart as a 2-card system that halves the 2,704-image deck load using a "shadow" cue.',
      science: 'Uses a binary contextual cue (e.g., light vs dark or two alternating image types) to distinguish suit parity without doubling the vocabulary.',
      steps: ['Group card pairs into 1,352 base phonetic images.', 'Attach a binary "shadow" attribute (e.g., whether the first card is red or black) to track which of the two pair-variants occurred.', 'Place pairs rapidly along a high-speed Memory Palace.'],
      demo: { prompt: 'Red-lead vs Black-lead pair cue', cue: 'Same base object + lighting/action cue', image: 'Normal bright object = red lead; shadowed/icy object = black lead.' },
      beginnerEx: { q: 'What problem does the Shadow System solve for 2-card memory athletes?', options: ['Cuts the 2,704 unique 2-card combinations in half (1,352 images) via a binary cue', 'Removes the need for a Memory Palace', 'Eliminates face cards', 'Replaces all numbers with rhymes'], answer: 0 },
      advancedEx: { q: 'When is adopting the Shadow System most sensible?', options: ['After mastering a 1-card PAO or Major System and aiming for sub-30-second Speed Cards', 'On your very first day of memory training', 'For memorizing poetry', 'For learning vocabulary'], answer: 0 },
      applications: 'Competitive Speed Cards and high-speed binary/card encoding.',
      refs: ['dresler_2017']
    },
    {
      id: 'number_rhyme', name: 'Number-Rhyme System', category: 'Peg Systems', evidence: 'moderate',
      history: 'A classic pedagogical peg system dating back centuries, ideal for beginners and children.',
      science: 'Uses phonological rhyming cues to make peg retrieval automatic, freeing working memory to focus on associative imagery.',
      steps: ['Memorize 1–10 rhymes: 1-Bun, 2-Shoe, 3-Tree, 4-Door, 5-Hive, 6-Sticks, 7-Heaven, 8-Gate, 9-Vine, 10-Hen.', 'Link item #1 vividly with a Bun, item #2 with a Shoe, etc.', 'Recall any numbered item directly by thinking of its rhyme peg.'],
      demo: { prompt: 'Item #3 = "Photosynthesis"', cue: '3 = Tree', image: 'A glowing green Tree catching golden sunbeams in solar-panel leaves.' },
      beginnerEx: { q: 'Using 1-Bun, 2-Shoe, 3-Tree, how would you remember that item #2 is "Copper"?', options: ['Imagine heavy shiny copper coins spilling out of a glowing Shoe', 'Repeat "2 copper" ten times', 'Put copper on a tree', 'Write 2-C on your hand'], answer: 0 },
      advancedEx: { q: 'What is a key advantage of Peg Systems over simple Link chaining?', options: ['Direct random access (you can recall item #7 immediately without walking through #1–#6)', 'They hold unlimited items without pegs', 'They need no imagery', 'They only work backwards'], answer: 0 },
      applications: 'Top-10 lists, numbered procedures, quick mental checklists.',
      refs: ['dunlosky_2013']
    },
    {
      id: 'number_shape', name: 'Number-Shape System', category: 'Peg Systems', evidence: 'moderate',
      history: 'A visual peg method pairing each digit’s physical silhouette with an everyday object.',
      science: 'Leverages visual similarity and the picture superiority effect so pegs are immediately recognizable without verbal translation.',
      steps: ['Learn shapes: 0-Ball, 1-Candle, 2-Swan, 3-Handcuffs, 4-Sailboat, 5-Hook, 6-Elephant Trunk, 7-Boomerang, 8-Snowman, 9-Balloon on string.', 'Picture each shape with vivid color, scale, and motion.', 'Interact each target item dynamically with its digit’s shape object and test random number recall.'],
      demo: { prompt: 'Item #2 = "Magnetism"', cue: '2 = Swan', image: 'A sleek white Swan with a giant red horseshoe magnet pulling paperclips from a pond.' },
      beginnerEx: { q: 'Which object naturally represents the digit 8 in the Number-Shape System?', options: ['Candle', 'Snowman / Hourglass', 'Sailboat', 'Hook'], answer: 1 },
      advancedEx: { q: 'How can you combine Number-Shape with Drawing Effect research?', options: ['Sketch quick 5-second visual doodles of the shape-item interaction to add motor encoding', 'Avoid drawing completely', 'Replace shapes with plain text', 'Memorize only odd numbers'], answer: 0 },
      applications: 'Visual learners, numbered rules, quick 10-item speech outlines.',
      refs: ['wammes_2016']
    },
    {
      id: 'peg_word', name: 'Peg Word System', category: 'Peg Systems', evidence: 'moderate',
      history: 'Formalized by memory educators in the 19th–20th centuries using rhyming, alphabetical, or Major-system concrete pegs.',
      science: 'Provides pre-learned, stable retrieval hooks (cues) that dramatically reduce retrieval failure during ordered recall.',
      steps: ['Pre-learn a numbered peg list (1–20 or 1–100 via Major System).', 'Bind each new fact to its peg through dynamic visual interaction.', 'Test yourself by calling out random numbers and retrieving their attached facts.'],
      demo: { prompt: 'Alphabet Peg: A=Apple, B=Bear', cue: 'B = Bear for "Boyle’s Law"', image: 'A Bear squeezing a balloon smaller as pressure rises.' },
      beginnerEx: { q: 'Why must peg words be concrete nouns rather than abstract words?', options: ['Concrete nouns generate vivid mental images that bind strongly to new items', 'Abstract words are too short', 'Concrete nouns always rhyme', 'Abstract words cannot be spelled'], answer: 0 },
      advancedEx: { q: 'How do you reuse a peg list without mixing up yesterday’s list and today’s?', options: ['Use distinct contexts/palaces or let temporary lists fade while moving permanent study facts to spaced repetition', 'Never reuse pegs ever again', 'Memorize without images', 'Only store 1 item per week'], answer: 0 },
      applications: 'Ordered exam lists, numbered laws/amendments, rapid presentation points.',
      refs: ['dunlosky_2013']
    },
    {
      id: 'link_method', name: 'Link Method', category: 'Associative Mnemonics', evidence: 'moderate',
      history: 'One of the oldest associative memory techniques, chaining items pairwise without requiring a pre-built palace.',
      science: 'Uses associative cuing where retrieving Item N automatically triggers the shared interactive image containing Item N+1.',
      steps: ['Take Item 1 and Item 2 and fuse them in an active, unusual visual interaction.', 'Now drop Item 1 and fuse Item 2 with Item 3.', 'Continue pairwise until the final item.', 'To recall, start at Item 1 and follow the visual chain.'],
      demo: { prompt: 'Link: Telescope → Lemon → Penguin', cue: 'Pairwise vivid links', image: 'A giant Lemon gets wedged into a Telescope lens, then squirts juice onto a tuxedoed Penguin.' },
      beginnerEx: { q: 'What is the main risk of a very long Link Method chain?', options: ['Forgetting one middle link can break the chain to subsequent items', 'It requires a Memory Palace', 'It only works for numbers', 'It takes hours to set up'], answer: 0 },
      advancedEx: { q: 'How can you make a 20-item Link chain resilient against breaks?', options: ['Anchor every 5th item to a Memory Palace locus or Peg', 'Make every image static and plain', 'Link all 20 items into one crowded pile', 'Skip reviewing the chain'], answer: 0 },
      applications: 'Quick shopping lists, impromptu errands, short unordered study lists.',
      refs: ['dresler_2017']
    },
    {
      id: 'story_method', name: 'Story Method', category: 'Associative Mnemonics', evidence: 'moderate',
      history: 'Rooted in oral storytelling traditions worldwide, where narratives preserved genealogies, navigation, and history across generations.',
      science: 'Narrative coherence activates causal and temporal schemas, making items far easier to reconstruct than isolated words.',
      steps: ['Convert each target item into a character, prop, or setting.', 'Weave them sequentially into a brief, dramatic, cause-and-effect mini-story.', 'Emphasize sensory details and emotional surprise.', 'Retell the story to extract every item in sequence.'],
      demo: { prompt: 'Words: Compass, Volcano, Violin, Key', cue: 'Causal mini-story', image: 'A spinning Compass led me up a rumbling Volcano where a Violinist unlocked a lava door with a golden Key.' },
      beginnerEx: { q: 'Why does a cause-and-effect story outperform a random sequence of static pictures?', options: ['Causal narrative flow provides logical retrieval cues from one event to the next', 'Stories require fewer words', 'Static pictures cannot be seen', 'Stories avoid visualization'], answer: 0 },
      advancedEx: { q: 'When is the Story Method especially effective in real-world study?', options: ['Memorizing biochemical pathways, historical sequences, or multi-step legal/engineering processes', 'Memorizing a 500-digit random binary string', 'Doing speed reaction tests', 'Sorting cards by color'], answer: 0 },
      applications: 'Biology pathways, historical timelines, vocabulary clusters, speeches.',
      refs: ['dewar_2012']
    },
    {
      id: 'chunking', name: 'Chunking', category: 'Cognitive Organization', evidence: 'strong',
      history: 'Formalized by George A. Miller (1956) in his landmark paper on working memory capacity limits ("The Magical Number Seven, Plus or Minus Two").',
      science: 'Working memory holds only ~4±1 independent slots (Cowan); grouping raw elements into meaningful units dramatically expands effective span.',
      steps: ['Scan raw information for patterns, prefixes, categories, or rhythms.', 'Group digits into 3–4 unit blocks (e.g., 1947-2026 instead of 19472026).', 'Group study facts into 3–5 conceptual themes.', 'Label each chunk with a clear summary title.'],
      demo: { prompt: 'Chunk "FBICIAIBMUSA"', cue: '12 letters → 4 meaningful chunks', image: 'FBI · CIA · IBM · USA (4 familiar chunks instead of 12 random letters).' },
      beginnerEx: { q: 'Why is "1776-1969-2026" easier to remember than "177619692026"?', options: ['Chunking compresses 12 digits into 3 meaningful year units within working memory capacity', 'Hyphens increase font size', 'It removes digits', 'It uses rhyming'], answer: 0 },
      advancedEx: { q: 'How do chess masters remember whole board positions in seconds?', options: ['They chunk piece constellations into familiar tactical and structural patterns stored in long-term memory', 'They have larger short-term digit spans', 'They memorize squares alphabetically', 'They ignore pawns'], answer: 0 },
      applications: 'Phone numbers, formulas, anatomy systems, code architecture, reading comprehension.',
      refs: ['melby_2016']
    },
    {
      id: 'keyword_mnemonics', name: 'Keyword Mnemonics', category: 'Verbal Mnemonics', evidence: 'moderate',
      history: 'Systematically tested by Richard Atkinson (1975) for second-language vocabulary acquisition.',
      science: 'Bridges an unfamiliar foreign or technical term to its meaning via a sound-alike acoustic mediator plus an interactive visual image.',
      steps: ['Find a familiar concrete word that sounds like part of the new term (the keyword).', 'Create a vivid mental scene linking the keyword to the true definition.', 'Test recall from the new term → keyword → meaning, then fade the crutch via spaced repetition.'],
      demo: { prompt: 'Spanish "pato" (duck)', cue: 'Sounds like "pot"', image: 'A yellow duck wearing a shiny steel cooking POT as a helmet.' },
      beginnerEx: { q: 'To remember that "hippocampus" comes from Greek for seahorse and aids memory, what is the best keyword image?', options: ['A hippo riding a seahorse across a university campus holding flashcards', 'Repeating "hippocampus" 20 times', 'Highlighting the word yellow', 'Ignoring the sound'], answer: 0 },
      advancedEx: { q: 'What is a documented limitation of Keyword Mnemonics noted by Dunlosky et al. (2013)?', options: ['They work well for concrete vocabulary pairs but can be less durable over long delays unless paired with spaced retrieval practice', 'They never work for foreign languages', 'They only work for math', 'They harm reading speed'], answer: 0 },
      applications: 'Foreign language vocabulary, medical/botanical terminology, pharmacology.',
      refs: ['dunlosky_2013']
    },
    {
      id: 'phonetic_association', name: 'Phonetic Association', category: 'Verbal Mnemonics', evidence: 'moderate',
      history: 'Used across linguistics, poetry, and mnemonic systems (including the Major System) to anchor unfamiliar sounds to familiar words.',
      science: 'Engages the phonological loop and lexical neighborhoods, transforming meaningless syllables into retrievable acoustic cues.',
      steps: ['Break an unfamiliar name or term into clear spoken syllables.', 'Match each syllable to a concrete sound-alike word.', 'Combine the images and rehearse aloud once to reinforce auditory traces.'],
      demo: { prompt: 'Remember "Avogadro" (6.022×10²³)', cue: 'Sounds like "Avocado"', image: 'A giant Avocado bursting open into a mole of tiny green atoms.' },
      beginnerEx: { q: 'Why does saying a phonetic association aloud help encoding?', options: ['It adds auditory and motor production traces alongside visual imagery', 'It erases visual memory', 'It shortens the word', 'It avoids meaning'], answer: 0 },
      advancedEx: { q: 'How should phonetic association be paired for technical exams?', options: ['Use phonetic cues for initial recall of hard terms, then connect them to deep semantic understanding', 'Rely only on puns without understanding the concept', 'Never test recall', 'Avoid syllables'], answer: 0 },
      applications: 'Scientific nomenclature, people’s names, geography, foreign pronunciation.',
      refs: ['bertsch_2007']
    },
    {
      id: 'name_face', name: 'Name–Face Association', category: 'Social Memory', evidence: 'moderate',
      history: 'A core discipline of both everyday social skill training and the World Memory Championships.',
      science: 'Overcomes the "Baker/baker paradox" (names are arbitrary labels while occupations have rich semantic links) by turning names into concrete visual features tied to a facial landmark.',
      steps: ['Listen attentively and repeat the person’s name immediately.', 'Pick one prominent, respectful facial feature (eyes, smile, eyebrows, glasses, hair).', 'Convert the name into a concrete image (e.g., "Rose" → red rose; "Mark" → highlighter mark).', 'Attach the name image directly to that facial feature and review after the conversation.'],
      demo: { prompt: 'Remember "Claire" with bright round glasses', cue: 'Claire = "Clear" glass', image: 'Sparkling crystal-CLEAR lenses shining like diamonds on her glasses.' },
      beginnerEx: { q: 'Why are people’s names harder to recall than their professions?', options: ['Names are arbitrary phonetic labels with few semantic connections unless you actively visualize them', 'Professions are always shorter words', 'Faces cannot be remembered', 'Names are spoken quieter'], answer: 0 },
      advancedEx: { q: 'What is the best time to perform your first active recall of a new acquaintance’s name?', options: ['Within the first minute of meeting and again when saying goodbye', 'Two weeks later only', 'Never repeat it', 'Only write it without looking at their face'], answer: 0 },
      applications: 'Networking, teaching, healthcare, client relationships, competitive Names & Faces.',
      refs: ['dresler_2017']
    },
    {
      id: 'acronyms_acrostics', name: 'Acronyms and Acrostics', category: 'Verbal Mnemonics', evidence: 'moderate',
      history: 'Used for centuries in music (Every Good Boy Does Fine), anatomy, and science (ROYGBIV, HOMES).',
      science: 'Acts as a compact first-letter retrieval cue that constrains search space and confirms whether every element of a set has been recalled (generation effect).',
      steps: ['List the exact items you need to recall.', 'Extract the first letter of each item.', 'Form either a pronounceable word (acronym) or a vivid memorable sentence (acrostic).', 'Practise expanding every letter back to the full concept without peeking.'],
      demo: { prompt: 'Great Lakes: Huron, Ontario, Michigan, Erie, Superior', cue: 'H-O-M-E-S', image: 'Five cozy HOMES floating on five massive blue lakes.' },
      beginnerEx: { q: 'What is the difference between an acronym and an acrostic?', options: ['An acronym forms a word from initials (HOMES); an acrostic forms a memorable sentence', 'An acronym is only for numbers', 'An acrostic cannot keep order', 'There is no difference'], answer: 0 },
      advancedEx: { q: 'Why do students sometimes remember an acronym yet still miss exam points?', options: ['They memorized the initials without practising active retrieval of what each letter stands for', 'Acronyms are too short', 'Acronyms destroy order', 'Letters cannot cue words'], answer: 0 },
      applications: 'Medical checklists, music theory, taxonomy, exam frameworks.',
      refs: ['bertsch_2007', 'dunlosky_2013']
    },
    {
      id: 'visualisation', name: 'Visualisation & Dual Coding', category: 'Imagery & Encoding', evidence: 'strong',
      history: 'Grounded in Allan Paivio’s Dual Coding Theory (1971) and modern cognitive multimedia research.',
      science: 'Encoding information through both verbal and visuospatial channels creates two independent retrieval routes, markedly boosting recall (Wammes et al., 2016).',
      steps: ['Read a concept and identify its core actors, forces, or structure.', 'Translate abstract relationships into a concrete mental picture or quick sketch.', 'Add motion, color, scale, and interaction (not static clip-art).', 'Reconstruct the verbal explanation directly from your mental image.'],
      demo: { prompt: 'Visualize Ohm’s Law (V = I × R)', cue: 'Water pipe analogy', image: 'Voltage = water pressure pushing, Current (I) = flow speed, Resistance (R) = a narrow pinch in the pipe.' },
      beginnerEx: { q: 'Why does Dual Coding improve memory over verbal-only study?', options: ['It builds both verbal and visual memory traces, providing two pathways for retrieval', 'It eliminates the need to read', 'It halves study time automatically', 'It only works for art majors'], answer: 0 },
      advancedEx: { q: 'How does the Drawing Effect (Wammes et al., 2016) extend pure mental visualization?', options: ['Sketching integrates semantic elaboration, visual imagery, motor action, and an external pictorial cue', 'Drawing only helps professional artists', 'Writing text beats drawing in free recall', 'Drawing removes semantic processing'], answer: 0 },
      applications: 'Physics/engineering diagrams, anatomy, reading comprehension, memory palaces.',
      refs: ['wammes_2016']
    },
    {
      id: 'semantic_encoding', name: 'Semantic Encoding & Elaboration', category: 'Deep Processing', evidence: 'strong',
      history: 'Established by Craik & Lockhart’s Levels of Processing framework (1972) and expanded through modern retrieval and self-explanation research.',
      science: 'Processing material for meaning, causal links, and personal connections activates rich associative networks, producing far stronger long-term retention than shallow rote repetition.',
      steps: ['Ask "Why is this true?" and "How does this connect to what I already know?"', 'Explain the idea in your own simple words (Feynman style).', 'Generate a concrete real-world example and a counter-example.', 'Test yourself after a delay using spaced repetition.'],
      demo: { prompt: 'Deeply encode "Spaced Repetition"', cue: 'Why + Example', image: 'Connects to forgetting curves: retrieving right before forgetting forces stronger synaptic reconsolidation than cramming.' },
      beginnerEx: { q: 'Which study action produces the deepest semantic encoding?', options: ['Explaining why a concept works and linking it to an everyday example', 'Counting how many vowels are in the term', 'Copying the sentence word-for-word in neat handwriting', 'Reading the same paragraph 4 times rapidly'], answer: 0 },
      advancedEx: { q: 'How do you combine Semantic Encoding with Spaced Repetition?', options: ['Understand and elaborate the concept first, then convert key mechanisms into atomic active-recall flashcards scheduled by FSRS', 'Skip understanding and memorize raw sentences', 'Review cards only once', 'Avoid asking "why" questions'], answer: 0 },
      applications: 'Deep academic mastery, engineering/STEM, lifelong reading, professional expertise.',
      refs: ['dunlosky_2013', 'roediger_2006', 'cepeda_2006']
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { ACADEMY_TECHNIQUES };
  if (typeof window !== 'undefined') { window.AirBrain = window.AirBrain || {}; window.AirBrain.ACADEMY_TECHNIQUES = ACADEMY_TECHNIQUES; }
})();
