import React from 'react';
import { Video, Users, Share } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Header from '../layout/Header';
import { useMeetingStore } from '../../store/meeting.store';
import { toast } from 'react-hot-toast';

export default function HomePage() {
  const navigate = useNavigate();
  const createMeeting = useMeetingStore(state => state.createMeeting);
  const isLoading = useMeetingStore(state => state.isLoading);

  const handleCreateMeeting = async () => {
    if (isLoading) return;

    try {
      const title = `Meeting ${new Date().toLocaleString()}`;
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

          <div className="flex flex-col sm:flex-row justify-center gap-6 mb-16">
            <button
              onClick={handleCreateMeeting}
              disabled={isLoading}
              className={`inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 ${
                isLoading ? 'opacity-75 cursor-not-allowed' : ''
              }`}
            >
              <Video className="h-5 w-5 mr-2" />
              {isLoading ? 'Creating...' : 'New Meeting'}
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <FeatureCard
              icon={<Video className="h-8 w-8 text-red-600" />}
              title="HD Video Calls"
              description="Crystal clear video and audio quality for the best experience"
            />
            <FeatureCard
              icon={<Users className="h-8 w-8 text-red-600" />}
              title="Group Meetings"
              description="Connect with multiple participants in a single meeting"
            />
            <FeatureCard
              icon={<Share className="h-8 w-8 text-red-600" />}
              title="Screen Sharing"
              description="Share your screen for better collaboration"
            />
          </div>
        </div>
      </main>
    </div>
  );
}

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
      <div className="flex justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-lg font-medium text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}