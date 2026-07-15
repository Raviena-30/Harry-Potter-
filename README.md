# 🔮 Hogwarts Card Matcher - Memory Card Matching Game

Welcome, wizard or witch, to the **Hogwarts Card Matcher**! This is a modern, responsive, and glassmorphic memory card matching game themed around the magical universe of Harry Potter. 

It is built as an educational project to demonstrate **Next.js (App Router)**, **React state management** (hooks), and **premium glassmorphism design aesthetics** using **Tailwind CSS**.

---

## ⚡ Live Demo & Deployment
This application is fully compatible with modern serverless hosting and can be deployed instantly to Vercel.

---

## 🪄 Features
- **6x6 Magical Grid (18 Unique Pairs)**: Test your memory against 18 classic Harry Potter items, creatures, and spells (Golden Snitch, Hedwig, Time-Turner, and more!).
- **Elegant Glassmorphism Styling**: Translucent panels, custom pastel glowing borders, and floating atmospheric ambient orbs that evoke the mystery of Hogwarts.
- **Wizarding Stats Tracker**:
  - **Spells Cast (Moves)**: Tracks each pair flip.
  - **Time Elapsed**: Accurate running clock starting on your first flip.
  - **Personal Best (Highscores)**: Keeps track of your best time and lowest moves count, persisted directly in your browser's `localStorage`.
- **Mischief Managed Won Screen**: A modal overlay celebrating your victory with statistics and quirky wizarding jokes.
- **Full Responsiveness**: Adapts dynamically for mobile screens, tablets, and desktop monitors.
- **Edge Case Protected**: Prevents rapid-click exploits, double-clicking already face-up cards, and flipping new cards during mismatch transitions.

---

## 🛠️ Tech Stack
- **Core Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **Visual styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Programming Language**: [TypeScript](https://www.typescriptlang.org/)
- **State Management**: Built-in React Hooks (`useState`, `useEffect`, `useCallback`, `useRef`)

---

## 🚀 Running Locally

Follow these steps to run the game on your local machine:

1. **Clone or download the project** into your workspace.
2. **Install the dependencies** (make sure you have [Node.js](https://nodejs.org/) installed):
   ```bash
   npm install
   ```
3. **Start the development server**:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser to view the game!

---

## 📦 Production Compilation

Verify everything compiles correctly by running:
```bash
npm run build
```
To run the production build locally:
```bash
npm run start
```

---

## 🐙 Push to GitHub

To store this code on GitHub, initialize a git repository and push it using your terminal:

```bash
# 1. Initialize Git repository
git init

# 2. Add all project files
git add .

# 3. Commit your changes
git commit -m "feat: init hogwarts memory match game"

# 4. Rename default branch to main
git branch -M main

# 5. Connect to your empty GitHub repository
# (Replace the URL below with your actual GitHub repository URL)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# 6. Push code to GitHub
git push -u origin main
```

---

## ☁️ Deploying to Vercel

You can deploy this project to Vercel using two methods:

### Option A: Vercel GitHub Integration (Recommended)
1. Go to [Vercel](https://vercel.com/) and log in (or sign up).
2. Click **Add New** -> **Project**.
3. Import your GitHub repository (`Hogwarts Card Matcher`).
4. Keep the default build settings (Next.js is detected automatically).
   > **Note**: Since this project compiles using Webpack on Windows setups, Vercel will automatically run standard linux-optimized builds without any modifications.
5. Click **Deploy**. Vercel will build and launch your site, providing a live URL!

### Option B: Vercel CLI (Command Line)
1. Install the Vercel CLI globally:
   ```bash
   npm install -g vercel
   ```
2. Run the deployment command in the root folder of this project:
   ```bash
   vercel
   ```
3. Follow the CLI prompts to log in and set up your project.
4. For production launch, deploy with:
   ```bash
   vercel --prod
   ```

---

*Mischief Managed! ⚡*
