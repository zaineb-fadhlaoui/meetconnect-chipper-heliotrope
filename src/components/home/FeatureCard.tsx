import React from 'react';
import { LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  onClick: () => void;
}

export default function FeatureCard({ icon: Icon, title, description, onClick }: FeatureCardProps) {
  return (
    <button
      onClick={onClick}
      className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-all transform hover:-translate-y-1 text-left w-full"
    >
      <div className="flex justify-center mb-4">
        <Icon className="h-8 w-8 text-red-600" />
      </div>
      <h3 className="text-lg font-medium text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </button>
  );
}
</boltArtifact>

<boltAction type="file" filePath="src/components/home/HomePage.tsx">
import React from 'react';
import { Video, Users, Share } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Header from '../layout/Header';
import FeatureCard from './FeatureCard';
import { useMeetingStore } from '../../store/meeting.store';
import { toast } from 'react-hot-toast';

export default function HomePage() {
  const navigate = useNavigate();
  const createMeeting = useMeetingStore(state => state.createMeeting);
  const isLoading = useMeetingStore(state => state.isLoading);

  const handleCreateMeeting = async (type: 'video' | 'group' | 'screen') => {
    if (isLoading) return;

    try {
      const title = `${type === 'video' ? 'HD Video Call' : 
                     type === 'group' ? 'Group Meeting' : 
                     'Screen Share Session'} - ${new Date().toLocaleString()}`;
      
      const meeting = await createMeeting(title);
      navigate(`/meeting/${meeting.id}`);
    } catch (error) {
      toast.error('Failed to create meeting. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-[#eee]">
      <Header />
      <main className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">
            Connect with Anyone, Anywhere
          </h1>
          <p className="text-xl text-gray-600 mb-12">
            High-quality video meetings made simple and secure
          </p>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <FeatureCard
              icon={Video}
              title="HD Video Calls"
              description="Crystal clear video and audio quality for the best experience"
              onClick={() => handleCreateMeeting('video')}
            />
            <FeatureCard
              icon={Users}
              title="Group Meetings"
              description="Connect with multiple participants in a single meeting"
              onClick={() => handleCreateMeeting('group')}
            />
            <FeatureCard
              icon={Share}
              title="Screen Sharing"
              description="Share your screen for better collaboration"
              onClick={() => handleCreateMeeting('screen')}
            />
          </div>
        </div>
      </main>
    </div>
  );
}