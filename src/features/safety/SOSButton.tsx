'use client';

import React, { useState, useEffect } from 'react';
import { Shield, Mic, Video, Phone, AlertTriangle } from 'lucide-react';
import { Button } from '@/components';
import type { SOSAlert, Location } from '@/types';
import { useDriverTracking } from '@/hooks/useGeolocation';

interface SOSButtonProps {
  tripId: string;
  onAlertTriggered?: (alert: SOSAlert) => void;
}

const SOSButton: React.FC<SOSButtonProps> = ({ tripId, onAlertTriggered }) => {
  const [isPressed, setIsPressed] = useState(false);
  const [pressTimer, setPressTimer] = useState<NodeJS.Timeout | null>(null);
  const [recording, setRecording] = useState(false);
  const [countdown, setCountdown] = useState(3);
  const { location } = useDriverTracking(tripId);

  const LONG_PRESS_DURATION = 3000; // 3 seconds
  const RECORDING_DURATION = 15000; // 15 seconds

  useEffect(() => {
    if (isPressed && countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (isPressed && countdown === 0) {
      triggerSOS();
    }
  }, [isPressed, countdown]);

  const handlePressStart = () => {
    setIsPressed(true);
    setCountdown(3);

    const timer = setTimeout(() => {
      triggerSOS();
    }, LONG_PRESS_DURATION);

    setPressTimer(timer);
  };

  const handlePressEnd = () => {
    if (pressTimer) {
      clearTimeout(pressTimer);
      setPressTimer(null);
    }
    if (!recording) {
      setIsPressed(false);
      setCountdown(3);
    }
  };

  const triggerSOS = async () => {
    setRecording(true);
    setIsPressed(false);

    try {
      // Start recording audio/video
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: { facingMode: 'environment' },
      });

      const mediaRecorder = new MediaRecorder(mediaStream);
      const chunks: Blob[] = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunks.push(event.data);
        }
      };

      mediaRecorder.onstop = async () => {
        const blob = new Blob(chunks, { type: 'video/webm' });
        await uploadSOSMedia(blob);
        mediaStream.getTracks().forEach((track) => track.stop());
        setRecording(false);
      };

      mediaRecorder.start();

      // Stop recording after 15 seconds
      setTimeout(() => {
        mediaRecorder.stop();
      }, RECORDING_DURATION);

      // Create SOS alert immediately
      await createSOSAlert();
    } catch (err) {
      console.error('SOS recording failed:', err);
      // Fallback: Create alert without media
      await createSOSAlert();
      setRecording(false);
    }
  };

  const createSOSAlert = async () => {
    const alert: Partial<SOSAlert> = {
      tripId,
      location: location || { lat: 0, lng: 0 },
      timestamp: new Date().toISOString(),
      status: 'active',
    };

    try {
      const response = await fetch('/api/sos/alert', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(alert),
      });

      if (!response.ok) throw new Error('Failed to create SOS alert');

      const createdAlert: SOSAlert = await response.json();

      // Notify callback
      if (onAlertTriggered) {
        onAlertTriggered(createdAlert);
      }

      // Broadcast to emergency contacts
      await broadcastSOSAlert(createdAlert);
    } catch (err) {
      console.error('Failed to create SOS alert:', err);
    }
  };

  const uploadSOSMedia = async (blob: Blob) => {
    try {
      const formData = new FormData();
      formData.append('file', blob, `sos-${Date.now()}.webm`);
      formData.append('tripId', tripId);

      const response = await fetch('/api/sos/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('Upload failed');

      const { url } = await response.json();
      console.log('SOS media uploaded:', url);
    } catch (err) {
      console.error('Media upload failed:', err);
    }
  };

  const broadcastSOSAlert = async (alert: SOSAlert) => {
    try {
      // Send to parents
      await fetch('/api/notifications/sos-broadcast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ alert }),
      });

      // Send to security partners (Fidelity ADT, etc.)
      await fetch('/api/security/notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ alert }),
      });
    } catch (err) {
      console.error('Broadcast failed:', err);
    }
  };

  return (
    <div className="fixed bottom-24 right-6 z-50">
      <div className="relative">
        {/* SOS Button */}
        <button
          onMouseDown={handlePressStart}
          onMouseUp={handlePressEnd}
          onTouchStart={handlePressStart}
          onTouchEnd={handlePressEnd}
          disabled={recording}
          className={`
            w-20 h-20 rounded-full shadow-2xl transition-all duration-300 touch-target
            ${
              recording
                ? 'bg-red-800 animate-pulse'
                : isPressed
                ? 'bg-red-600 scale-110'
                : 'bg-red-600 hover:bg-red-700'
            }
          `}
        >
          <Shield className="text-white mx-auto" size={40} />
        </button>

        {/* Countdown Circle */}
        {isPressed && countdown > 0 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-white text-3xl font-bold animate-ping">
              {countdown}
            </div>
          </div>
        )}

        {/* Recording Indicator */}
        {recording && (
          <div className="absolute -top-2 -right-2 flex items-center gap-1 bg-white rounded-full px-3 py-1 shadow-lg">
            <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse" />
            <span className="text-xs font-medium text-red-600">REC</span>
          </div>
        )}
      </div>

      {/* Instruction Text */}
      {!isPressed && !recording && (
        <div className="absolute -top-16 right-0 bg-gray-900 text-white text-xs px-3 py-2 rounded-lg shadow-lg whitespace-nowrap">
          Hold for 3 seconds for SOS
        </div>
      )}

      {/* Recording Status */}
      {recording && (
        <div className="absolute -top-16 right-0 bg-red-600 text-white text-xs px-3 py-2 rounded-lg shadow-lg">
          <div className="flex items-center gap-2">
            <Video size={16} />
            Recording 15s...
          </div>
        </div>
      )}
    </div>
  );
};

export default SOSButton;

