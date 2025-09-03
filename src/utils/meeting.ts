import { customAlphabet } from 'nanoid';

export function generateMeetingId(): string {
  return Math.random().toString(36).substring(2, 15) + 
         Math.random().toString(36).substring(2, 15);
}

export function generateMeetingPassword(): string {
  const nanoid = customAlphabet('23456789ABCDEFGHJKLMNPQRSTUVWXYZ', 8);
  return nanoid();
}

export function formatMeetingDuration(startTime: Date): string {
  const duration = new Date().getTime() - new Date(startTime).getTime();
  const minutes = Math.floor(duration / 60000);
  const hours = Math.floor(minutes / 60);
  
  if (hours > 0) {
    return `${hours}h ${minutes % 60}m`;
  }
  return `${minutes}m`;
}