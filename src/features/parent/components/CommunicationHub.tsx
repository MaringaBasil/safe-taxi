'use client';

import { useState } from 'react';
import type { TripInfo } from '../types';

interface CommunicationHubProps {
  tripInfo: TripInfo;
  childName: string;
}

export function CommunicationHub({ tripInfo, childName }: CommunicationHubProps) {
  const [isAbsent, setIsAbsent] = useState(false);
  const [specialNote, setSpecialNote] = useState('');
  const [showNoteInput, setShowNoteInput] = useState(false);
  const [showRatingModal, setShowRatingModal] = useState(false);

  const handleAbsentToggle = async () => {
    const newStatus = !isAbsent;
    setIsAbsent(newStatus);

    // TODO: Send notification to driver
    const message = newStatus
      ? `${childName} will be absent today`
      : `${childName} is back, will be traveling today`;

    console.log('Notifying driver:', message);

    // Show confirmation
    alert(newStatus
      ? `✓ Driver notified: ${childName} is absent today`
      : `✓ Driver notified: ${childName} will be picked up`);
  };

  const handleSendNote = async () => {
    if (!specialNote.trim()) return;

    // TODO: Send note to driver
    console.log('Sending note to driver:', specialNote);

    alert(`✓ Note sent to ${tripInfo.driverName}:\n"${specialNote}"`);
    setSpecialNote('');
    setShowNoteInput(false);
  };

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${tripInfo.driverWhatsApp.replace('+', '')}`, '_blank');
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
      <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
        <span className="text-2xl">💬</span> Communication & Safety
      </h2>

      {/* Absent Toggle */}
      <div className="bg-gray-50 rounded-lg p-4 mb-4 border border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="font-semibold text-gray-900">Absent Today</div>
            <div className="text-sm text-gray-600 mt-1">
              Driver will be notified immediately
            </div>
          </div>
          <button
            onClick={handleAbsentToggle}
            className={`
              relative w-16 h-8 rounded-full transition-colors
              ${isAbsent ? 'bg-red-500' : 'bg-gray-300'}
            `}
          >
            <div className={`
              absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform
              ${isAbsent ? 'translate-x-8' : 'translate-x-0'}
            `} />
          </button>
        </div>
      </div>

      {/* Special Note */}
      <div className="bg-blue-50 rounded-lg p-4 mb-4 border border-blue-200">
        <div className="font-semibold text-gray-900 mb-2">Change of Plans</div>
        {!showNoteInput ? (
          <button
            onClick={() => setShowNoteInput(true)}
            className="text-blue-600 hover:text-blue-700 font-semibold text-sm"
          >
            + Add Special Instructions
          </button>
        ) : (
          <div>
            <textarea
              value={specialNote}
              onChange={(e) => setSpecialNote(e.target.value)}
              placeholder="E.g., Thabo must go to his Gogo's house after school today, not home"
              className="w-full p-3 border border-gray-300 rounded-lg text-sm mb-2 min-h-[80px]"
            />
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setShowNoteInput(false);
                  setSpecialNote('');
                }}
                className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-2 rounded-lg text-sm"
              >
                Cancel
              </button>
              <button
                onClick={handleSendNote}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg text-sm"
              >
                Send to Driver
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={handleWhatsApp}
          className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-lg active:scale-95 transition-transform flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
          </svg>
          WhatsApp
        </button>

        <button
          onClick={() => setShowRatingModal(true)}
          className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-4 rounded-lg active:scale-95 transition-transform flex items-center justify-center gap-2"
        >
          ⭐ Rate Driver
        </button>
      </div>

      {/* Rating Modal */}
      {showRatingModal && (
        <RatingModal
          driverName={tripInfo.driverName}
          onClose={() => setShowRatingModal(false)}
        />
      )}
    </div>
  );
}

interface RatingModalProps {
  driverName: string;
  onClose: () => void;
}

function RatingModal({ driverName, onClose }: RatingModalProps) {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);

  const handleSubmit = async () => {
    if (rating === 0) return;

    // TODO: Submit rating to API
    console.log('Submitting rating:', rating);
    alert(`Thank you! You rated ${driverName} ${rating} stars.`);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50 p-4">
      <div className="bg-white rounded-t-2xl w-full max-w-md p-6 animate-slide-up">
        <h3 className="text-xl font-bold text-gray-900 mb-2">Rate {driverName}</h3>
        <p className="text-sm text-gray-600 mb-6">
          How was the driving and punctuality this month?
        </p>

        <div className="flex justify-center gap-2 mb-6">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onClick={() => setRating(star)}
              onMouseEnter={() => setHoveredRating(star)}
              onMouseLeave={() => setHoveredRating(0)}
              className="text-5xl transition-transform hover:scale-110"
            >
              {star <= (hoveredRating || rating) ? '⭐' : '☆'}
            </button>
          ))}
        </div>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 rounded-lg"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={rating === 0}
            className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Submit Rating
          </button>
        </div>
      </div>
    </div>
  );
}

