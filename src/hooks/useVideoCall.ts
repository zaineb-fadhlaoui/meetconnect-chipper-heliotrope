import { useState, useEffect, useCallback } from 'react';
import { mediaService } from '../services/webrtc/media.service';
import { peerService } from '../services/webrtc/peer.service';
import { toast } from 'react-hot-toast';

export function useVideoCall(meetingId: string) {
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [screenStream, setScreenStream] = useState<MediaStream | null>(null);
  const [remoteStreams, setRemoteStreams] = useState<Map<string, MediaStream>>(new Map());
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);

  useEffect(() => {
    startLocalStream();
    return () => {
      cleanup();
    };
  }, []);

  const startLocalStream = async () => {
    try {
      const stream = await mediaService.getLocalStream();
      setLocalStream(stream);
    } catch (error) {
      toast.error('Failed to start video call');
    }
  };

  const toggleMute = useCallback(() => {
    setIsMuted(prev => {
      const newState = !prev;
      mediaService.toggleAudio(!newState);
      return newState;
    });
  }, []);

  const toggleVideo = useCallback(() => {
    setIsVideoEnabled(prev => {
      const newState = !prev;
      mediaService.toggleVideo(newState);
      return newState;
    });
  }, []);

  const startScreenShare = async () => {
    try {
      const stream = await mediaService.startScreenShare();
      setScreenStream(stream);

      stream.getVideoTracks()[0].onended = () => {
        stopScreenShare();
      };
    } catch (error) {
      toast.error('Failed to start screen sharing');
    }
  };

  const stopScreenShare = () => {
    mediaService.stopScreenShare();
    setScreenStream(null);
  };

  const cleanup = () => {
    mediaService.stopLocalStream();
    mediaService.stopScreenShare();
    peerService.removeAllPeers();
    setLocalStream(null);
    setScreenStream(null);
    setRemoteStreams(new Map());
  };

  return {
    localStream,
    screenStream,
    remoteStreams,
    isMuted,
    isVideoEnabled,
    toggleMute,
    toggleVideo,
    startScreenShare,
    stopScreenShare
  };
}