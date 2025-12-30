'use client';

import { useState } from 'react';

interface LateNotificationProps {
  onClose: () => void;
}

export function LateNotification({ onClose }: LateNotificationProps) {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [delayMinutes, setDelayMinutes] = useState(15);

  const sendNotification = async () => {
    setSending(true);

    const message = `Morning, traffic is heavy today. I am running ${delayMinutes} mins late. See you soon!`;

    // TODO: Implement WhatsApp bulk send via API
    console.log('Sending WhatsApp to all parents:', message);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    setSent(true);
    setSending(false);

    setTimeout(() => {
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-2xl p-6 max-w-md w-full shadow-2xl">
        <h2 className="text-2xl font-bold text-white mb-4">Send Late Notice</h2>

        {!sent ? (
          <>
            <p className="text-gray-300 mb-6">
              Send a WhatsApp message to all parents letting them know you're running late.
            </p>

            {/* Delay Selector */}
            <div className="mb-6">
              <label className="text-gray-400 text-sm font-semibold mb-2 block">
                How late? (minutes)
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[10, 15, 20, 30].map(mins => (
                  <button
                    key={mins}
                    onClick={() => setDelayMinutes(mins)}
                    className={`
                      py-3 rounded-lg font-bold text-lg
                      ${delayMinutes === mins
                        ? 'bg-orange-500 text-white'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}
                      transition-colors
                    `}
                  >
                    {mins}
                  </button>
                ))}
              </div>
            </div>

            {/* Preview */}
            <div className="bg-gray-900 rounded-lg p-4 mb-6 border-l-4 border-orange-500">
              <div className="text-xs text-gray-400 mb-2">MESSAGE PREVIEW:</div>
              <div className="text-sm text-white">
                "Morning, traffic is heavy today. I am running {delayMinutes} mins late. See you soon!"
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={onClose}
                disabled={sending}
                className="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-bold py-4 rounded-lg disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={sendNotification}
                disabled={sending}
                className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {sending ? 'Sending...' : 'Send to All'}
              </button>
            </div>
          </>
        ) : (
          <div className="text-center py-8">
            <div className="text-6xl mb-4">✓</div>
            <div className="text-xl font-bold text-green-400">Message Sent!</div>
            <div className="text-gray-400 mt-2">All parents have been notified</div>
          </div>
        )}
      </div>
    </div>
  );
}

