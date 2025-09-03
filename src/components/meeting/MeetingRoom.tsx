import React, { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import VideoGrid from './VideoGrid';
import MeetingControls from './MeetingControls';
import { WebRTCService } from '../../services/webrtc/webrtc.service';
import type { WebRTCEvents } from '../../services/webrtc/types';

export default function MeetingRoom() {
  const { id: meetingId } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [screenStream, setScreenStream] = useState<MediaStream | null>(null);
  const [remoteStreams, setRemoteStreams] = useState<Map<string, MediaStream>>(new Map());
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [webRTCService, setWebRTCService] = useState<WebRTCService | null>(null);

  useEffect(() => {
    if (!meetingId) {
      toast.error('Invalid meeting ID');
      navigate('/');
      return;
    }

    // Subscribe to Laravel Echo channels
    const channel = window.Echo.private(`meeting.${meetingId}`);

    channel.listen('.UserJoined', (e: any) => {
      toast.success(`${e.userData.name} joined the meeting`);
    });

    channel.listen('.UserLeft', (e: any) => {
      toast.info(`A participant left the meeting`);
    });

    channel.listen('.ScreenShareUpdated', (e: any) => {
      if (e.isSharing) {
        toast.success('Screen sharing started');
      } else {
        toast.info('Screen sharing stopped');
      }
    });

    const events: WebRTCEvents = {
      onStreamReceived: (stream: MediaStream, userId: string) => {
        setRemoteStreams(prev => new Map(prev.set(userId, stream)));
      },
      onUserLeft: (userId: string) => {
        setRemoteStreams(prev => {
          const newStreams = new Map(prev);
          newStreams.delete(userId);
          return newStreams;
        });
      },
      onError: (error: Error) => {
        toast.error(error.message);
      },
      onScreenShareStarted: (userId: string) => {
        toast.success(`Screen sharing started`);
      },
      onScreenShareStopped: () => {
        toast.info('Screen sharing stopped');
      }
    };

    const service = new WebRTCService(events);
    setWebRTCService(service);

    service.joinMeeting(meetingId)
      .then(stream => setLocalStream(stream))
      .catch(error => {
        toast.error('Failed to join meeting');
        navigate('/');
      });

    return () => {
      service.disconnect();
      window.Echo.leave(`meeting.${meetingId}`);
    };
  }, [meetingId, navigate]);

  const handleToggleMute = useCallback(() => {
    setIsMuted(prev => {
      const newState = !prev;
      webRTCService?.toggleAudio(!newState);
      return newState;
    });
  }, [webRTCService]);

  const handleToggleVideo = useCallback(() => {
    setIsVideoEnabled(prev => {
      const newState = !prev;
      webRTCService?.toggleVideo(newState);
      return newState;
    });
  }, [webRTCService]);

  const handleScreenShare = useCallback(async () => {
    try {
      if (!screenStream) {
        const stream = await webRTCService?.startScreenShare();
        setScreenStream(stream || null);
      } else {
        webRTCService?.stopScreenShare();
        setScreenStream(null);
      }
    } catch (error) {
      toast.error('Failed to toggle screen sharing');
    }
  }, [webRTCService, screenStream]);

  const handleEndCall = useCallback(() => {
    webRTCService?.disconnect();
    navigate('/');
  }, [webRTCService, navigate]);

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      <div className="flex-1 p-4">
        <VideoGrid
          localStream={localStream}
          screenStream={screenStream}
          remoteStreams={remoteStreams}
        />
      </div>
      <MeetingControls
        isMuted={isMuted}
        isVideoOn={isVideoEnabled}
        onToggleMute={handleToggleMute}
        onToggleVideo={handleToggleVideo}
        onScreenShare={handleScreenShare}
        onEndCall={handleEndCall}
      />
    </div>
  );
}