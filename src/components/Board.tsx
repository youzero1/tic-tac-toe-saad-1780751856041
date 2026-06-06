import Square from '@/components/Square';
import { WINNING_LINES } from '@/lib/gameLogic';

type BoardProps = {
  squares: (string | null)[];
  onSquareClick: (index: number) => void;
  winner: string | null;
};

export default function Board({ squares, onSquareClick, winner }: BoardProps) {
  const winningIndices: number[] = [];
  if (winner) {
    for (const line of WINNING_LINES) {
      if (
        squares[line[0]] &&
        squares[line[0]] === squares[line[1]] &&
        squares[line[0]] === squares[line[2]]
      ) {
        winningIndices.push(...line);
        break;
      }
    }
  }

  return (
    <div className="grid grid-cols-3 gap-3">
      {squares.map((value, index) => (
        <Square
          key={index}
          value={value}
          onClick={() => onSquareClick(index)}
          isWinning={winningIndices.includes(index)}
        />
      ))}
    </div>
  );
}
