import SimplePeer from 'simple-peer';
import { toast } from 'react-hot-toast';
import type { SignalData } from './types';

export class PeerService {
  private peers: Map<string, SimplePeer.Instance> = new Map();

  createPeer(userId: string, stream: MediaStream, initiator: boolean): SimplePeer.Instance {
    try {
      const peer = new SimplePeer({
        initiator,
        stream,
        trickle: false,
        config: {
          iceServers: [
            { urls: 'stun:stun.l.google.com:19302' },
            { urls: 'stun:global.stun.twilio.com:3478' }
          ]
        }
      });

      this.peers.set(userId, peer);
      return peer;
    } catch (error) {
      toast.error('Failed to create peer connection');
      throw new Error('Failed to create peer connection');
    }
  }

  handleSignal(userId: string, signal: SignalData) {
    const peer = this.peers.get(userId);
    if (peer) {
      peer.signal(signal);
    }
  }

  removePeer(userId: string) {
    const peer = this.peers.get(userId);
    if (peer) {
      peer.destroy();
      this.peers.delete(userId);
    }
  }

  removeAllPeers() {
    this.peers.forEach(peer => peer.destroy());
    this.peers.clear();
  }
}

export const peerService = new PeerService();