import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { meetingService } from '../services/meeting.service';
import { toast } from 'react-hot-toast';

export function useMeeting() {
  const [isCreating, setIsCreating] = useState(false);
  const navigate = useNavigate();

  const createMeeting = async () => {
    if (isCreating) return;
    
    setIsCreating(true);

    try {
      const title = `Meeting ${new Date().toLocaleString()}`;
      const meeting = await meetingService.create(title);
      
      toast.success('Meeting created successfully!');
      navigate(`/meeting/${meeting.id}`);
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error('An unexpected error occurred');
      }
    } finally {
      setIsCreating(false);
    }
  };

  return {
    isCreating,
    createMeeting
  };
}