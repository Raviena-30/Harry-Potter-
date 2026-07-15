import { useState, useEffect, useCallback, useRef } from "react";
import { harryPotterItems, HarryPotterItem } from "../utils/harryPotterData";

export interface CardState extends HarryPotterItem {
  uniqueId: string;
  isFlipped: boolean;
  isSolved: boolean;
}

const shuffleArray = <T>(array: T[]): T[] => {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

export const useMemoryGame = () => {
  const [cards, setCards] = useState<CardState[]>([]);
  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [time, setTime] = useState(0);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [isWon, setIsWon] = useState(false);
  
  // Highscore state
  const [bestMoves, setBestMoves] = useState<number | null>(null);
  const [bestTime, setBestTime] = useState<number | null>(null);

  // Refs for managing timers safely
  const mismatchTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize best stats from LocalStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedMoves = localStorage.getItem("hp_memory_best_moves");
      const storedTime = localStorage.getItem("hp_memory_best_time");
      if (storedMoves) setBestMoves(parseInt(storedMoves, 10));
      if (storedTime) setBestTime(parseInt(storedTime, 10));
    }
  }, []);

  // Initialize and Reshuffle cards
  const resetGame = useCallback(() => {
    // Clear any pending timeouts
    if (mismatchTimeoutRef.current) {
      clearTimeout(mismatchTimeoutRef.current);
      mismatchTimeoutRef.current = null;
    }
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }

    // Generate 36 cards (18 pairs)
    const instances: CardState[] = [];
    harryPotterItems.forEach((item) => {
      instances.push({
        ...item,
        uniqueId: `${item.id}-a`,
        isFlipped: false,
        isSolved: false,
      });
      instances.push({
        ...item,
        uniqueId: `${item.id}-b`,
        isFlipped: false,
        isSolved: false,
      });
    });

    const shuffled = shuffleArray(instances);
    setCards(shuffled);
    setFlippedIds([]);
    setMoves(0);
    setTime(0);
    setIsTimerActive(false);
    setIsWon(false);
  }, []);

  // Run initial shuffle on mount
  useEffect(() => {
    resetGame();
    return () => {
      if (mismatchTimeoutRef.current) clearTimeout(mismatchTimeoutRef.current);
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    };
  }, [resetGame]);

  // Timer Effect
  useEffect(() => {
    if (isTimerActive && !isWon) {
      timerIntervalRef.current = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    } else {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
        timerIntervalRef.current = null;
      }
    }

    return () => {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
      }
    };
  }, [isTimerActive, isWon]);

  // Handle High Score Saving
  const updateBestScores = useCallback((finalMoves: number, finalTime: number) => {
    if (typeof window === "undefined") return;

    const currentBestMoves = localStorage.getItem("hp_memory_best_moves");
    const currentBestTime = localStorage.getItem("hp_memory_best_time");

    // Save best moves if it is lower or not set
    if (!currentBestMoves || finalMoves < parseInt(currentBestMoves, 10)) {
      localStorage.setItem("hp_memory_best_moves", finalMoves.toString());
      setBestMoves(finalMoves);
    }

    // Save best time if it is lower or not set
    if (!currentBestTime || finalTime < parseInt(currentBestTime, 10)) {
      localStorage.setItem("hp_memory_best_time", finalTime.toString());
      setBestTime(finalTime);
    }
  }, []);

  // Card Flip Handler
  const flipCard = useCallback((uniqueId: string) => {
    // Edge case checks:
    // 1. If 2 cards are already flipped (waiting for mismatch timeout), block flips
    // 2. If the game is already won, block flips
    if (flippedIds.length >= 2 || isWon) return;

    // Find clicked card
    const targetCard = cards.find((c) => c.uniqueId === uniqueId);
    if (!targetCard || targetCard.isFlipped || targetCard.isSolved) return;

    // Start timer on the first card flip
    if (!isTimerActive && moves === 0 && flippedIds.length === 0) {
      setIsTimerActive(true);
    }

    // Update flipped card state
    setCards((prevCards) =>
      prevCards.map((c) =>
        c.uniqueId === uniqueId ? { ...c, isFlipped: true } : c
      )
    );

    const nextFlippedIds = [...flippedIds, uniqueId];
    setFlippedIds(nextFlippedIds);

    // Check match when two cards are flipped
    if (nextFlippedIds.length === 2) {
      setMoves((prev) => prev + 1);

      const [firstUniqueId, secondUniqueId] = nextFlippedIds;
      const firstCard = cards.find((c) => c.uniqueId === firstUniqueId);
      const secondCard = cards.find((c) => c.uniqueId === secondUniqueId);

      if (firstCard && secondCard) {
        if (firstCard.id === secondCard.id) {
          // It's a match! Mark them as solved
          setCards((prevCards) =>
            prevCards.map((c) =>
              c.uniqueId === firstUniqueId || c.uniqueId === secondUniqueId
                ? { ...c, isSolved: true }
                : c
            )
          );
          setFlippedIds([]);

          // Check if game is won
          // Since React state updates asynchronously, we check if the rest of cards (excluding these two) are already solved
          const allOtherSolved = cards.every(
            (c) =>
              c.uniqueId === firstUniqueId ||
              c.uniqueId === secondUniqueId ||
              c.isSolved
          );

          if (allOtherSolved) {
            setIsWon(true);
            setIsTimerActive(false);
            // Moves state is incremented by 1, so count current moves + 1
            updateBestScores(moves + 1, time);
          }
        } else {
          // Mismatch. Flip them back after a short delay
          mismatchTimeoutRef.current = setTimeout(() => {
            setCards((prevCards) =>
              prevCards.map((c) =>
                c.uniqueId === firstUniqueId || c.uniqueId === secondUniqueId
                  ? { ...c, isFlipped: false }
                  : c
              )
            );
            setFlippedIds([]);
            mismatchTimeoutRef.current = null;
          }, 1000);
        }
      }
    }
  }, [cards, flippedIds, moves, time, isTimerActive, isWon, updateBestScores]);

  return {
    cards,
    moves,
    time,
    isWon,
    isTimerActive,
    bestMoves,
    bestTime,
    flipCard,
    resetGame,
  };
};
