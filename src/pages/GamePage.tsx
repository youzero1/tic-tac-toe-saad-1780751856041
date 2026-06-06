import Board from '@/components/Board';
import { useGame } from '@/hooks/useGame';
import { RotateCcw } from 'lucide-react';
import clsx from 'clsx';

export default function GamePage() {
  const { squares, currentPlayer, winner, isDraw, handleClick, resetGame } = useGame();

  const statusText = winner
    ? `Player ${winner} wins!`
    : isDraw
    ? "It's a draw!"
    : `Player ${currentPlayer}'s turn`;

  const statusColor = winner === 'X'
    ? 'text-x'
    : winner === 'O'
    ? 'text-o'
    : 'text-gray-700';

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-pink-50 flex flex-col items-center justify-center p-4">
      <h1 className="text-4xl font-extrabold text-gray-800 mb-2 tracking-tight">Tic Tac Toe</h1>

      <p className={clsx('text-lg font-semibold mb-6', statusColor)}>{statusText}</p>

      <Board squares={squares} onSquareClick={handleClick} winner={winner} />

      <button
        onClick={resetGame}
        className="mt-8 flex items-center gap-2 bg-indigo-500 hover:bg-indigo-600 active:scale-95 text-white font-semibold px-6 py-3 rounded-xl shadow-md transition-all duration-150"
      >
        <RotateCcw size={18} />
        Restart
      </button>
    </div>
  );
}
