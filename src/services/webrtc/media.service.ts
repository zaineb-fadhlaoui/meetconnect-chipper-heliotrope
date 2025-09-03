import { toast } from 'react-hot-toast';

export class MediaService {
  private static instance: MediaService;
  private localStream: MediaStream | null = null;
  private screenStream: MediaStream | null = null;

  static getInstance(): MediaService {
    if (!MediaService.instance) {
      MediaService.instance = new MediaService();
    }
    return MediaService.instance;
  }

  async getLocalStream(video = true, audio = true): Promise<MediaStream> {
    try {
      if (this.localStream) {
        return this.localStream;
      }

      this.localStream = await navigator.mediaDevices.getUserMedia({
        video,
        audio
      });

      return this.localStream;
    } catch (error) {
      toast.error('Failed to access camera and microphone');
      throw new Error('Failed to access media devices');
    }
  }

  async startScreenShare(): Promise<MediaStream> {
    try {
      this.screenStream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: true
      });
      
      return this.screenStream;
    } catch (error) {
      toast.error('Failed to start screen sharing');
      throw new Error('Failed to start screen sharing');
    }
  }

  stopScreenShare() {
    if (this.screenStream) {
      this.screenStream.getTracks().forEach(track => track.stop());
      this.screenStream = null;
    }
  }

  stopLocalStream() {
    if (this.localStream) {
      this.localStream.getTracks().forEach(track => track.stop());
      this.localStream = null;
    }
  }

  toggleAudio(enabled: boolean) {
    if (this.localStream) {
      this.localStream.getAudioTracks().forEach(track => {
        track.enabled = enabled;
      });
    }
  }

  toggleVideo(enabled: boolean) {
    if (this.localStream) {
      this.localStream.getVideoTracks().forEach(track => {
        track.enabled = enabled;
      });
    }
  }
}

export const mediaService = MediaService.getInstance();