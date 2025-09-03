import React, { useState } from 'react';
import { Share } from 'lucide-react';
import { toast } from 'react-hot-toast';

interface ScreenShareProps {
  onScreenShare: (stream: MediaStream | null) => void;
}

export default function ScreenShare({ onScreenShare }: ScreenShareProps) {
  const [isSharing, setIsSharing] = useState(false);

  const toggleScreenShare = async () => {
    try {
      if (!isSharing) {
        const stream = await navigator.mediaDevices.getDisplayMedia({
          video: true,
          audio: true
        });
        
        stream.getVideoTracks()[0].onended = () => {
          setIsSharing(false);
          onScreenShare(null);
        };

        onScreenShare(stream);
        setIsSharing(true);
      } else {
        onScreenShare(null);
        setIsSharing(false);
      }
    } catch (error) {
      toast.error('Failed to share screen');
      setIsSharing(false);
    }
  };

  return (
    <button
      onClick={toggleScreenShare}
      className={`p-3 rounded-full ${
        isSharing ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-600'
      } hover:bg-gray-200 transition-colors`}
      title="Share Screen"
    >
      <Share className="h-6 w-6" />
    </button>
  );
}