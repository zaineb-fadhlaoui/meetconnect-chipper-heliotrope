import { io, Socket } from 'socket.io-client';
import type { SignalData } from './types';

export class SocketManager {
  private socket: Socket;
  private userId: string;

  constructor(url: string) {
    this.socket = io(url);
    this.userId = Math.random().toString(36).substring(7);
  }

  getUserId(): string {
    return this.userId;
  }

  joinMeeting(meetingId: string) {
    this.socket.emit('join-meeting', { meetingId });
  }

  sendSignal(meetingId: string, signal: any) {
    this.socket.emit('signal', { meetingId, signal });
  }

  emitScreenShare(isSharing: boolean) {
    this.socket.emit('screen-share', { isSharing });
  }

  onUserJoined(callback: (data: SignalData) => void) {
    this.socket.on('user-joined', callback);
  }

  onUserLeft(callback: (userId: string) => void) {
    this.socket.on('user-left', callback);
  }

  onSignal(callback: (data: SignalData) => void) {
    this.socket.on('signal', callback);
  }

  onScreenShare(callback: (data: { isSharing: boolean; userId: string }) => void) {
    this.socket.on('screen-share', callback);
  }

  disconnect() {
    this.socket.disconnect();
  }
}