import SimplePeer from 'simple-peer';
import { io, Socket } from 'socket.io-client';

export class WebRTCService {
  private socket: Socket;
  private peer: SimplePeer.Instance | null = null;

  constructor() {
    this.socket = io('http://localhost:8000');
    this.setupSocketListeners();
  }

  private setupSocketListeners() {
    this.socket.on('user-joined', ({ userId, signal }) => {
      this.handleUserJoined(userId, signal);
    });

    this.socket.on('user-left', (userId) => {
      this.handleUserLeft(userId);
    });
  }

  public joinMeeting(meetingId: string, stream: MediaStream) {
    this.socket.emit('join-meeting', { meetingId });
    
    this.peer = new SimplePeer({
      initiator: true,
      stream,
      trickle: false
    });

    this.peer.on('signal', (signal) => {
      this.socket.emit('signal', { meetingId, signal });
    });
  }

  private handleUserJoined(userId: string, signal: SimplePeer.SignalData) {
    if (this.peer) {
      this.peer.signal(signal);
    }
  }

  private handleUserLeft(userId: string) {
    // Handle peer disconnection
  }

  public disconnect() {
    if (this.peer) {
      this.peer.destroy();
    }
    this.socket.disconnect();
  }
}