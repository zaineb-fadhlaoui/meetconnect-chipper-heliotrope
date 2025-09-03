import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { meetings } from '../../services/api';
import MeetingCard from '../meeting/MeetingCard';
import type { Meeting } from '../../types';

export default function Dashboard() {
  const [meetingsList, setMeetingsList] = useState<Meeting[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadMeetings();
  }, []);

  const loadMeetings = async () => {
    try {
      const data = await meetings.list();
      setMeetingsList(data);
    } catch (error) {
      console.error('Failed to load meetings:', error);
    }
  };

  const handleCreateMeeting = async () => {
    try {
      const title = `Meeting ${new Date().toLocaleString()}`;
      const meeting = await meetings.create(title);
      navigate(`/meeting/${meeting.id}`);
    } catch (error) {
      console.error('Failed to create meeting:', error);
    }
  };

  const handleJoinMeeting = (meetingId: string) => {
    navigate(`/meeting/${meetingId}`);
  };

  return (
    <div>
      <div className="mb-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Your Meetings</h1>
        <button
          onClick={handleCreateMeeting}
          className="flex items-center px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
        >
          <Plus className="h-5 w-5 mr-2" />
          New Meeting
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {meetingsList.map((meeting) => (
          <MeetingCard
            key={meeting.id}
            meeting={meeting}
            onJoin={handleJoinMeeting}
          />
        ))}
      </div>
    </div>
  );
}