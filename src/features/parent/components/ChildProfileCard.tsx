'use client';

import type { ChildStatus, TripInfo, AttendanceRecord } from '../types';

interface ChildProfileCardProps {
  childStatus: ChildStatus;
  tripInfo: TripInfo;
  attendanceRecords: AttendanceRecord[];
}

export function ChildProfileCard({ childStatus, tripInfo, attendanceRecords }: ChildProfileCardProps) {
  const thisWeekAttendance = attendanceRecords.filter(record => {
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return record.date >= weekAgo && record.present;
  }).length;

  const totalDaysThisWeek = 5; // Assuming 5 school days

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
      <div className="flex items-start gap-4 mb-4">
        {/* Child Photo */}
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-3xl font-bold text-white overflow-hidden">
          {childStatus.photo ? (
            <img src={childStatus.photo} alt={childStatus.name} className="w-full h-full object-cover" />
          ) : (
            childStatus.name.charAt(0).toUpperCase()
          )}
        </div>

        {/* Child Info */}
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-gray-900">{childStatus.name}</h2>
          <div className="text-sm text-gray-600 mt-1">Grade 4 • ID: {childStatus.id}</div>
        </div>
      </div>

      {/* Attendance Streak */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-4 mb-4 border border-green-200">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-600 mb-1">This Week's Attendance</div>
            <div className="text-3xl font-bold text-green-600">
              {thisWeekAttendance}/{totalDaysThisWeek}
            </div>
          </div>
          <div className="text-5xl">
            {thisWeekAttendance === totalDaysThisWeek ? '🌟' : '📅'}
          </div>
        </div>
        <div className="flex gap-1 mt-3">
          {Array.from({ length: totalDaysThisWeek }).map((_, i) => (
            <div
              key={i}
              className={`flex-1 h-2 rounded-full ${
                i < thisWeekAttendance ? 'bg-green-500' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Driver Info */}
      <div className="border-t border-gray-200 pt-4">
        <h3 className="text-sm font-semibold text-gray-600 mb-3">DRIVER INFORMATION</h3>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-xl font-bold text-gray-600">
            {tripInfo.driverPhoto ? (
              <img src={tripInfo.driverPhoto} alt={tripInfo.driverName} className="w-full h-full object-cover rounded-full" />
            ) : (
              tripInfo.driverName.charAt(0)
            )}
          </div>
          <div className="flex-1">
            <div className="font-semibold text-gray-900">{tripInfo.driverName}</div>
            <div className="text-sm text-gray-600">{tripInfo.vehicleReg}</div>
          </div>
          <button
            onClick={() => window.open(`https://wa.me/${tripInfo.driverWhatsApp.replace('+', '')}`, '_blank')}
            className="bg-green-500 hover:bg-green-600 text-white p-3 rounded-lg active:scale-95 transition-transform"
            title="WhatsApp Driver"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

