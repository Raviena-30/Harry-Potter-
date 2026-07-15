import React from "react";
import Card from "./Card";
import { CardState } from "../hooks/useMemoryGame";

interface BoardProps {
  cards: CardState[];
  flipCard: (uniqueId: string) => void;
}

export const Board: React.FC<BoardProps> = ({ cards, flipCard }) => {
  return (
    <div className="w-full max-w-5xl mx-auto px-2 sm:px-4 py-4">
      <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 sm:gap-3 md:gap-4 justify-center items-center">
        {cards.map((card) => (
          <Card
            key={card.uniqueId}
            card={card}
            onClick={() => flipCard(card.uniqueId)}
          />
        ))}
      </div>
    </div>
  );
};

export default Board;
