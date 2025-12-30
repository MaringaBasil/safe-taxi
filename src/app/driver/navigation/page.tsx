'use client';

import { useState, useEffect } from 'react';

interface Stop {
  id: string;
  name: string;
  address: string;
  landmark: string;
  order: number;
  completed: boolean;
}

export default function NavigationPage() {
  const [stops, setStops] = useState<Stop[]>([]);

  useEffect(() => {
    // Load next 3 stops
    const mockStops: Stop[] = [
      { id: '1', name: 'Thabo Nkosi', address: '123 Main St', landmark: 'Near the Clinic', order: 1, completed: false },
      { id: '2', name: 'Sarah Dlamini', address: '456 Park Ave', landmark: 'Next to Police Station', order: 2, completed: false },
      { id: '3', name: 'John Sibiya', address: '789 Church Rd', landmark: 'Opposite the Spaza Shop', order: 3, completed: false },
    ];
    setStops(mockStops);
  }, []);

  const handleComplete = (stopId: string) => {
    setStops(prev => prev.map(stop =>
      stop.id === stopId ? { ...stop, completed: true } : stop
    ));
  };

  const openInMaps = (address: string) => {
    // Open in Google Maps
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white pb-8">
      <div className="bg-gray-800 px-4 py-6 shadow-lg border-b-2 border-gray-700">
        <div className="flex items-center gap-4">
          <button
            onClick={() => window.history.back()}
            className="bg-gray-700 hover:bg-gray-600 p-3 rounded-lg"
          >
            ← Back
          </button>
          <div>
            <h1 className="text-2xl font-bold">Navigation</h1>
            <p className="text-gray-400 text-sm mt-1">Next 3 stops (Data-saving mode)</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-6 space-y-4">
        {stops.map((stop, index) => (
          <div
            key={stop.id}
            className={`
              bg-gray-800 rounded-xl p-6 border-2 transition-all
              ${stop.completed
                ? 'border-green-500 opacity-60'
                : index === 0
                  ? 'border-yellow-500'
                  : 'border-gray-600'}
            `}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className={`
                  w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold
                  ${stop.completed ? 'bg-green-600' : index === 0 ? 'bg-yellow-600' : 'bg-gray-700'}
                `}>
                  {stop.completed ? '✓' : stop.order}
                </div>
                <div>
                  <h3 className="text-xl font-bold">{stop.name}</h3>
                  <p className="text-sm text-gray-400">{stop.address}</p>
                </div>
              </div>
            </div>

            <div className="bg-blue-900/30 rounded-lg p-4 mb-4 border border-blue-700">
              <div className="text-xs text-blue-300 mb-1">LANDMARK:</div>
              <div className="text-lg font-semibold text-white">{stop.landmark}</div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => openInMaps(stop.address)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-lg active:scale-95 transition-transform"
              >
                🗺️ Open Maps
              </button>
              {!stop.completed && (
                <button
                  onClick={() => handleComplete(stop.id)}
                  className="bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-lg active:scale-95 transition-transform"
                >
                  ✓ Complete
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="fixed bottom-4 right-4">
        <button
          onClick={() => openInMaps('school route')}
          className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 px-6 rounded-full shadow-lg active:scale-95 transition-transform"
        >
          📍 Full Route
        </button>
      </div>
    </div>
  );
}

