'use client';

import React, { useState } from 'react';
import { Smartphone, CheckCircle, XCircle, Clock } from 'lucide-react';
import { Button, Card } from '@/components';
import { useNFC } from '../attendance/hooks';
import type { ChildProfile, TripStudent } from '@/types';

interface NFCCheckInProps {
  tripId: string;
  students: ChildProfile[];
  onCheckIn: (studentId: string, nfcTag: string) => Promise<void>;
}

const NFCCheckIn: React.FC<NFCCheckInProps> = ({ tripId, students, onCheckIn }) => {
  const { isSupported, isScanning, startScan, stopScan, lastScannedTag, error } = useNFC();
  const [checkedInStudents, setCheckedInStudents] = useState<Set<string>>(new Set());
  const [processing, setProcessing] = useState(false);

  const handleStartScan = async () => {
    await startScan();
  };

  const handleStopScan = () => {
    stopScan();
  };

  // Process scanned tag
  React.useEffect(() => {
    if (lastScannedTag && !processing) {
      handleTagScanned(lastScannedTag.id);
    }
  }, [lastScannedTag]);

  const handleTagScanned = async (tagId: string) => {
    setProcessing(true);

    try {
      // Find student with this NFC tag
      const student = students.find((s) => s.nfcTagId === tagId);

      if (!student) {
        alert('Unknown NFC tag. Please register this student first.');
        return;
      }

      if (checkedInStudents.has(student.id)) {
        alert(`${student.name} is already checked in!`);
        return;
      }

      // Call check-in handler
      await onCheckIn(student.id, tagId);

      // Update local state
      setCheckedInStudents((prev) => new Set([...prev, student.id]));

      // Success feedback
      playSuccessSound();
      showSuccessAnimation(student.name);
    } catch (err) {
      console.error('Check-in failed:', err);
      alert('Failed to check in student. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  const playSuccessSound = () => {
    // Play a short beep sound
    const audio = new Audio('/sounds/success-beep.mp3');
    audio.play().catch(() => {
      // Fallback to system beep
      console.log('🔊 Check-in success!');
    });
  };

  const showSuccessAnimation = (studentName: string) => {
    // Show toast notification
    const toast = document.createElement('div');
    toast.className = 'fixed top-4 left-1/2 transform -translate-x-1/2 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-slide-down';
    toast.innerHTML = `✓ ${studentName} checked in!`;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, 3000);
  };

  const handleManualCheckIn = async (student: ChildProfile) => {
    if (checkedInStudents.has(student.id)) {
      alert(`${student.name} is already checked in!`);
      return;
    }

    const confirm = window.confirm(
      `Manually check in ${student.name}? (No NFC tag scanned)`
    );

    if (confirm) {
      setProcessing(true);
      try {
        await onCheckIn(student.id, 'manual');
        setCheckedInStudents((prev) => new Set([...prev, student.id]));
        showSuccessAnimation(student.name);
      } catch (err) {
        alert('Manual check-in failed');
      } finally {
        setProcessing(false);
      }
    }
  };

  if (!isSupported) {
    return (
      <Card className="bg-yellow-50 border-yellow-500">
        <div className="flex items-start gap-3">
          <XCircle className="text-yellow-600 flex-shrink-0" size={24} />
          <div>
            <h3 className="font-bold text-yellow-900 mb-2">NFC Not Supported</h3>
            <p className="text-sm text-yellow-800 mb-4">
              Your device doesn't support NFC scanning. You can still use manual check-in.
            </p>
            <StudentList
              students={students}
              checkedInStudents={checkedInStudents}
              onManualCheckIn={handleManualCheckIn}
              processing={processing}
            />
          </div>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* NFC Scan Zone */}
      <Card className={`
        border-4 transition-all duration-300
        ${isScanning ? 'border-blue-500 bg-blue-50' : 'border-gray-300'}
      `}>
        <div className="text-center py-12">
          {isScanning ? (
            <>
              <div className="relative w-32 h-32 mx-auto mb-6">
                <div className="absolute inset-0 rounded-full border-4 border-blue-500 animate-ping" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Smartphone className="text-blue-600" size={64} />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-2">
                Ready to Scan
              </h3>
              <p className="text-blue-700 mb-6">
                Hold student's bag near the phone
              </p>
              <Button onClick={handleStopScan} variant="secondary">
                Stop Scanning
              </Button>
            </>
          ) : (
            <>
              <Smartphone className="text-gray-400 mx-auto mb-4" size={64} />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                NFC Check-In
              </h3>
              <p className="text-gray-600 mb-6">
                Tap students' bags to check them in
              </p>
              <Button onClick={handleStartScan} className="bg-blue-600">
                Start Scanning
              </Button>
            </>
          )}

          {error && (
            <div className="mt-4 text-red-600 text-sm bg-red-50 p-3 rounded">
              {error}
            </div>
          )}
        </div>
      </Card>

      {/* Student List */}
      <StudentList
        students={students}
        checkedInStudents={checkedInStudents}
        onManualCheckIn={handleManualCheckIn}
        processing={processing}
      />

      {/* Summary */}
      <Card className="bg-gray-50">
        <div className="flex justify-between items-center">
          <div>
            <h4 className="font-semibold text-gray-900">Check-In Progress</h4>
            <p className="text-sm text-gray-600">
              {checkedInStudents.size} of {students.length} students
            </p>
          </div>
          <div className="text-4xl font-bold text-blue-600">
            {Math.round((checkedInStudents.size / students.length) * 100)}%
          </div>
        </div>

        <div className="mt-4 w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-blue-600 h-3 rounded-full transition-all duration-500"
            style={{
              width: `${(checkedInStudents.size / students.length) * 100}%`,
            }}
          />
        </div>
      </Card>
    </div>
  );
};

interface StudentListProps {
  students: ChildProfile[];
  checkedInStudents: Set<string>;
  onManualCheckIn: (student: ChildProfile) => void;
  processing: boolean;
}

const StudentList: React.FC<StudentListProps> = ({
  students,
  checkedInStudents,
  onManualCheckIn,
  processing,
}) => {
  return (
    <div className="space-y-2">
      <h4 className="font-semibold text-gray-900 mb-3">Students</h4>
      {students.map((student) => {
        const isCheckedIn = checkedInStudents.has(student.id);

        return (
          <div
            key={student.id}
            className={`
              flex items-center justify-between p-4 rounded-lg border-2 transition-all
              ${
                isCheckedIn
                  ? 'bg-green-50 border-green-500'
                  : 'bg-white border-gray-200'
              }
            `}
          >
            <div className="flex items-center gap-3">
              {isCheckedIn ? (
                <CheckCircle className="text-green-600" size={24} />
              ) : (
                <Clock className="text-gray-400" size={24} />
              )}
              <div>
                <h5 className="font-semibold text-gray-900">{student.name}</h5>
                <p className="text-sm text-gray-600">{student.grade}</p>
              </div>
            </div>

            {!isCheckedIn && (
              <Button
                onClick={() => onManualCheckIn(student)}
                disabled={processing}
                variant="secondary"
                className="text-sm"
              >
                Manual Check-In
              </Button>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default NFCCheckIn;

