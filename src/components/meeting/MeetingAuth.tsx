import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';

export default function MeetingAuth({ meetingId, password, onJoin }) {
  const [enteredPassword, setEnteredPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`/api/meetings/${meetingId}/auth`, { password: enteredPassword });
      if (response.data.success) {
        onJoin();
      } else {
        toast.error('Incorrect password');
      }
    } catch (error) {
      toast.error('Error joining the meeting');
    }
  };

  return (
    <div className="auth-container">
      <form onSubmit={handleSubmit}>
        <input type="password" value={enteredPassword} onChange={(e) => setEnteredPassword(e.target.value)} />
        <button type="submit">Join</button>
      </form>
    </div>
  );
}

