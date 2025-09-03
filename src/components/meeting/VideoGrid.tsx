import React from 'react';
import VideoStream from './VideoStream';

interface VideoGridProps {
  localStream: MediaStream | null;
  screenStream: MediaStream | null;
  remoteStreams: Map<string, MediaStream>;
}

export default function VideoGrid({ localStream, screenStream, remoteStreams }: VideoGridProps) {
  const totalStreams = (localStream ? 1 : 0) + 
                      (screenStream ? 1 : 0) + 
                      remoteStreams.size;

  const gridClassName = totalStreams <= 1 
    ? 'grid-cols-1'
    : totalStreams <= 4 
    ? 'grid-cols-2'
    : 'grid-cols-3';

  return (
    <div className={`grid ${gridClassName} gap-4 h-full`}>
      {localStream && (
        <VideoStream
          stream={localStream}
          isMuted={true}
          username="You"
          isLocal={true}
        />
      )}
      
      {screenStream && (
        <VideoStream
          stream={screenStream}
          username="Screen Share"
          isScreenShare={true}
        />
      )}

      {Array.from(remoteStreams.entries()).map(([userId, stream]) => (
        <VideoStream
          key={userId}
          stream={stream}
          username={`User ${userId}`}
        />
      ))}
    </div>
  );
}