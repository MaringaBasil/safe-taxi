'use client';

import { useState, useRef, useEffect } from 'react';
import type { Child } from '../types';

interface AttendanceGridProps {
  children: Child[];
  onCheckIn: (childId: string, method: 'nfc' | 'manual') => void;
  onLongPress: (childId: string) => void;
}

export function AttendanceGrid({ children, onCheckIn, onLongPress }: AttendanceGridProps) {
  return (
    <div className="grid grid-cols-3 gap-3">
      {children.map((child) => (
        <ChildTile
          key={child.id}
          child={child}
          onLongPress={() => onLongPress(child.id)}
        />
      ))}
    </div>
  );
}

interface ChildTileProps {
  child: Child;
  onLongPress: () => void;
}

function ChildTile({ child, onLongPress }: ChildTileProps) {
  const [pressing, setPressing] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleTouchStart = () => {
    setPressing(true);
    timeoutRef.current = setTimeout(() => {
      onLongPress();
      if ('vibrate' in navigator) {
        navigator.vibrate(100);
      }
    }, 500);
  };

  const handleTouchEnd = () => {
    setPressing(false);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const getStatusColor = () => {
    switch (child.status) {
      case 'onboard': return 'border-green-500 bg-green-900/30';
      case 'absent': return 'border-gray-600 bg-gray-800/30';
      case 'dropped': return 'border-blue-500 bg-blue-900/30';
      default: return 'border-yellow-500 bg-yellow-900/20';
    }
  };

  const getStatusIcon = () => {
    switch (child.status) {
      case 'onboard': return '✓';
      case 'absent': return '✗';
      case 'dropped': return '📍';
      default: return '○';
    }
  };

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleTouchStart}
      onMouseUp={handleTouchEnd}
      onMouseLeave={handleTouchEnd}
      className={`
        relative border-4 rounded-xl p-3 aspect-square flex flex-col items-center justify-center
        transition-all duration-200 cursor-pointer select-none
        ${getStatusColor()}
        ${pressing ? 'scale-95' : 'scale-100'}
        active:scale-95
      `}
    >
      {/* Photo or Initial */}
      <div className="w-14 h-14 rounded-full bg-gray-700 flex items-center justify-center text-2xl font-bold mb-2 overflow-hidden">
        {child.photo ? (
          <img src={child.photo} alt={child.name} className="w-full h-full object-cover" />
        ) : (
          <span>{child.name.charAt(0).toUpperCase()}</span>
        )}
      </div>

      {/* Name */}
      <div className="text-center text-sm font-semibold text-white truncate w-full">
        {child.name}
      </div>

      {/* Status Ring/Badge */}
      <div className={`
        absolute -top-2 -right-2 w-10 h-10 rounded-full flex items-center justify-center text-xl font-bold border-4 border-gray-900
        ${child.status === 'onboard' ? 'bg-green-500' :
          child.status === 'absent' ? 'bg-gray-600' :
          child.status === 'dropped' ? 'bg-blue-500' :
          'bg-yellow-500'}
      `}>
        {getStatusIcon()}
      </div>

      {/* Long Press Indicator */}
      {pressing && child.status === 'waiting' && (
        <div className="absolute inset-0 bg-white/10 rounded-xl flex items-center justify-center">
          <div className="text-xs font-bold">CHECKING IN...</div>
        </div>
      )}
    </div>
  );
}

