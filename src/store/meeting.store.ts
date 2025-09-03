import { create } from 'zustand';
import { meetingService } from '../services/meeting.service';
import type { Meeting } from '../types';

interface MeetingState {
  currentMeeting: Meeting | null;
  meetings: Meeting[];
  isLoading: boolean;
  error: string | null;
  createMeeting: (title: string) => Promise<Meeting>;
  joinMeeting: (meetingId: string) => Promise<void>;
  loadMeetings: () => Promise<void>;
  clearError: () => void;
}

export const useMeetingStore = create<MeetingState>()((set) => ({
  currentMeeting: null,
  meetings: [],
  isLoading: false,
  error: null,

  createMeeting: async (title: string) => {
    set({ isLoading: true, error: null });
    try {
      const meeting = await meetingService.create(title);
      set((state) => ({
        meetings: [meeting, ...state.meetings],
        currentMeeting: meeting,
        isLoading: false
      }));
      return meeting;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to create meeting';
      set({ error: errorMessage, isLoading: false });
      throw new Error(errorMessage);
    }
  },

  joinMeeting: async (meetingId: string) => {
    set({ isLoading: true, error: null });
    try {
      const { meeting } = await meetingService.join(meetingId);
      set({ currentMeeting: meeting, isLoading: false });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to join meeting';
      set({ error: errorMessage, isLoading: false });
      throw new Error(errorMessage);
    }
  },

  loadMeetings: async () => {
    set({ isLoading: true, error: null });
    try {
      const meetings = await meetingService.list();
      set({ meetings, isLoading: false });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to load meetings';
      set({ error: errorMessage, isLoading: false });
      throw new Error(errorMessage);
    }
  },

  clearError: () => set({ error: null })
}));