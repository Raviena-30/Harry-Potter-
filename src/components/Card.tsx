import React from "react";
import { CardState } from "../hooks/useMemoryGame";

interface CardProps {
  card: CardState;
  onClick: () => void;
}

export const Card: React.FC<CardProps> = ({ card, onClick }) => {
  const { name, emoji, isFlipped, isSolved, colorClasses } = card;

  return (
    <div
      onClick={onClick}
      className="perspective-1000 w-full aspect-square cursor-pointer transition-all duration-300 transform active:scale-95"
      role="button"
      aria-label={`Card: ${isFlipped || isSolved ? name : "Hidden"}`}
    >
      <div
        className={`relative w-full h-full duration-500 transform-style-3d transition-transform ${
          isFlipped || isSolved ? "rotate-y-180" : ""
        }`}
      >
        {/* Card Back (Hidden when flipped) */}
        <div className="absolute inset-0 backface-hidden w-full h-full rounded-2xl glass-card-back flex flex-col items-center justify-center p-2 text-center select-none overflow-hidden group">
          {/* Decorative glowing background star lines */}
          <div className="absolute inset-2 border border-amber-500/10 rounded-xl pointer-events-none group-hover:border-amber-500/30 transition-all duration-300"></div>
          
          {/* Crest logo */}
          <div className="text-2xl sm:text-3xl text-amber-400/50 group-hover:text-amber-400 group-hover:scale-110 transition-all duration-300 font-serif">
            H
          </div>
          
          <div className="text-[10px] sm:text-xs text-amber-500/40 uppercase tracking-widest mt-1 font-serif">
            Mystery
          </div>
        </div>

        {/* Card Front (Shown when flipped/solved) */}
        <div
          className={`absolute inset-0 backface-hidden rotate-y-180 w-full h-full rounded-2xl p-2 sm:p-3 flex flex-col items-center justify-between border-2 select-none text-center ${
            isSolved
              ? `${colorClasses.bg} ${colorClasses.border} opacity-70 shadow-inner scale-[0.98]`
              : `${colorClasses.bg} ${colorClasses.border} ${colorClasses.glow} shadow-md`
          } glass-card-front transition-all duration-300`}
        >
          {/* Matching halo indicator if solved */}
          {isSolved && (
            <div className="absolute top-1 right-1 sm:top-2 sm:right-2 text-[10px] sm:text-xs bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-1 rounded-full uppercase tracking-wider font-semibold font-sans">
              Matched
            </div>
          )}

          {/* Emoji Symbol */}
          <div
            className={`text-3xl sm:text-4xl md:text-5xl mt-auto transition-transform duration-300 ${
              isSolved ? "scale-90" : "scale-100 hover:scale-110"
            }`}
          >
            {emoji}
          </div>

          {/* Card Name */}
          <div className={`mt-auto text-[10px] sm:text-xs font-bold tracking-wide uppercase ${colorClasses.text} line-clamp-1`}>
            {name}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
