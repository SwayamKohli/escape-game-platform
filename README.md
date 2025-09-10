# 🔐 AlgoHeist: The Escape Room Challenge

> A real-time, mobile-first puzzle platform with physical-digital hybrid gameplay, built for competitive events.

[](https://reactjs.org)
[](https://supabase.com)

**AlgoHeist** is a secure, scalable, and immersive puzzle-solving platform designed for live events. It merges **physical treasure hunts** with **algorithmic challenges**, creating a thrilling "cyber heist" experience where teams race against time to crack codes, solve riddles, and climb the leaderboard.

The platform was successfully deployed at a college-wide competitive event, supporting a 45-minute event for over **60 students** from different departments. It featured **real-time scoring**, **robust anti-cheat mechanics**, and **mobile-only access** without any technical issues.

-----

## 🚀 Key Features

  * **Secure Team Login:** Teams authenticate securely using a unique Team ID and password.
  * **Dynamic Puzzle Flow:** Each team receives a unique, randomized sequence of **5 riddles** and **5 logic puzzles** to ensure fair play.
  * **Physical-Digital Hybrid Gameplay:** Riddles guide teams to physical locations where they find QR codes that unlock the next puzzle.
  * **Real-Time Synchronization:** All teams start simultaneously based on a Supabase-controlled timer, ensuring a synchronized competitive experience.
  * **Advanced Anti-Cheat:** Randomized paths, non-predictable unlock codes, and a shuffled puzzle sequence prevent cheating and maintain the integrity of the game.
  * **Live Leaderboard & Admin Dashboard:** A real-time leaderboard and a password-protected admin dashboard allow event organizers to monitor progress, track scores, and export data.
  * **Mobile-Optimized Interface:** The UI is designed to be responsive and engaging, featuring a hacker-themed aesthetic with glowing effects and a monochromatic color scheme.
  * **Configurable Hints:** An in-app hint system is available, with each hint costing 20 points, adding a strategic layer to scoring.

-----

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React, Vite, Tailwind CSS (custom), React Router |
| **Backend** | Supabase (PostgreSQL, Auth, Realtime) |
| **Deployment** | Cloudflare Pages |
| **Data Flow** | Real-time updates via Supabase Channels |
| **Design** | Custom Hacker Theme (Orbitron, Roboto Mono) |

-----

## 🧩 Game Mechanics

The game blends physical exploration with technical problem-solving:

  * **Riddles:** These are physical-world clues (e.g., "Find the projector in Room 202") that lead to a physical QR code.
  * **QR Codes:** Scanning these QR codes reveals a unique unlock code required to proceed to the next puzzle in the app.
  * **Logic Puzzles:** These challenges test knowledge of core Computer Science concepts, including **Data Structures and Algorithms** (e.g., Recursion, BFS, Stacks, Arrays, ASCII, Polynomials).
  * **Scoring:** Teams earn **100 points** per solved puzzle. A penalty of **20 points** is deducted for each hint used. The final score is calculated as `Total Points - (Hints × 20)`.

-----

## 📊 Admin Dashboard

The `/admin` panel provides event organizers with crucial control and oversight:

  * Live leaderboard with automatic refresh.
  * Real-time progress bars for each team.
  * Option to export event data to a CSV file.
  * Manual refresh and logout options.

The dashboard is secured with a password (`VITE_ADMIN_PASSWORD`) for access.

-----

## 📁 Project Structure

```
.
├── public/
├── src/
│   ├── pages/            # Login, StartScreen, Roadmap, PuzzleView, Admin
│   ├── puzzles/data.js   # Contains 24 unique riddles and DSA puzzles
│   ├── lib/supabase.js   # Supabase client configuration
│   └── App.jsx, index.css
├── .env.local            # Environment variables for Supabase keys
└── README.md
```

-----

## 🌐 Deployment

The frontend is hosted on **Cloudflare Pages**, and the backend is powered by **Supabase**. The platform has been live since **April 2025**.

-----

## 🏆 Impact

  * Successfully hosted a **college-wide tech event** with **60+ participants**.
  * The randomized puzzle paths and secure design resulted in **zero cheating incidents**.
  * The platform was highly praised by participants for its **innovative, fair, and engaging** gameplay.

The event was organized by the **Amity Competitive Programming Club (ACPC)**.

-----

## 🤝 Contributions

We welcome contributions to enhance the platform. If you're interested, we're currently looking for help with:

  * Developing new puzzle types and challenges.
  * Adding support for multiple languages.
  * Improving the admin dashboard with more detailed analytics.
  * Integrating gamification features like badges and achievements.
