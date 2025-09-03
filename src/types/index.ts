export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Meeting {
  id: string;
  title: string;
  hostId: string;
  participants: User[];
  startTime: Date;
  status: 'active' | 'ended';
}