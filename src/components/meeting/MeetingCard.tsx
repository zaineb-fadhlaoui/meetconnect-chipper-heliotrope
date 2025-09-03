import React from 'react';
import { Video, Users, Clock } from 'lucide-react';
import type { Meeting } from '../../types';

interface MeetingCardProps {
  meeting: Meeting;
  onJoin: (meetingId: string) => void;
}

export default function MeetingCard({ meeting, onJoin }: MeetingCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">{meeting.title}</h3>
        <span className={`px-2 py-1 rounded-full text-xs ${
          meeting.status === 'active' ? 'bg-green-100 text-green-800' : 
          meeting.status === 'ended' ? 'bg-gray-100 text-gray-800' : 
          'bg-blue-100 text-blue-800'
        }`}>
          {meeting.status}
        </span>
      </div>
      
      <div className="space-y-2 mb-4">
        <div className="flex items-center text-gray-600">
          <Clock className="h-4 w-4 mr-2" />
          <span className="text-sm">
            {new Date(meeting.startTime).toLocaleString()}
          </span>
        </div>
        <div className="flex items-center text-gray-600">
          <Users className="h-4 w-4 mr-2" />
          <span className="text-sm">
            {meeting.participants.length} participants
          </span>
        </div>
      </div>

      <button
        onClick={() => onJoin(meeting.id)}
        className="w-full flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
      >
        <Video className="h-4 w-4 mr-2" />
        Join Meeting
      </button>
    </div>
  );
}