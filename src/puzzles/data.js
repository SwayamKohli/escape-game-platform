const puzzles = [
  null, // 1-indexed

  {
    id: 1,
    title: "Room Hunt: The Circuit of Knowledge",
    type: "riddle",
    description: "A poetic clue leading you to the teacher’s podium.",
    location: "Room 202 Podium",
    unlockCode: "K3YV1",
    hint: "Look under the podium in Room 202",
    hintCost: 40,
    content: "<p><em>\"After 200, the first even door,<br>step inside to search once more.<br>Where every lesson finds its ground,<br>and voices of wisdom echo around.<br>The place where knowledge takes a stand,<br>look beneath it — the code’s at hand.\"</em></p>"
  },

  {
    id: 2,
    title: "Logic Circuit Challenge",
    type: "puzzle",
    description: "Simulate a logic circuit to reveal the keyword.",
    unlockCode: "P",
    hint: "Evaluate the logic: (A AND B) OR (NOT C). Use 1→P, 0→Q",
    hintCost: 50,
    content: "<p>Inputs: A=1, B=1, C=0<br>Circuit: Output = (A AND B) OR (NOT C)<br>Convert the output to a letter: 1 → P, 0 → Q.</p>"
  },

  {
    id: 3,
    title: "Room Hunt: The Light that Guides",
    type: "riddle",
    description: "A clue pointing you to the projector.",
    location: "Room 202 Projector",
    unlockCode: "L1GHT",
    hint: "Look near the projector in Room 202",
    hintCost: 40,
    content: "<p><em>\"Not on the floor, but raised on high,<br>where beams of light cut through the sky.<br>Seek where shadows turn to show,<br>the code awaits where bright rays glow.\"</em></p>"
  },

  {
    id: 4,
    title: "Recursion Puzzle",
    type: "puzzle",
    description: "Use recursion to compute a series and decode the keyword.",
    unlockCode: "O",
    hint: "Apply F(n) = n + F(n-1) step by step until you reach F(5)",
    hintCost: 50,
    content: "<p>Define F(n) = n + F(n-1), with F(1) = 1.<br>Compute F(5).<br>Convert the result into a letter using A1Z26.<br><br>F(5) = 15 → O</p>"
  },

  {
    id: 5,
    title: "Room Hunt: The Annex Product",
    type: "riddle",
    description: "A riddle to locate the annex room with the hidden QR code.",
    location: "Room 203A",
    unlockCode: "N3XUS",
    hint: "Multiply 29 and 7. What room number? Add 'A' for Annex",
    hintCost: 40,
    content: "<p><em>\"Between 200 and 210 I stand:<br>the product of 29 and 7, that’s my brand.<br>Add the first letter of the Annex wing,<br>and you’ll find the door where clues take wing.\"</em></p>"
  },

  {
    id: 6,
    title: "Graph Theory BFS",
    type: "puzzle",
    description: "Perform a BFS traversal to find the correct room number.",
    unlockCode: "203A",
    hint: "Start at 201. Visit neighbors level by level. What's the 3rd node?",
    hintCost: 50,
    content: "<p>Graph Nodes: {201,202,203,204} connected linearly.<br>Start at 201. Perform BFS until you reach the 3rd node visited.<br>Visited order = 201, 202, 203, 204 → Answer = 203.<br>Annex Wing adds 'A'. Final code = 203A.</p>"
  },

  {
    id: 7,
    title: "The Thirsty Spot",
    type: "riddle",
    description: "A riddle pointing to the refreshment spot with the QR code.",
    location: "Water Point",
    unlockCode: "HYDRO",
    hint: "Look near the water cooler or drinking fountain",
    hintCost: 40,
    content: "<p><em>\"I quench your thirst on a sunny day,<br>with taps and streams I wash heat away.<br>Find me near where bottles meet,<br>and scan the code beneath my seat.\"</em></p>"
  },

  {
    id: 8,
    title: "Logic Gate Puzzle",
    type: "puzzle",
    description: "Evaluate a logic circuit to reveal the water point code.",
    unlockCode: "T",
    hint: "Evaluate step-by-step: A AND B, then NOT C, then OR",
    hintCost: 50,
    content: "<p>Expression: (A AND B) OR (¬C)<br>Inputs: A=1, B=0, C=0<br>Step 1: A AND B = 0<br>Step 2: ¬C = 1<br>Step 3: Expression = 0 OR 1 = 1<br>Result → T</p>"
  },

  {
    id: 9,
    title: "The Crimson Sentinel",
    type: "riddle",
    description: "Round, red, and always ready for fire. Not a clock, not a wheel, but it waits by the IT halls with quiet patience. Your code rests with it.",
    location: "Near IT Dept (fire hose)",
    unlockCode: "F1R3B0X",
    hint: "Look for a red fire extinguisher in the IT area",
    hintCost: 40,
    content: "<p>Round, red, and always ready for fire.<br>Not a clock, not a wheel, but it waits by the IT halls with quiet patience.<br>Your code rests with it.</p>"
  },

  {
    id: 10,
    title: "Char Shift Hack",
    type: "puzzle",
    description: "Use the underlying ASCII values of letters, apply arithmetic, and convert to binary to find the unlock code.",
    unlockCode: "1000000",
    hint: "Find ASCII of 'A' and 'B'. Use: 2×(A) - (B). Convert result to binary",
    hintCost: 50,
    content: "<p>String: \"AB\"</p><p>Step 1: Consider each letter’s ASCII value.</p><p>Step 2: Multiply the first letter's ASCII value by 2, then subtract the second letter's ASCII value.</p><p>Step 3: Convert the result to binary — it may be your unlock code.</p><p>Compute carefully to unlock.</p>"
  },

  {
    id: 11,
    title: "The Leafy Guardians",
    type: "riddle",
    description: "The plants guard colors; arrange them by height to reveal the code.",
    location: "Plant IT Dept",
    unlockCode: "G30M3T",
    hint: "Arrange pots by height: 3rd, 1st, 4th, 2nd",
    hintCost: 40,
    content: "<p>The plants guard colors; arrange them by height to reveal the code.</p>"
  },

  {
    id: 12,
    title: "Array Access",
    type: "puzzle",
    description: "Compute memory address of array element.",
    unlockCode: "1080",
    hint: "Use formula: Address = Base + (index × size of element)",
    hintCost: 50,
    content: "<p>An integer array starts at memory address 1000.<br>Each integer takes 4 bytes.<br>What is the address of arr[20]?</p>"
  },

  {
    id: 13,
    title: "The Wall of Whispers",
    type: "riddle",
    description: "Silent messengers on the wall — your clue hides where notices call.",
    location: "E3 IT Board",
    unlockCode: "N0T1CE",
    hint: "Look on the notice board in E3 IT",
    hintCost: 40,
    content: "<p>Silent messengers on the wall — your clue hides where notices call.</p>"
  },

  {
    id: 14,
    title: "Recursive Sum Function",
    type: "puzzle",
    description: "Evaluate a divide-and-conquer recurrence.",
    unlockCode: "42",
    hint: "Use the recurrence: f(n) = n + f(n/2) for even n, f(n) = n + f(n-1) for odd n",
    hintCost: 50,
    content: "<p>Define function f(n):</p><pre>if n = 1 → return 1\nif n is even → return n + f(n/2)\nif n is odd  → return n + f(n-1)</pre><p>Task: Compute f(20). Enter the result as the unlock code.</p>"
  },

  {
    id: 15,
    title: "The Podium’s Hidden Math",
    type: "riddle",
    description: "Where speeches rise, numbers hide. Take the pair (21) and the loner (2). Square them both, then let them bow together. The total is your key.",
    location: "212 Podium",
    unlockCode: "M4TH1S",
    hint: "Square 21 and 2 separately, then add the results",
    hintCost: 40,
    content: "<p>Where speeches rise, numbers hide.<br>Take the pair (21) and the loner (2).<br>Square them both, then let them bow together.<br>The total is your key.</p>"
  },

  {
    id: 16,
    title: "Recursive String Flip",
    type: "puzzle",
    description: "A string is recursively flipped and concatenated. Trace carefully to get the final string’s middle character.",
    unlockCode: "S",
    hint: "Apply f(S) = S + reverse(S) twice. Check the left middle character",
    hintCost: 50,
    content: "<p>Process:</p><ol><li>Start with S = \"STACK\".</li><li>Rule: f(S) = S + reverse(S).</li><li>Apply f two times (starting from S).</li></ol><p>After two applications, the result has even length. What is the left middle character of the resulting string? Enter that as the unlock code.</p>"
  },

  {
    id: 17,
    title: "The Grain of Entry",
    type: "riddle",
    description: "A wooden face guards learning’s space; beneath its edge your code takes place.",
    location: "Wooden door of Class E3-203C",
    unlockCode: "D00RK1",
    hint: "Look under the wooden door frame of E3-203C",
    hintCost: 40,
    content: "<p>I’m old yet strong with a wooden face,<br>numbers and letters mark my place.<br>When minds file in, I swing once more —<br>seek the code where I kiss the floor.</p>"
  },


  {
    id: 18,
    title: "Stack & Queue - Trace Carefully",
    type: "puzzle",
    description: "Simulate a stack with a queue and find the true top element.",
    unlockCode: "58",
    hint: "Final stack: [31, 79, 58] → top = 58",
    hintCost: 20,
    content: "<p>Step 1: Stack and Queue are initially empty.</p><p>Step 2: Perform the following operations in order:</p><ul><li>Push 31 (stack)</li><li>Push 53 (stack)</li><li>Push 29 (stack)</li><li>Pop (stack)</li><li>Enqueue 76 (queue)</li><li>Push 79 (stack)</li><li>Pop (stack)</li><li>Push 58 (stack)</li><li>Enqueue 45 (queue)</li></ul><p>Step 3: What is the value at the top of the stack now? Enter that number as the unlock code.</p>"
  },

  {
    id: 19,
    title: "The Little Locker",
    type: "riddle",
    description: "Not quite a desk, not quite a drawer — a secret keeper before E3-208.",
    location: "Small compartment in front of Class E3-208",
    unlockCode: "H1DD3N",
    hint: "Look in the small storage near E3-208",
    hintCost: 40,
    content: "<p>A tiny keeper with a secret side,<br>not quite a desk, not quite a drawer,<br>a hush of hinges, a gentle guide,<br>where stray chalk rests and tools may hide.<br>Beneath the ledge by the classroom door,<br>your code sits snugly just inside.</p>"
  },

  {
    id: 20,
    title: "Fragment Order",
    type: "puzzle",
    description: "Reorder the given fragments to reveal the full riddle.",
    unlockCode: "CFABDE",
    hint: "Find the logical flow: subject → description → location → clue",
    hintCost: 50,
    content: "<p>Arrange these fragments into a proper verse:</p><ol><li>E: \"your code sits snugly just inside.\"</li><li>D: \"beneath the ledge by the classroom door,\"</li><li>A: \"a hush of hinges, a gentle guide,\"</li><li>B: \"where stray chalk rests and tools may hide,\"</li><li>F: \"not quite a desk, not quite a drawer,\"</li><li>C: \"A tiny keeper with a secret side,\"</li></ol><p>Submit the sequence (e.g., A-B-C-D-E-F) as your code.</p>"
  },

  {
    id: 21,
    title: "Pane of Insight",
    type: "riddle",
    description: "Glass-faced gleam guards a secret. Decode the mirrored verse to find the clue.",
    location: "Window in E3208",
    unlockCode: "GL4SSY",
    hint: "Read each line backwards — it's a reversed riddle",
    hintCost: 40,
    content: "<p>erehW thgil steem gninrael htiw a decaf-ssalg maelg,<br>sthgis retilf dnuos dna peek sterces ni neewteb.<br>hcraes eht egde erehw epat dna tnirp senil ecart—<br>nacs ot laever eht edoc dna ecnavda eht ecar.</p>"
  },

  {
    id: 22,
    title: "Interleaved Index Hack — ASCII Twist",
    type: "puzzle",
    description: "Split a word into odd/even positions, sum alphabet positions, then append the ASCII character of the total value to form the unlock code.",
    location: "Window in E3208",
    unlockCode: "103g",
    hint: "Sum alphabet positions of all letters. Convert total to ASCII lowercase letter",
    hintCost: 50,
    content: "<p>Step 1: Take the word: \"ALGORITHM\" (positions A=1, B=2, …, Z=26).</p><p>Step 2: Form two lists: letters at odd indices (1,3,5,...) and letters at even indices (2,4,6,...).</p><p>Step 3: Replace each letter by its alphabet position and sum each list separately → sum_odd and sum_even.</p><p>Step 4: Compute total = sum_odd + sum_even.</p><p>Step 5: Append the ASCII character [CAPS ON] corresponding to this total.</p>"
  },

  {
    id: 23,
    title: "The Silent Sentinel",
    type: "riddle",
    description: "A pillar stands silent, holding the roof with shadows beside E3-207.",
    location: "Pillar in front of E3-207",
    unlockCode: "ST0NE",
    hint: "Look on the pillar near E3-207",
    hintCost: 40,
    content: "<p>I hold the roof yet make no sound,<br>between the halls I’m stone and ground.<br>Faces pass and footsteps drum—<br>find my side where shadows come.</p>"
  },

  {
    id: 24,
    title: "Word Math",
    type: "puzzle",
    description: "Solve number-to-letter conversions to form the keyword.",
    unlockCode: "PILLAR",
    hint: "Convert: 16→P, 9→I, 12→L, 12→L, 1→A, 18→R",
    hintCost: 50,
    content: "<p>Solve each expression, then convert result with A=1,...,Z=26:</p><ul><li>32 - 16 = ?</li><li>27 - 18 = ?</li><li>3 × 4 = ?</li><li>6 × 2 = ?</li><li>2 × 0.5 × 1 = ? × 2</li><li>9 + 9 = ?</li></ul><p>The letters spell a 6-letter word. Enter it as your code.</p>"
  }
]

export const getPuzzle = (puzzleId) => puzzles[puzzleId] || null