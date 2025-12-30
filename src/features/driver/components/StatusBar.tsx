'use client';

interface StatusBarProps {
  childrenOnboard: number;
  totalChildren: number;
  runType: 'morning' | 'afternoon';
  onLatePress: () => void;
}

export function StatusBar({ childrenOnboard, totalChildren, runType, onLatePress }: StatusBarProps) {
  return (
    <div className="bg-green-600 px-4 py-6 flex items-center justify-between shadow-lg">
      <div className="flex-1">
        <div className="text-white text-2xl font-bold tracking-wide">
          LIVE RUN: {childrenOnboard} Kids Onboard
        </div>
        <div className="text-green-100 text-sm mt-1">
          {runType === 'morning' ? '06:30 - 08:00 AM' : '14:00 - 16:00 PM'} • {totalChildren - childrenOnboard} remaining
        </div>
      </div>

      <button
        onClick={onLatePress}
        className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-6 rounded-lg shadow-lg text-lg min-w-[140px] active:scale-95 transition-transform"
      >
        I'M LATE
      </button>
    </div>
  );
}

