# 🕵️‍♂️ IMPOSTER | The Ultimate Word Deduction Game

A high-fidelity, social deduction party game built with Node.js and Socket.io. Perfect for desktop and mobile play with friends!

![Game Screenshot](screenshot.png)

## 🎮 How to Play
1. **Join the Room**: Enter your nickname and create or join a room using a unique code.
2. **Get Your Word**: Every player (the "Innocents") receives the same secret word. One player is the **Imposter** and receives a vague hint instead.
3. **Give Clues**: Players take turns giving a one-word clue that relates to their secret word. 
   - *Innocents*: Try to prove you know the word without making it too obvious for the imposter.
   - *Imposter*: Try to blend in by using the clues of others to guess the theme!
4. **The Vote**: After 3 rounds of clues, everyone votes for who they think the imposter is.
5. **The Reveal**: If the Imposter is caught, Innocents win! If the Imposter survives the vote, they win.

## 🚀 Features
- **Real-time Gameplay**: Powered by Socket.io for instant turn updates.
- **250+ Words**: Massive word bank across 5 categories (Nature, Animals, Movies, Food, Technology).
- **Cinematic UI**: Glassmorphism design with Neon Flow animations for active turns.
- **Smart Turn Logic**: Automatic 60-second timers and clockwise turn wrapping.
- **Rematch System**: Play again with the same group instantly without new codes.
- **SEO Ready**: Optimized meta tags for professional social media previews.

## 🛠 Tech Stack
- **Frontend**: Vanilla HTML5, CSS3 (Custom Glassmorphism), Javascript.
- **Backend**: Node.js, Express.
- **Real-time**: Socket.io.

## 📦 Installation & Local Setup
1. Clone the repository:
   ```bash
   git clone https://github.com/sameertech28/imposter-word-game.git
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   node server.js
   ```
4. Open your browser at `http://localhost:3000`.

## 🌐 Hosting
This game is ready to be hosted for free on platforms like **Render**, **Heroku**, or **Railway**.

---
*Created with ❤️ for party game lovers.*
