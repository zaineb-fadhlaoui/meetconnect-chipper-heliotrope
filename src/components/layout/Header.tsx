import React from 'react';
import { Video } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <Video className="h-8 w-8 text-red-600" />
            <span className="ml-2 text-xl font-semibold text-gray-900">MeetConnect</span>
          </div>
        </div>
      </div>
    </header>
  );
}