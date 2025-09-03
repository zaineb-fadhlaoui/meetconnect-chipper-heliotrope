import { PeerManager } from './peer-manager';
import { SocketManager } from './socket-manager';
import type { WebRTCEvents } from './types';
import { toast } from 'react-hot-toast';

export class WebRTCService {
  private peerManager: PeerManager;
  private socketManager: SocketManager;
  private localStream: MediaStream | null = null;
  private screenStream: MediaStream | null = null;
  private isScreenSharing: boolean = false;

  constructor(private events: WebRTCEvents) {
    this.peerManager = new PeerManager();
    this.socketManager = new SocketManager('http://localhost:8000');
    this.setupSocketListeners();
  }

  private setupSocketListeners() {
    this.socketManager.onUserJoined(({ userId, signal }) => {
      this.handleUserJoined(userId, signal);
    });

    this.socketManager.onUserLeft((userId) => {
      this.handleUserLeft(userId);
    });

    this.socketManager.onSignal(({ userId, signal }) => {
      const peer = this.peerManager.getPeer(userId);
      if (peer) {
        peer.signal(signal);
      }
    });

    // Écouter les événements de partage d'écran
    this.socketManager.onScreenShare(({ isSharing, userId }) => {
      if (isSharing && userId !== this.socketManager.getUserId()) {
        this.events.onScreenShareStarted(userId);
      } else if (!isSharing) {
        this.events.onScreenShareStopped();
      }
    });
  }

  public async joinMeeting(meetingId: string) {
    try {
      this.localStream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true
      });

      this.socketManager.joinMeeting(meetingId);
      return this.localStream;
    } catch (error) {
      toast.error('Failed to access camera or microphone');
      this.events.onError(error as Error);
      throw error;
    }
  }

  public async startScreenShare() {
    if (this.isScreenSharing) return;

    try {
      this.screenStream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: true
      });

      this.isScreenSharing = true;
      this.socketManager.emitScreenShare(true);

      // Arrêter le partage quand l'utilisateur arrête manuellement
      this.screenStream.getVideoTracks()[0].onended = () => {
        this.stopScreenShare();
      };

      return this.screenStream;
    } catch (error) {
      toast.error('Failed to start screen sharing');
      throw error;
    }
  }

  public stopScreenShare() {
    if (!this.isScreenSharing) return;

    if (this.screenStream) {
      this.screenStream.getTracks().forEach(track => track.stop());
      this.screenStream = null;
    }

    this.isScreenSharing = false;
    this.socketManager.emitScreenShare(false);
  }

  private handleUserJoined(userId: string, signal: any) {
    if (!this.localStream) return;

    const peer = this.peerManager.createPeer(userId, this.localStream, false);

    peer.on('signal', (signal) => {
      this.socketManager.sendSignal(userId, signal);
    });

    peer.on('stream', (stream) => {
      this.events.onStreamReceived(stream, userId);
    });

    peer.signal(signal);
  }

  private handleUserLeft(userId: string) {
    this.peerManager.removePeer(userId);
    this.events.onUserLeft(userId);
  }

  public disconnect() {
    this.stopScreenShare();
    this.peerManager.destroyAll();
    this.socketManager.disconnect();
    
    if (this.localStream) {
      this.localStream.getTracks().forEach(track => track.stop());
      this.localStream = null;
    }
  }

  public toggleAudio(enabled: boolean) {
    if (this.localStream) {
      this.localStream.getAudioTracks().forEach(track => {
        track.enabled = enabled;
      });
    }
  }

  public toggleVideo(enabled: boolean) {
    if (this.localStream) {
      this.localStream.getVideoTracks().forEach(track => {
        track.enabled = enabled;
      });
    }
  }
}