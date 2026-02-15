import placeholderData from './placeholder-images.json';

export type CallLog = {
  id: string;
  name: string;
  number: string;
  timestamp: Date;
  type: 'missed' | 'rejected' | 'outgoing';
  avatarUrl: string;
};

export type AiArchive = {
  id: string;
  name: string;
  timestamp: Date;
  summary: string;
  fullContent: string;
  avatarUrl: string;
};

const now = new Date();

const getAvatarUrl = (id: string) => {
    const image = placeholderData.placeholderImages.find(img => img.id === id);
    return image ? image.imageUrl : 'https://picsum.photos/seed/default/100/100';
}

export const callLogs: CallLog[] = [
  {
    id: '1',
    name: 'Jane Doe',
    number: '(555) 123-4567',
    timestamp: new Date(now.getTime() - 10 * 60 * 1000),
    type: 'missed',
    avatarUrl: getAvatarUrl('avatar1'),
  },
  {
    id: '2',
    name: 'John Smith',
    number: '(555) 987-6543',
    timestamp: new Date(now.getTime() - 25 * 60 * 1000),
    type: 'rejected',
    avatarUrl: getAvatarUrl('avatar2'),
  },
  {
    id: '3',
    name: 'ACME Corp',
    number: '(555) 246-8135',
    timestamp: new Date(now.getTime() - 2 * 60 * 60 * 1000),
    type: 'outgoing',
    avatarUrl: getAvatarUrl('avatar3'),
  },
  {
    id: '4',
    name: 'Sarah Lee',
    number: '(555) 369-2580',
    timestamp: new Date(now.getTime() - 5 * 60 * 60 * 1000),
    type: 'missed',
    avatarUrl: getAvatarUrl('avatar4'),
  },
  {
    id: '5',
    name: 'Unknown',
    number: 'Private Number',
    timestamp: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
    type: 'rejected',
    avatarUrl: getAvatarUrl('avatar5'),
  },
];

export const aiArchives: AiArchive[] = [
  {
    id: 'a1',
    name: 'Jane Doe',
    timestamp: new Date(now.getTime() - 15 * 60 * 1000),
    summary: 'Called about the meeting tomorrow.',
    fullContent: 'Hey, it\'s Jane. Just calling to confirm our meeting tomorrow at 10 AM. Let me know if that still works for you. Thanks!',
    avatarUrl: getAvatarUrl('avatar1'),
  },
  {
    id: 'a2',
    name: 'Sarah Lee',
    timestamp: new Date(now.getTime() - 6 * 60 * 60 * 1000),
    summary: 'Wants to reschedule the lunch.',
    fullContent: 'Hi there, Sarah here. Something came up and I won\'t be able to make it for lunch today. Can we reschedule for sometime next week? Give me a call back.',
    avatarUrl: getAvatarUrl('avatar4'),
  },
  {
    id: 'a3',
    name: 'Delivery Express',
    timestamp: new Date(now.getTime() - 22 * 60 * 60 * 1000),
    summary: 'Package delivery confirmation.',
    fullContent: 'This is an automated message from Delivery Express. Your package with tracking number 12345XYZ has been delivered. Thank you for using our service.',
    avatarUrl: getAvatarUrl('avatar6'),
  },
   {
    id: 'a4',
    name: 'John Smith',
    timestamp: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
    summary: 'Follow up on the project proposal.',
    fullContent: 'Hey, John here. Just wanted to follow up on the project proposal I sent over last week. Let me know if you had any questions. Talk soon.',
    avatarUrl: getAvatarUrl('avatar2'),
  },
];
