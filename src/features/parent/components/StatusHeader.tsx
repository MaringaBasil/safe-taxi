'use client';

import type { ChildStatus, TripInfo } from '../types';

interface StatusHeaderProps {
  childStatus: ChildStatus;
  tripInfo: TripInfo;
  onMapToggle: () => void;
}

export function StatusHeader({ childStatus, tripInfo, onMapToggle }: StatusHeaderProps) {
  const getStatusConfig = () => {
    switch (childStatus.status) {
      case 'home':
        return {
          color: 'bg-gray-400',
          text: `${childStatus.name} is at home`,
          icon: '🏠',
        };
      case 'on_way':
        return {
          color: 'bg-yellow-500',
          text: `${childStatus.name} is on the way (${tripInfo.driverName}'s Van)`,
          icon: '🚐',
        };
      case 'at_school':
        return {
          color: 'bg-green-500',
          text: `${childStatus.name} is safely at school`,
          icon: '✅',
          subtitle: childStatus.timestamp ? `Arrived ${childStatus.timestamp.toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit' })}` : '',
        };
      case 'on_way_back':
        return {
          color: 'bg-blue-500',
          text: `${childStatus.name} is on the way home`,
          icon: '🚐',
        };
    }
  };

  const config = getStatusConfig();

  return (
    <div className={`${config.color} text-white shadow-lg`}>
      <div className="px-4 py-6">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-4xl">{config.icon}</span>
              <div>
                <div className="text-xl font-bold">{config.text}</div>
                {config.subtitle && (
                  <div className="text-sm opacity-90 mt-1">{config.subtitle}</div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Location Info */}
        {childStatus.status === 'on_way' && childStatus.landmark && (
          <div className="bg-white/20 rounded-lg p-3 mt-3">
            <div className="text-sm opacity-90 mb-1">Current Location</div>
            <div className="font-semibold">{childStatus.landmark}</div>
            {tripInfo.estimatedArrival && (
              <div className="text-sm mt-1">
                ETA: {tripInfo.estimatedArrival.toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit' })}
              </div>
            )}
          </div>
        )}

        {/* Map Toggle */}
        {(childStatus.status === 'on_way' || childStatus.status === 'on_way_back') && (
          <button
            onClick={onMapToggle}
            className="w-full mt-3 bg-white/20 hover:bg-white/30 text-white font-semibold py-3 rounded-lg transition-colors"
          >
            📍 View on Map
          </button>
        )}
      </div>
    </div>
  );
}

