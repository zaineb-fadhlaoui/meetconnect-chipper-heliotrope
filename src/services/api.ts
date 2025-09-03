import { apiClient } from './api/config';
import type { Meeting } from '../types';

export const meetingsApi = {
  create: async (title: string): Promise<Meeting> => {
    try {
      const response = await apiClient.post<Meeting>('/meetings', { title });
      return response.data;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to create meeting: ${error.message}`);
      }
      throw new Error('Failed to create meeting');
    }
  },

  join: async (meetingId: string): Promise<{ meeting: Meeting; token: string }> => {
    try {
      const response = await apiClient.post(`/meetings/${meetingId}/join`);
      return response.data;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to join meeting: ${error.message}`);
      }
      throw new Error('Failed to join meeting');
    }
  },

  list: async (): Promise<Meeting[]> => {
    try {
      const response = await apiClient.get<Meeting[]>('/meetings');
      return response.data;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to fetch meetings: ${error.message}`);
      }
      throw new Error('Failed to fetch meetings');
    }
  }
};

export default apiClient;