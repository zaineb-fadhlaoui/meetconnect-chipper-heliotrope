import { httpClient } from './api/http.client';
import type { Meeting } from '../types';
import { v4 as uuidv4 } from 'uuid';

class MeetingService {
  async create(title: string): Promise<Meeting> {
    try {
      // Simulate API call for now
      const meeting: Meeting = {
        id: uuidv4(),
        title,
        hostId: uuidv4(),
        participants: [],
        startTime: new Date(),
        status: 'active'
      };
      
      return meeting;
    } catch (error) {
      throw new Error('Failed to create meeting');
    }
  }

  async join(meetingId: string): Promise<{ meeting: Meeting; token: string }> {
    try {
      return await httpClient.post(`/meetings/${meetingId}/join`);
    } catch (error) {
      throw new Error('Failed to join meeting');
    }
  }

  async list(): Promise<Meeting[]> {
    try {
      return await httpClient.get<Meeting[]>('/meetings');
    } catch (error) {
      throw new Error('Failed to fetch meetings');
    }
  }
}

export const meetingService = new MeetingService();