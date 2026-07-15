"use client";

import React from "react";
import { useMemoryGame } from "../hooks/useMemoryGame";
import Board from "../components/Board";
import Stats from "../components/Stats";
import WinModal from "../components/WinModal";
import MagicBackground from "../components/MagicBackground";

export default function Home() {
  const {
    cards,
    moves,
    time,
    isWon,
    bestMoves,
    bestTime,
    flipCard,
    resetGame,
  } = useMemoryGame();

  return (
    <main className="relative min-h-screen w-full flex flex-col justify-start items-center py-6 sm:py-10 px-4 select-none">
      {/* Magic floating backgrounds */}
      <MagicBackground />

      {/* Header Container */}
      <header className="w-full max-w-5xl text-center mb-6 sm:mb-8 flex flex-col items-center">
        {/* Decorative Wizarding Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[10px] sm:text-xs uppercase tracking-widest font-semibold font-serif mb-3 animate-pulse">
          <span>✨</span> Hogwarts Memory Trial <span>✨</span>
        </div>

        {/* Main Title */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-300 font-serif drop-shadow-lg text-center uppercase">
          Hogwarts Card Matcher
        </h1>

        {/* Description / Subtext */}
        <p className="mt-2 text-xs sm:text-sm text-stone-300/90 max-w-xl text-center font-medium italic">
          "Flipping cards is serious wizarding business. Prove your memory rivals Dumbledore's, or face detention with Snape."
        </p>
      </header>

      {/* Stats Display */}
      <section className="w-full max-w-5xl mb-6">
        <Stats
          moves={moves}
          time={time}
          bestMoves={bestMoves}
          bestTime={bestTime}
          onRestart={resetGame}
        />
      </section>

      {/* Grid Board */}
      <section className="w-full max-w-5xl flex-1 flex items-center justify-center">
        {cards.length > 0 ? (
          <Board cards={cards} flipCard={flipCard} />
        ) : (
          <div className="text-white text-lg font-semibold animate-pulse font-serif">
            🌟 Shuffling the Marauder's Map...
          </div>
        )}
      </section>

      {/* Win Celebration Modal */}
      <WinModal
        isOpen={isWon}
        moves={moves}
        time={time}
        bestMoves={bestMoves}
        bestTime={bestTime}
        onPlayAgain={resetGame}
      />

      {/* Magical Footer */}
      <footer className="mt-8 text-center text-[10px] sm:text-xs text-stone-500 tracking-wider uppercase font-serif">
        ⚡ Mischief Managed &copy; {new Date().getFullYear()} ⚡
      </footer>
    </main>
  );
}
