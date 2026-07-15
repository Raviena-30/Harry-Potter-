import React from "react";

interface StatsProps {
  moves: number;
  time: number;
  bestMoves: number | null;
  bestTime: number | null;
  onRestart: () => void;
}

export const Stats: React.FC<StatsProps> = ({
  moves,
  time,
  bestMoves,
  bestTime,
  onRestart,
}) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-3 sm:py-5 flex flex-col md:flex-row items-center justify-between gap-4 glass-panel rounded-2xl border border-white/10 text-white shadow-xl">
      {/* Current Stats */}
      <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
        <div className="flex flex-col items-center sm:items-start">
          <div className="text-[10px] sm:text-xs text-amber-300/80 uppercase tracking-widest font-semibold">
            Spells Cast (Moves)
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-wide mt-0.5">
            {moves}
          </div>
        </div>

        <div className="h-8 w-px bg-white/10 hidden sm:block"></div>

        <div className="flex flex-col items-center sm:items-start">
          <div className="text-[10px] sm:text-xs text-cyan-300/80 uppercase tracking-widest font-semibold">
            Time Elapsed
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-wide font-mono mt-0.5">
            {formatTime(time)}
          </div>
        </div>
      </div>

      {/* High Scores */}
      <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
        {bestMoves !== null && (
          <div className="flex flex-col items-center md:items-end">
            <span className="text-[9px] sm:text-[10px] text-amber-500/80 uppercase tracking-wider">
              🏆 Best Spell Count
            </span>
            <span className="text-xs sm:text-sm font-semibold text-amber-200">
              {bestMoves} moves
            </span>
          </div>
        )}

        {bestTime !== null && (
          <div className="flex flex-col items-center md:items-end">
            <span className="text-[9px] sm:text-[10px] text-cyan-500/80 uppercase tracking-wider">
              ⚡ Best Time
            </span>
            <span className="text-xs sm:text-sm font-semibold text-cyan-200 font-mono">
              {formatTime(bestTime)}
            </span>
          </div>
        )}

        {/* Restart Button */}
        <button
          onClick={onRestart}
          className="px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/40 text-amber-300 hover:text-white border border-amber-500/30 hover:border-amber-400/60 font-semibold tracking-wider uppercase text-xs sm:text-sm transition-all duration-300 hover:scale-105 active:scale-95 shadow-md shadow-amber-500/10 cursor-pointer"
        >
          🧹 Restart Game
        </button>
      </div>
    </div>
  );
};

export default Stats;
