// This is where Aditya's team will provide puzzle content
// Format: HTML strings or Markdown (we'll render with dangerouslySetInnerHTML for now)

const puzzles = [
    null, // placeholder for 1-indexed levels
    {
        title: "The Logical Labyrinth",
        description: "An AI has trapped you in a maze of logic. Decode the path to escape.",
        unlockCode: "42",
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
        title: "Binary Whisper",
        description: "A quantum AI speaks in 1s and 0s. Can you hear it?",
        unlockCode: "72",
        content: `
      <p>The screen flickers with binary:</p>
      <p><code>01001000 01100101 01101100 01101100 01101111</code></p>
      <p>It says "Hello". The ASCII value of 'H' is your code.</p>
    `
    },
    {
        title: "Vision Glitch",
        description: "An AI mislabels the world. Find the error.",
        unlockCode: "CAT",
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

export const getPuzzle = (level) => puzzles[level] || null