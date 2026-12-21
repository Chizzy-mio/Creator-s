export type Role = 'user' | 'creator';

export const PROJECT_TYPES = [
  'Freelance',
  'Société',
  'Startup',
  'Artiste',
  'Association',
  'Créateur',
] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number];

export type Creator = {
  id: string;
  name: string;
  handle: string;
  role: Role;
  bio: string;
  location: string;
  avatar: string;
  banner: string;
  followers: number;
};

export type Comment = {
  id: string;
  authorId: string;
  text: string;
  time: string;
};

export type Project = {
  id: string;
  creatorId: string;
  title: string;
  summary: string;
  body: string;
  type: ProjectType;
  cover: string;
  gallery: string[];
  likes: number;
  liked: boolean;
  comments: Comment[];
  reposts: number;
  reposted: boolean;
  tags: string[];
  website?: string;
  createdAt: number;
};

export type ChatMessage = {
  id: string;
  from: 'me' | 'them';
  text: string;
  time: string;
  projectId?: string;
};

export type Conversation = {
  id: string;
  participantId: string;
  preview: string;
  time: string;
  unread: boolean;
  collab: boolean;
  messages: ChatMessage[];
};

export type Session = {
  email: string;
  displayName: string;
  role: Role;
  projectName?: string;
  projectUrl?: string;
  projectType?: ProjectType;
  birthDate?: string;
  remember: boolean;
};

export type SignupDraft = {
  role: Role | null;
  projectName: string;
  projectUrl: string;
  projectType: ProjectType | null;
  birthDay: string;
  birthMonth: string;
  birthYear: string;
  email: string;
  password: string;
  confirmPassword: string;
  acceptedTerms: boolean;
};
