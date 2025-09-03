import React, { useRef, useEffect } from 'react';
import { User, Monitor } from 'lucide-react';

interface VideoStreamProps {
  stream: MediaStream;
  username: string;
  isMuted?: boolean;
  isLocal?: boolean;
  isScreenShare?: boolean;
}

export default function VideoStream({
  stream,
  username,
  isMuted = false,
  isLocal = false,
  isScreenShare = false
}: VideoStreamProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  return (
    <div className="relative bg-gray-800 rounded-lg overflow-hidden aspect-video">
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted={isMuted}
        className={`w-full h-full object-cover ${isLocal ? 'mirror' : ''}`}
      />
      
      <div className="absolute bottom-4 left-4 flex items-center space-x-2 bg-black bg-opacity-50 px-3 py-1.5 rounded-full">
        {isScreenShare ? (
          <Monitor className="h-4 w-4 text-white" />
        ) : (
          <User className="h-4 w-4 text-white" />
        )}
        <span className="text-white text-sm font-medium">
          {username}
        </span>
      </div>
    </div>
  );
}