const puzzles = [
  null, // 1-indexed
  {
    id: 1,
    title: "The Logical Labyrinth",
    description: "An AI has trapped you in a maze of logic. Decode the path to escape.",
    type: "riddle",           // ← New: riddle first
    location: "Podium",
    unlockCode: "42",
    hint: "Think about multiplication: 6 × 7 = ?",
    hintCost: 20,
    content: `
      <p>You encounter a glowing terminal. It displays:</p>
      <pre>
        if (x === 6) {
          y = 7;
        }
        unlockCode = x * y;
      </pre>
      <p>What is the unlock code?</p>
    `
  },
  {
    id: 2,
    title: "Binary Whisper",
    description: "A quantum AI speaks in 1s and 0s. Can you hear it?",
    type: "puzzle",           // ← New: algorithmic puzzle
    unlockCode: "72",
    hint: "The first letter is 'H'. What's its ASCII value?",
    hintCost: 20,
    content: `
      <p>The screen flickers with binary:</p>
      <p><code>01001000 01100101 01101100 01101100 01101111</code></p>
      <p>It says "Hello". The ASCII value of 'H' is your code.</p>
    `
  },
  {
    id: 3,
    title: "Vision Glitch",
    description: "An AI mislabels the world. Find the error.",
    type: "riddle",           // ← New: riddle again
    location: "Bookshelf",
    unlockCode: "CAT",
    hint: "Look for the label that doesn’t match the object.",
    hintCost: 20,
    content: `
      <p>An image shows bounding boxes:</p>
      <ul>
        <li>[DOG] — a dog</li>
        <li>[CAT] — a dog</li>
        <li>[BIRD] — a bird</li>
      </ul>
      <p>The mislabeled object’s label is the code.</p>
    `
  }
]

export const getPuzzle = (puzzleId) => puzzles[puzzleId] || null