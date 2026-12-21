import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react';

import {
  DEFAULT_COVER,
  INITIAL_SAVED,
  ME_ID,
  seedConversations,
  seedCreators,
  seedProjects,
} from '@/data/mockData';
import { nameFromEmail, toHandle, uid } from '@/lib/text';
import type {
  Conversation,
  Creator,
  Project,
  ProjectType,
  Session,
  SignupDraft,
} from '@/types';

export const emptyDraft: SignupDraft = {
  role: null,
  projectName: '',
  projectUrl: '',
  projectType: null,
  birthDay: '',
  birthMonth: '',
  birthYear: '',
  email: '',
  password: '',
  confirmPassword: '',
  acceptedTerms: false,
};

type State = {
  session: Session | null;
  draft: SignupDraft;
  creators: Creator[];
  projects: Project[];
  conversations: Conversation[];
  following: string[];
  saved: string[];
  toast: string | null;
  accounts: Record<string, Session>;
};

type Action =
  | { type: 'patch-draft'; patch: Partial<SignupDraft> }
  | { type: 'reset-draft' }
  | { type: 'sign-in'; email: string; remember: boolean }
  | { type: 'sign-up' }
  | { type: 'sign-out' }
  | { type: 'toggle-like'; id: string }
  | { type: 'toggle-save'; id: string }
  | { type: 'toggle-repost'; id: string }
  | { type: 'toggle-follow'; id: string }
  | { type: 'add-comment'; projectId: string; text: string }
  | {
      type: 'publish';
      id: string;
      title: string;
      body: string;
      projectType: ProjectType;
      images: string[];
    }
  | { type: 'update-me'; patch: Partial<Pick<Creator, 'name' | 'bio' | 'location' | 'avatar' | 'banner'>> }
  | { type: 'send-message'; id: string; text: string; projectId?: string }
  | { type: 'ensure-conversation'; id: string; collab?: boolean }
  | { type: 'mark-read'; id: string }
  | { type: 'clear-toast' };

const initialState: State = {
  session: null,
  draft: emptyDraft,
  creators: seedCreators,
  projects: seedProjects,
  conversations: seedConversations,
  following: ['maya'],
  saved: INITIAL_SAVED,
  toast: null,
  accounts: {},
};

