import React from 'react';
import { Mic, MicOff, Video, VideoOff, MessageSquare } from 'lucide-react';
import ScreenShare from './ScreenShare';

interface MeetingControlsProps {
  isMuted: boolean;
  isVideoOn: boolean;
  onToggleMute: () => void;
  onToggleVideo: () => void;
  onScreenShare: (stream: MediaStream | null) => void;
  onEndCall: () => void;
}

export default function MeetingControls({
  isMuted,
  isVideoOn,
  onToggleMute,
  onToggleVideo,
  onScreenShare,
  onEndCall
}: MeetingControlsProps) {
  return (
    <div className="bg-white px-4 py-3 shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-center space-x-4">
        <button
          onClick={onToggleMute}
          className={`p-3 rounded-full ${
            isMuted ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-600'
          } hover:bg-gray-200 transition-colors`}
          title={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? <MicOff className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
        </button>

        <button
          onClick={onToggleVideo}
          className={`p-3 rounded-full ${
            !isVideoOn ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-600'
          } hover:bg-gray-200 transition-colors`}
          title={isVideoOn ? 'Turn off camera' : 'Turn on camera'}
        >
          {isVideoOn ? <Video className="h-6 w-6" /> : <VideoOff className="h-6 w-6" />}
        </button>

        <ScreenShare onScreenShare={onScreenShare} />

        <button
          className="p-3 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
          title="Chat"
        >
          <MessageSquare className="h-6 w-6" />
        </button>

        <button
          onClick={onEndCall}
          className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
          title="End call"
        >
          End Call
        </button>
      </div>
    </div>
  );
}