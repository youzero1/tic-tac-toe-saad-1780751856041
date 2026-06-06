import clsx from 'clsx';

type SquareProps = {
  value: string | null;
  onClick: () => void;
  isWinning: boolean;
};

export default function Square({ value, onClick, isWinning }: SquareProps) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        'w-24 h-24 rounded-2xl text-4xl font-black shadow-md transition-all duration-150 active:scale-95 focus:outline-none border-2',
        isWinning
          ? 'border-yellow-400 bg-yellow-50 scale-105 shadow-lg'
          : 'border-gray-200 bg-white hover:bg-indigo-50',
        value === 'X' && 'text-x',
        value === 'O' && 'text-o',
        !value && 'text-transparent'
      )}
    >
      {value ?? '·'}
    </button>
  );
}