function meFromSession(current: Creator, session: Session): Creator {
  const name = session.role === 'creator' && session.projectName ? session.projectName : session.displayName;
  return {
    ...current,
    name,
    handle: toHandle(name),
    role: session.role,
    bio:
      session.role === 'creator'
        ? `Projet ouvert aux collaborations.${session.projectUrl ? ` ${session.projectUrl}` : ''}`
        : current.bio,
  };
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'patch-draft':
      return { ...state, draft: { ...state.draft, ...action.patch } };
    case 'reset-draft':
      return { ...state, draft: emptyDraft };
    case 'sign-in': {
      const email = action.email.trim().toLowerCase();
      const existing = state.accounts[email];
      const session: Session = existing
        ? { ...existing, remember: action.remember }
        : {
            email,
            displayName: nameFromEmail(email),
            role: 'user',
            remember: action.remember,
          };
      return {
        ...state,
        session,
        creators: state.creators.map((creator) =>
          creator.id === ME_ID ? meFromSession(creator, session) : creator,
        ),
      };
    }
    case 'sign-up': {
      const draft = state.draft;
      if (!draft.role) return state;
      const displayName = nameFromEmail(draft.email);
      const session: Session = {
        email: draft.email.trim().toLowerCase(),
        displayName,
        role: draft.role,
        projectName: draft.projectName.trim() || undefined,
        projectUrl: draft.projectUrl.trim() || undefined,
        projectType: draft.projectType ?? undefined,
        birthDate: `${draft.birthYear}-${draft.birthMonth}-${draft.birthDay}`,
        remember: true,
      };
      const me = state.creators.find((creator) => creator.id === ME_ID);
      const nextMe = me ? meFromSession(me, session) : me;
      let projects = state.projects;
      if (draft.role === 'creator' && draft.projectName.trim() && draft.projectType) {
        projects = [
          {
            id: uid('project'),
            creatorId: ME_ID,
            title: draft.projectName.trim(),
            summary: 'Le projet vient d’être créé. La première publication peut arriver maintenant.',
            body: `# ${draft.projectName.trim()}\nLe compte est ouvert. La suite se publie depuis l’onglet **Publier**.`,
            type: draft.projectType,
            cover: DEFAULT_COVER,
            gallery: [DEFAULT_COVER],
            likes: 0,
            liked: false,
            comments: [],
            reposts: 0,
            reposted: false,
            tags: [draft.projectType],
            website: draft.projectUrl.trim() || undefined,
            createdAt: Date.now(),
          },
          ...projects,
        ];
      }
      return {
        ...state,
        session,
        draft: emptyDraft,
        accounts: { ...state.accounts, [session.email]: session },
        creators: state.creators.map((creator) =>
          creator.id === ME_ID && nextMe ? nextMe : creator,
        ),
        projects,
        toast: 'Compte créé',
      };
    }
    case 'sign-out':
      return { ...state, session: null, draft: emptyDraft };
    case 'toggle-like':
      return {
        ...state,
        projects: state.projects.map((project) =>
          project.id === action.id
            ? {
                ...project,
                liked: !project.liked,
                likes: project.likes + (project.liked ? -1 : 1),
              }
            : project,
        ),
      };
    case 'toggle-save': {
      const saved = state.saved.includes(action.id)
        ? state.saved.filter((id) => id !== action.id)
        : [...state.saved, action.id];
      return {
        ...state,
        saved,
        toast: state.saved.includes(action.id) ? 'Retiré des enregistrés' : 'Projet enregistré',
      };
    }
    case 'toggle-repost':
      return {
        ...state,
        toast: state.projects.find((project) => project.id === action.id)?.reposted
          ? 'Republication retirée'
          : 'Projet republié',
        projects: state.projects.map((project) =>
          project.id === action.id
            ? {
                ...project,
                reposted: !project.reposted,
                reposts: project.reposts + (project.reposted ? -1 : 1),
              }
            : project,
        ),
      };
    case 'toggle-follow': {
      if (action.id === ME_ID) return state;
      const following = state.following.includes(action.id);
      return {
        ...state,
        following: following
          ? state.following.filter((id) => id !== action.id)
          : [...state.following, action.id],
        creators: state.creators.map((creator) =>
          creator.id === action.id
            ? { ...creator, followers: Math.max(0, creator.followers + (following ? -1 : 1)) }
            : creator,
        ),
      };
    }
    case 'add-comment':
      return {
        ...state,
        projects: state.projects.map((project) =>
          project.id === action.projectId
            ? {
                ...project,
                comments: [
                  ...project.comments,
                  { id: uid('comment'), authorId: ME_ID, text: action.text.trim(), time: 'À l’instant' },
                ],
              }
            : project,
        ),
      };
    case 'publish': {
      const summary = action.body
        .replace(/[*#>[\]()]/g, '')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 140);
      const project: Project = {
        id: action.id,
        creatorId: ME_ID,
        title: action.title.trim(),
        summary: summary || 'Nouvelle publication.',
        body: action.body.trim(),
        type: action.projectType,
        cover: action.images[0] ?? DEFAULT_COVER,
        gallery: action.images.length > 0 ? action.images : [DEFAULT_COVER],
        likes: 0,
        liked: false,
        comments: [],
        reposts: 0,
        reposted: false,
        tags: [action.projectType],
        createdAt: Date.now(),
      };
      return {
        ...state,
        projects: [project, ...state.projects],
        toast: 'Projet publié',
      };
    }
    case 'update-me':
      return {
        ...state,
        creators: state.creators.map((creator) => {
          if (creator.id !== ME_ID) return creator;
          const name = action.patch.name?.trim() || creator.name;
          return { ...creator, ...action.patch, name, handle: toHandle(name) };
        }),
        toast: 'Profil mis à jour',
      };
    case 'send-message': {
      const message = {
        id: uid('message'),
        from: 'me' as const,
        text: action.text.trim(),
        time: 'À l’instant',
        projectId: action.projectId,
      };
      const exists = state.conversations.some((conversation) => conversation.id === action.id);
      const conversations = exists
        ? state.conversations.map((conversation) =>
            conversation.id === action.id
              ? {
                  ...conversation,
                  messages: [...conversation.messages, message],
                  preview: action.text.trim(),
                  time: 'À l’instant',
                  unread: false,
                }
              : conversation,
          )
        : [
            {
              id: action.id,
              participantId: action.id,
              preview: action.text.trim(),
              time: 'À l’instant',
              unread: false,
              collab: false,
              messages: [message],
            },
            ...state.conversations,
          ];
      return { ...state, conversations };
    }
    case 'ensure-conversation': {
      const existing = state.conversations.find((conversation) => conversation.id === action.id);
      if (existing) {
        if (action.collab && !existing.collab) {
          return {
            ...state,
            conversations: state.conversations.map((conversation) =>
              conversation.id === action.id ? { ...conversation, collab: true } : conversation,
            ),
          };
        }
        return state;
      }
      return {
        ...state,
        conversations: [
          {
            id: action.id,
            participantId: action.id,
            preview: action.collab ? 'Proposition de collaboration' : 'Nouvelle conversation',
            time: 'À l’instant',
            unread: false,
            collab: Boolean(action.collab),
            messages: [],
          },
          ...state.conversations,
        ],
      };
    }
    case 'mark-read': {
      const current = state.conversations.find((conversation) => conversation.id === action.id);
      if (!current?.unread) return state;
      return {
        ...state,
        conversations: state.conversations.map((conversation) =>
          conversation.id === action.id ? { ...conversation, unread: false } : conversation,
        ),
      };
    }
    case 'clear-toast':
      return state.toast ? { ...state, toast: null } : state;
    default:
      return state;
  }
}

type AppContextValue = State & {
  patchDraft: (patch: Partial<SignupDraft>) => void;
  resetDraft: () => void;
  signIn: (email: string, remember: boolean) => void;
  signUp: () => void;
  signOut: () => void;
  toggleLike: (id: string) => void;
  toggleSave: (id: string) => void;
  toggleRepost: (id: string) => void;
  toggleFollow: (id: string) => void;
  addComment: (projectId: string, text: string) => void;
  publishProject: (input: {
    id: string;
    title: string;
    body: string;
    projectType: ProjectType;
    images: string[];
  }) => void;
  updateMe: (patch: Partial<Pick<Creator, 'name' | 'bio' | 'location' | 'avatar' | 'banner'>>) => void;
  sendMessage: (id: string, text: string, projectId?: string) => void;
  ensureConversation: (id: string, collab?: boolean) => void;
  markRead: (id: string) => void;
  me: Creator;
};

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    if (!state.toast) return;
    const timeout = setTimeout(() => dispatch({ type: 'clear-toast' }), 1800);
    return () => clearTimeout(timeout);
  }, [state.toast]);

  const value = useMemo<AppContextValue>(() => {
    const me = state.creators.find((creator) => creator.id === ME_ID) ?? seedCreators[0];
    return {
      ...state,
      me,
      patchDraft: (patch) => dispatch({ type: 'patch-draft', patch }),
      resetDraft: () => dispatch({ type: 'reset-draft' }),
      signIn: (email, remember) => dispatch({ type: 'sign-in', email, remember }),
      signUp: () => dispatch({ type: 'sign-up' }),
      signOut: () => dispatch({ type: 'sign-out' }),
      toggleLike: (id) => dispatch({ type: 'toggle-like', id }),
      toggleSave: (id) => dispatch({ type: 'toggle-save', id }),
      toggleRepost: (id) => dispatch({ type: 'toggle-repost', id }),
      toggleFollow: (id) => dispatch({ type: 'toggle-follow', id }),
      addComment: (projectId, text) => dispatch({ type: 'add-comment', projectId, text }),
      publishProject: (input) => dispatch({ type: 'publish', ...input }),
      updateMe: (patch) => dispatch({ type: 'update-me', patch }),
      sendMessage: (id, text, projectId) => dispatch({ type: 'send-message', id, text, projectId }),
      ensureConversation: (id, collab) => dispatch({ type: 'ensure-conversation', id, collab }),
      markRead: (id) => dispatch({ type: 'mark-read', id }),
    };
  }, [state]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const value = useContext(AppContext);
  if (!value) throw new Error('useApp must be used within AppProvider');
  return value;
}
