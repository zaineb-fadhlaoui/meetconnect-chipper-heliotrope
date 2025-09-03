export interface PeerConnection {
  id: string;
  stream: MediaStream;
}

export interface SignalData {
  userId: string;
  signal: any;
}

export interface WebRTCEvents {
  onStreamReceived: (stream: MediaStream, userId: string) => void;
  onUserLeft: (userId: string) => void;
  onError: (error: Error) => void;
  onScreenShareStarted: (userId: string) => void;
  onScreenShareStopped: () => void;
}