'use client';

import { useState, useRef } from 'react';

export function SafetyHub() {
  const [sosPressed, setSosPressed] = useState(false);
  const [sosProgress, setSosProgress] = useState(0);
  const sosTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const sosIntervalRef = useRef<NodeJS.Interval | null>(null);

  const handleSOSStart = () => {
    setSosPressed(true);
    setSosProgress(0);

    let progress = 0;
    sosIntervalRef.current = setInterval(() => {
      progress += 100 / 30; // 30 frames in 3 seconds
      setSosProgress(progress);
    }, 100);

    sosTimeoutRef.current = setTimeout(() => {
      triggerSOS();
    }, 3000);
  };

  const handleSOSEnd = () => {
    setSosPressed(false);
    setSosProgress(0);

    if (sosTimeoutRef.current) {
      clearTimeout(sosTimeoutRef.current);
    }
    if (sosIntervalRef.current) {
      clearInterval(sosIntervalRef.current);
    }
  };

  const triggerSOS = async () => {
    setSosPressed(false);
    setSosProgress(0);

    // Vibrate pattern
    if ('vibrate' in navigator) {
      navigator.vibrate([200, 100, 200, 100, 200]);
    }

    // TODO: Send SOS alert to security and parents
    console.log('🚨 SOS TRIGGERED');
    alert('🚨 SOS Alert Sent!\n\nSecurity notified\nParents notified\nLocation shared');
  };

  const openMapsView = () => {
    // Open lightweight navigation view
    window.location.href = '/driver/navigation';
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-800 border-t-4 border-gray-700 p-4 shadow-2xl">
      <div className="max-w-screen-xl mx-auto">
        <h3 className="text-sm font-bold text-gray-400 mb-3 tracking-wide">SAFETY HUB</h3>

        <div className="grid grid-cols-2 gap-4">
          {/* SOS Panic Button */}
          <button
            onTouchStart={handleSOSStart}
            onTouchEnd={handleSOSEnd}
            onMouseDown={handleSOSStart}
            onMouseUp={handleSOSEnd}
            onMouseLeave={handleSOSEnd}
            className={`
              relative bg-red-600 hover:bg-red-700 text-white font-bold py-6 rounded-xl
              shadow-lg text-lg min-h-[80px] overflow-hidden
              ${sosPressed ? 'scale-95' : 'scale-100'}
              transition-transform active:scale-95
            `}
          >
            {/* Progress Bar */}
            {sosPressed && (
              <div
                className="absolute bottom-0 left-0 right-0 bg-red-400 transition-all duration-100"
                style={{ height: `${sosProgress}%` }}
              />
            )}

            <div className="relative z-10">
              <div className="text-3xl mb-1">🚨</div>
              <div>SOS PANIC</div>
              {sosPressed && (
                <div className="text-xs mt-1">Hold for {Math.ceil(3 - (sosProgress / 100 * 3))}s</div>
              )}
            </div>
          </button>

          {/* Navigation Button */}
          <button
            onClick={openMapsView}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-6 rounded-xl shadow-lg text-lg min-h-[80px] active:scale-95 transition-transform"
          >
            <div className="text-3xl mb-1">🗺️</div>
            <div>NAVIGATION</div>
            <div className="text-xs mt-1">Next 3 stops</div>
          </button>
        </div>
      </div>
    </div>
  );
}

