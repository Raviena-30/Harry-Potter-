import React from "react";

interface WinModalProps {
  isOpen: boolean;
  moves: number;
  time: number;
  bestMoves: number | null;
  bestTime: number | null;
  onPlayAgain: () => void;
}

export const WinModal: React.FC<WinModalProps> = ({
  isOpen,
  moves,
  time,
  bestMoves,
  bestTime,
  onPlayAgain,
}) => {
  if (!isOpen) return null;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  // Quirky win messages list
  const winMessages = [
    "Voldemort is shaking in his boots. Your memory is literally dark magic!",
    "Even Hermione Granger would be slightly impressed. (Just slightly, don't get cocky).",
    "Merlin's beard! You matched them all without even needing a Time-Turner!",
    "A perfect match streak! You deserve a glass of warm, frothy Butterbeer.",
    "The Sorting Hat has decided: You belong in the House of Legendary Memories!",
    "Accio victory! You summoned all the pairs with wizarding precision."
  ];

  // Pick a message based on the number of moves to add variety
  const selectedMessage = winMessages[moves % winMessages.length];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop blur overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md transition-opacity duration-300"></div>

      {/* Modal Box */}
      <div className="relative w-full max-w-lg glass-panel rounded-3xl border border-white/20 p-6 sm:p-8 text-center text-white shadow-2xl scale-100 transition-all duration-300 transform animate-in fade-in zoom-in-95 duration-200">
        
        {/* Hogwarts/Magic Theme Crest Icon */}
        <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto rounded-full bg-amber-500/20 border-2 border-amber-400 flex items-center justify-center text-3xl sm:text-4xl animate-bounce mb-4">
          🎓
        </div>

        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-amber-300 tracking-wide uppercase">
          Mischief Managed!
        </h2>
        
        {/* Humorous statement */}
        <p className="text-sm sm:text-base text-stone-300 mt-3 font-medium italic">
          "{selectedMessage}"
        </p>

        {/* Scoreboard Cards */}
        <div className="grid grid-cols-2 gap-4 my-6 sm:my-8">
          <div className="bg-white/5 rounded-2xl p-3 border border-white/10 flex flex-col items-center">
            <span className="text-[10px] sm:text-xs text-amber-300/80 uppercase tracking-widest font-semibold">
              Moves Made
            </span>
            <span className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              {moves}
            </span>
          </div>

          <div className="bg-white/5 rounded-2xl p-3 border border-white/10 flex flex-col items-center">
            <span className="text-[10px] sm:text-xs text-cyan-300/80 uppercase tracking-widest font-semibold">
              Time Taken
            </span>
            <span className="text-2xl sm:text-3xl font-extrabold text-white font-mono mt-1">
              {formatTime(time)}
            </span>
          </div>
        </div>

        {/* Highscores comparison */}
        {(bestMoves !== null && bestTime !== null) && (
          <div className="text-xs text-stone-400 border-t border-white/10 pt-4 mb-6">
            <div className="flex justify-between max-w-xs mx-auto mb-1">
              <span>Personal Best Moves:</span>
              <span className="font-bold text-amber-200">{bestMoves} moves</span>
            </div>
            <div className="flex justify-between max-w-xs mx-auto">
              <span>Personal Best Time:</span>
              <span className="font-bold text-cyan-200 font-mono">{formatTime(bestTime)}</span>
            </div>
          </div>
        )}

        {/* Play Again Button */}
        <button
          onClick={onPlayAgain}
          className="w-full py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold uppercase tracking-wider text-sm sm:text-base transition-all duration-300 hover:scale-[1.02] active:scale-98 shadow-lg shadow-amber-500/20 cursor-pointer"
        >
          🪄 Play Again
        </button>
      </div>
    </div>
  );
};

export default WinModal;
