import { useState } from 'react';
import { calculateWinner } from '@/lib/gameLogic';

export function useGame() {
  const [squares, setSquares] = useState<(string | null)[]>(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState<boolean>(true);

  const winner = calculateWinner(squares);
  const isDraw = !winner && squares.every((s) => s !== null);
  const currentPlayer = xIsNext ? 'X' : 'O';

  function handleClick(index: number) {
    if (squares[index] || winner) return;
    const next = squares.slice();
    next[index] = currentPlayer;
    setSquares(next);
    setXIsNext(!xIsNext);
  }

  function resetGame() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  return { squares, currentPlayer, winner, isDraw, handleClick, resetGame };
}
